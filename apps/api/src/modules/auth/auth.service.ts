import { Injectable, UnauthorizedException, NotFoundException, ConflictException, ForbiddenException, ServiceUnavailableException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../../prisma/prisma.service';
import {
  OidcVerifier,
  OidcTokenInvalidError,
  OidcUnavailableError,
  type OidcClaims,
} from './oidc-verifier';

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  email: string;
  password: string;
  name: string;
  role?: string;
  deptCode?: string;
  companyCode?: string;
}

@Injectable()
export class AuthService {
  private verifier: OidcVerifier | null = null;

  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private config: ConfigService,
  ) {}

  /** JWKS 캐시를 유지하기 위해 검증기를 한 번만 만든다. */
  private oidcVerifier(): OidcVerifier {
    if (!this.verifier) {
      this.verifier = new OidcVerifier({
        issuer: this.config.get<string>('OIDC_ISSUER', 'http://localhost:8081/realms/ax-enterprise'),
        allowedAzp: this.config
          .get<string>('OIDC_ALLOWED_AZP', 'ax-rnd-web')
          .split(',')
          .map((value) => value.trim())
          .filter(Boolean),
      });
    }
    return this.verifier;
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user) throw new UnauthorizedException('이메일 또는 비밀번호가 올바르지 않습니다.');

    const valid = user.passwordHash && await bcrypt.compare(dto.password, user.passwordHash);
    if (!valid) throw new UnauthorizedException('이메일 또는 비밀번호가 올바르지 않습니다.');
    // SSO 경로와 동일하게 비활성 계정을 차단한다 (SSO 리뷰 P1-5, ERP is_active와 정책 일치).
    if (!user.isActive) throw new ForbiddenException('비활성화된 계정입니다.');

    const payload = { sub: user.id, email: user.email, role: user.role };
    const accessToken = this.jwtService.sign(payload);

    return {
      accessToken,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        deptCode: user.deptCode,
        companyCode: user.companyCode,
      },
    };
  }

  /**
   * Keycloak access token을 JWKS로 로컬 검증한 뒤 기존 활성 R&D 사용자에게만 도메인 세션을 발급한다.
   * 검증 항목은 서명(RS256), iss, exp, azp(ax-rnd-web), openid scope다.
   */
  async loginWithSso(accessToken: string) {
    let claims: OidcClaims;
    try {
      claims = await this.oidcVerifier().verify(accessToken);
    } catch (error) {
      if (error instanceof OidcUnavailableError) {
        throw new ServiceUnavailableException(error.message);
      }
      if (error instanceof OidcTokenInvalidError) {
        throw new UnauthorizedException(error.message);
      }
      throw error;
    }
    if (!claims.email) throw new UnauthorizedException('SSO 계정 이메일이 없습니다.');
    const user = await this.prisma.user.findUnique({ where: { email: claims.email } });
    if (!user || !user.isActive) throw new ForbiddenException('R&D 접근 권한이 없습니다.');
    const payload = { sub: user.id, email: user.email, role: user.role };
    const accessTokenForDomain = this.jwtService.sign(payload);
    return {
      accessToken: accessTokenForDomain,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        deptCode: user.deptCode,
        companyCode: user.companyCode,
      },
    };
  }

  async register(dto: RegisterDto) {
    const exists = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (exists) throw new ConflictException('이미 사용 중인 이메일입니다.');

    const passwordHash = await bcrypt.hash(dto.password, 12);

    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        name: dto.name,
        role: (dto.role as any) ?? 'ENG',
        deptCode: dto.deptCode ?? '',
        companyCode: dto.companyCode ?? 'DY',
        passwordHash,
      },
    });

    const payload = { sub: user.id, email: user.email, role: user.role };
    const accessToken = this.jwtService.sign(payload);

    return { accessToken, user: { id: user.id, email: user.email, name: user.name, role: user.role } };
  }

  async me(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, email: true, name: true, role: true, deptCode: true, companyCode: true, isActive: true, createdAt: true },
    });
    if (!user) throw new NotFoundException('사용자를 찾을 수 없습니다.');
    return user;
  }
}
