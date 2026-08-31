// OidcVerifier의 Keycloak access token 검증을 실제 RSA 키로 확인한다.
// 서명·iss·exp·azp·openid scope 중 하나라도 어긋나면 거부되어야 한다.
import { createSign, generateKeyPairSync, type KeyObject } from 'node:crypto';
import { OidcTokenInvalidError, OidcUnavailableError, OidcVerifier } from './oidc-verifier';

const ISSUER = 'http://localhost:8081/realms/ax-enterprise';
const KID = 'test-key-1';

const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 });

function base64Url(input: Buffer | string) {
  return Buffer.from(input).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

function signToken(claims: Record<string, unknown>, key: KeyObject = privateKey, kid = KID) {
  const header = base64Url(JSON.stringify({ alg: 'RS256', typ: 'JWT', kid }));
  const payload = base64Url(JSON.stringify(claims));
  const signer = createSign('RSA-SHA256');
  signer.update(`${header}.${payload}`);
  signer.end();
  return `${header}.${payload}.${base64Url(signer.sign(key))}`;
}

function validClaims(overrides: Record<string, unknown> = {}) {
  const now = Math.floor(Date.now() / 1000);
  return {
    iss: ISSUER,
    sub: 'user-1',
    email: 'admin@ax.local',
    azp: 'ax-rnd-web',
    scope: 'openid ax-claims',
    exp: now + 300,
    iat: now,
    ...overrides,
  };
}

function jwksResponse(key: KeyObject = publicKey, kid = KID) {
  return { keys: [{ ...key.export({ format: 'jwk' }), kid, use: 'sig', alg: 'RS256' }] };
}

function mockJwks(payload: unknown, ok = true) {
  return jest.spyOn(global, 'fetch').mockResolvedValue({
    ok, status: ok ? 200 : 500, json: async () => payload,
  } as Response);
}

describe('OidcVerifier', () => {
  let verifier: OidcVerifier;

  beforeEach(() => {
    verifier = new OidcVerifier({ issuer: ISSUER, allowedAzp: ['ax-rnd-web'] });
    mockJwks(jwksResponse());
  });

  afterEach(() => jest.restoreAllMocks());

  it('accepts a valid token', async () => {
    await expect(verifier.verify(signToken(validClaims()))).resolves.toMatchObject({ email: 'admin@ax.local' });
  });

  it('rejects a token issued to another client', async () => {
    await expect(verifier.verify(signToken(validClaims({ azp: 'ax-platform-web' }))))
      .rejects.toBeInstanceOf(OidcTokenInvalidError);
  });

  it('rejects a token without the openid scope', async () => {
    await expect(verifier.verify(signToken(validClaims({ scope: 'ax-claims' }))))
      .rejects.toBeInstanceOf(OidcTokenInvalidError);
  });

  it('rejects an expired token', async () => {
    await expect(verifier.verify(signToken(validClaims({ exp: Math.floor(Date.now() / 1000) - 120 }))))
      .rejects.toBeInstanceOf(OidcTokenInvalidError);
  });

  it('rejects a token from a different issuer', async () => {
    await expect(verifier.verify(signToken(validClaims({ iss: 'http://evil.local/realms/other' }))))
      .rejects.toBeInstanceOf(OidcTokenInvalidError);
  });

  it('rejects a token signed by an unknown key', async () => {
    const other = generateKeyPairSync('rsa', { modulusLength: 2048 });
    await expect(verifier.verify(signToken(validClaims(), other.privateKey)))
      .rejects.toBeInstanceOf(OidcTokenInvalidError);
  });

  it('rejects a malformed token', async () => {
    await expect(verifier.verify('not-a-jwt')).rejects.toBeInstanceOf(OidcTokenInvalidError);
  });

  it('surfaces a JWKS outage as OidcUnavailableError', async () => {
    jest.restoreAllMocks();
    jest.spyOn(global, 'fetch').mockRejectedValue(new Error('ECONNREFUSED'));
    await expect(new OidcVerifier({ issuer: ISSUER, allowedAzp: ['ax-rnd-web'] }).verify(signToken(validClaims())))
      .rejects.toBeInstanceOf(OidcUnavailableError);
  });
});
