// Keycloak 사용자 정보 검증 뒤 기존 R&D 사용자로 교환하는 SSO 경로를 검증한다.
import { ForbiddenException, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';

describe('AuthService SSO', () => {
  const prisma = { user: { findUnique: jest.fn() } };
  const jwt = { sign: jest.fn(() => 'domain-token') };
  const config = { get: jest.fn(() => 'http://localhost:8081/realms/ax-enterprise') };
  const service = new AuthService(prisma as any, jwt as any, config as any);

  afterEach(() => {
    jest.restoreAllMocks();
    prisma.user.findUnique.mockReset();
    jwt.sign.mockClear();
  });

  it('exchanges a verified matching Keycloak user', async () => {
    jest.spyOn(global, 'fetch').mockResolvedValue({ ok: true, json: async () => ({ email: 'admin@ax.local' }) } as Response);
    prisma.user.findUnique.mockResolvedValue({
      id: 'user-1', email: 'admin@ax.local', name: 'AX Platform 관리자', role: 'ADMIN', deptCode: 'PLATFORM', companyCode: 'DY', isActive: true,
    });

    await expect(service.loginWithSso('keycloak-token')).resolves.toMatchObject({
      accessToken: 'domain-token', user: { email: 'admin@ax.local' },
    });
  });

  it('rejects an invalid Keycloak token', async () => {
    jest.spyOn(global, 'fetch').mockResolvedValue({ ok: false } as Response);

    await expect(service.loginWithSso('invalid-token')).rejects.toBeInstanceOf(UnauthorizedException);
  });

  it('rejects an SSO identity without R&D access', async () => {
    jest.spyOn(global, 'fetch').mockResolvedValue({ ok: true, json: async () => ({ email: 'missing@example.com' }) } as Response);
    prisma.user.findUnique.mockResolvedValue(null);

    await expect(service.loginWithSso('keycloak-token')).rejects.toBeInstanceOf(ForbiddenException);
  });
});
