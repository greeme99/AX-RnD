// Keycloak access token을 JWKS로 로컬 검증한 뒤 기존 R&D 사용자로 교환하는 SSO 경로를 검증한다.
// 서명 검증 자체는 oidc-verifier.spec.ts가 담당한다. 여기서는 검증 결과에 따른 예외 매핑을 본다.
import { ForbiddenException, ServiceUnavailableException, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { OidcTokenInvalidError, OidcUnavailableError } from './oidc-verifier';

describe('AuthService SSO', () => {
  const prisma = { user: { findUnique: jest.fn() } };
  const jwt = { sign: jest.fn(() => 'domain-token') };
  const config = { get: jest.fn((_key: string, fallback: string) => fallback) };
  let service: AuthService;
  let verify: jest.Mock;

  beforeEach(() => {
    service = new AuthService(prisma as any, jwt as any, config as any);
    verify = jest.fn();
    // JWKS 네트워크 호출 없이 검증 결과만 주입한다.
    (service as any).verifier = { verify };
  });

  afterEach(() => {
    prisma.user.findUnique.mockReset();
    jwt.sign.mockClear();
  });

  const activeUser = {
    id: 'user-1', email: 'admin@ax.local', name: 'AX Platform 관리자',
    role: 'ADMIN', deptCode: 'PLATFORM', companyCode: 'DY', isActive: true,
  };

  it('exchanges a verified matching Keycloak user', async () => {
    verify.mockResolvedValue({ email: 'admin@ax.local', azp: 'ax-rnd-web', scope: 'openid ax-claims' });
    prisma.user.findUnique.mockResolvedValue(activeUser);

    await expect(service.loginWithSso('keycloak-token')).resolves.toMatchObject({
      accessToken: 'domain-token', user: { email: 'admin@ax.local' },
    });
  });

  it('rejects an invalid Keycloak token', async () => {
    verify.mockRejectedValue(new OidcTokenInvalidError('유효하지 않은 SSO 토큰입니다.'));

    await expect(service.loginWithSso('invalid-token')).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('rejects a token issued to another client', async () => {
    // azp 검증 회귀 테스트. Realm 내 다른 클라이언트 토큰이 R&D 세션으로 교환되면 안 된다.
    verify.mockRejectedValue(new OidcTokenInvalidError('이 클라이언트로 발급된 SSO 토큰이 아닙니다.'));

    await expect(service.loginWithSso('platform-web-token')).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('reports a Keycloak outage as 503', async () => {
    verify.mockRejectedValue(new OidcUnavailableError('Keycloak JWKS를 가져올 수 없습니다.'));

    await expect(service.loginWithSso('keycloak-token')).rejects.toBeInstanceOf(ServiceUnavailableException);
  });

  it('rejects an SSO identity without R&D access', async () => {
    verify.mockResolvedValue({ email: 'missing@example.com', azp: 'ax-rnd-web', scope: 'openid ax-claims' });
    prisma.user.findUnique.mockResolvedValue(null);

    await expect(service.loginWithSso('keycloak-token')).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('rejects a deactivated user', async () => {
    verify.mockResolvedValue({ email: 'admin@ax.local', azp: 'ax-rnd-web', scope: 'openid ax-claims' });
    prisma.user.findUnique.mockResolvedValue({ ...activeUser, isActive: false });

    await expect(service.loginWithSso('keycloak-token')).rejects.toBeInstanceOf(ForbiddenException);
  });

  it('rejects a token without an email claim', async () => {
    verify.mockResolvedValue({ azp: 'ax-rnd-web', scope: 'openid ax-claims' });

    await expect(service.loginWithSso('keycloak-token')).rejects.toBeInstanceOf(UnauthorizedException);
  });
});
