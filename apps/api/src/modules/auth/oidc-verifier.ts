// Keycloak access token 로컬 검증 — JWKS(RS256) 서명 + iss/exp/azp/openid scope 확인.
//
// 설계 결정(2026-07-31 SSO 리뷰 P0-2): userinfo 호출만으로는 Realm 안의 어떤 클라이언트가 발급한
// 토큰이든 R&D 도메인 세션으로 교환되는 confused deputy 문제가 있었다. userinfo 응답에는 azp가
// 없으므로 access token 자체를 검증해 발급 대상까지 확인한다.
//
// 의존성을 늘리지 않기 위해 Node 표준 `crypto`의 `createPublicKey` + `createVerify`만 사용한다.
import { createHash, createPublicKey, createVerify, type KeyObject } from 'node:crypto';

const JWKS_TTL_MS = 5 * 60 * 1000;
const FETCH_TIMEOUT_MS = 5000;

export class OidcUnavailableError extends Error {}
export class OidcTokenInvalidError extends Error {}

export interface OidcClaims {
  sub?: string;
  email?: string;
  azp?: string;
  iss?: string;
  scope?: string;
  exp?: number;
  nbf?: number;
}

interface Jwk {
  kid: string;
  kty: string;
  alg?: string;
  use?: string;
  n?: string;
  e?: string;
}

export interface OidcVerifierOptions {
  issuer: string;
  allowedAzp: string[];
  clockToleranceSeconds?: number;
}

function decodeBase64Url(segment: string): Buffer {
  return Buffer.from(segment.replace(/-/g, '+').replace(/_/g, '/'), 'base64');
}

function parseJsonSegment<T>(segment: string, label: string): T {
  try {
    return JSON.parse(decodeBase64Url(segment).toString('utf8')) as T;
  } catch {
    throw new OidcTokenInvalidError(`SSO 토큰의 ${label}를 해석할 수 없습니다.`);
  }
}

export class OidcVerifier {
  private keys = new Map<string, KeyObject>();
  private loadedAt = 0;
  private inflight: Promise<void> | null = null;

  constructor(private readonly options: OidcVerifierOptions) {
    if (options.allowedAzp.length === 0) {
      throw new Error('허용 azp 목록이 비어 있습니다.');
    }
  }

  private get jwksUrl() {
    return `${this.options.issuer.replace(/\/$/, '')}/protocol/openid-connect/certs`;
  }

  /** JWKS를 TTL 캐시로 재사용한다. 동시 요청은 하나의 fetch로 합친다. */
  private async loadKeys(force: boolean): Promise<void> {
    const fresh = Date.now() - this.loadedAt < JWKS_TTL_MS && this.keys.size > 0;
    if (!force && fresh) return;
    if (this.inflight) return this.inflight;

    this.inflight = (async () => {
      let payload: { keys?: Jwk[] };
      try {
        const response = await fetch(this.jwksUrl, { signal: AbortSignal.timeout(FETCH_TIMEOUT_MS) });
        if (!response.ok) throw new Error(`JWKS HTTP ${response.status}`);
        payload = (await response.json()) as { keys?: Jwk[] };
      } catch (cause) {
        throw new OidcUnavailableError('Keycloak JWKS를 가져올 수 없습니다.');
      }
      const next = new Map<string, KeyObject>();
      for (const jwk of payload.keys ?? []) {
        if (jwk.kty !== 'RSA' || !jwk.n || !jwk.e) continue;
        if (jwk.use && jwk.use !== 'sig') continue;
        if (jwk.alg && jwk.alg !== 'RS256') continue;
        try {
          next.set(jwk.kid, createPublicKey({ key: jwk as never, format: 'jwk' }));
        } catch {
          // 해석 불가한 키는 건너뛴다. 나머지 키로 검증을 계속한다.
        }
      }
      if (next.size === 0) throw new OidcUnavailableError('사용 가능한 Keycloak 서명 키가 없습니다.');
      this.keys = next;
      this.loadedAt = Date.now();
    })().finally(() => {
      this.inflight = null;
    });

    return this.inflight;
  }

  async verify(token: string): Promise<OidcClaims> {
    if (!token) throw new OidcTokenInvalidError('SSO 토큰이 비어 있습니다.');
    const parts = token.split('.');
    if (parts.length !== 3) throw new OidcTokenInvalidError('SSO 토큰 형식이 올바르지 않습니다.');
    const [headerSegment, payloadSegment, signatureSegment] = parts;

    const header = parseJsonSegment<{ alg?: string; kid?: string }>(headerSegment, 'header');
    if (header.alg !== 'RS256') throw new OidcTokenInvalidError('지원하지 않는 SSO 서명 알고리즘입니다.');
    if (!header.kid) throw new OidcTokenInvalidError('SSO 토큰에 kid가 없습니다.');

    await this.loadKeys(false);
    let key = this.keys.get(header.kid);
    if (!key) {
      // 키 회전 직후에는 캐시에 없는 kid가 올 수 있다. 1회만 강제 갱신 후 재시도한다.
      await this.loadKeys(true);
      key = this.keys.get(header.kid);
    }
    if (!key) throw new OidcTokenInvalidError('SSO 토큰 서명 키를 찾을 수 없습니다.');

    const verifier = createVerify('RSA-SHA256');
    verifier.update(`${headerSegment}.${payloadSegment}`);
    verifier.end();
    if (!verifier.verify(key, decodeBase64Url(signatureSegment))) {
      throw new OidcTokenInvalidError('SSO 토큰 서명이 올바르지 않습니다.');
    }

    const claims = parseJsonSegment<OidcClaims>(payloadSegment, 'payload');
    const tolerance = this.options.clockToleranceSeconds ?? 30;
    const now = Math.floor(Date.now() / 1000);

    if (claims.iss?.replace(/\/$/, '') !== this.options.issuer.replace(/\/$/, '')) {
      throw new OidcTokenInvalidError('SSO 토큰 발급자가 올바르지 않습니다.');
    }
    if (typeof claims.exp !== 'number' || claims.exp + tolerance < now) {
      throw new OidcTokenInvalidError('만료된 SSO 토큰입니다.');
    }
    if (typeof claims.nbf === 'number' && claims.nbf - tolerance > now) {
      throw new OidcTokenInvalidError('아직 사용할 수 없는 SSO 토큰입니다.');
    }
    if (!claims.azp || !this.options.allowedAzp.includes(claims.azp)) {
      throw new OidcTokenInvalidError('이 클라이언트로 발급된 SSO 토큰이 아닙니다.');
    }
    if (!(claims.scope ?? '').split(' ').includes('openid')) {
      throw new OidcTokenInvalidError('openid scope가 없는 SSO 토큰입니다.');
    }

    return claims;
  }

  /** 테스트와 설정 변경용 캐시 초기화. */
  resetCache() {
    this.keys.clear();
    this.loadedAt = 0;
  }
}

/** 토큰 식별용 짧은 해시 — 감사 로그에 원문 토큰을 남기지 않기 위해 사용한다. */
export function tokenFingerprint(token: string): string {
  return createHash('sha256').update(token).digest('hex').slice(0, 12);
}
