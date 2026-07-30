import { Injectable, UnauthorizedException, NotFoundException, ConflictException, ForbiddenException, ServiceUnavailableException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../../prisma/prisma.service';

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
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private config: ConfigService,
  ) {}

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!user) throw new UnauthorizedException('이메일 또는 비밀번호가 올바르지 않습니다.');

    const valid = user.passwordHash && await bcrypt.compare(dto.password, user.passwordHash);
    if (!valid) throw new UnauthorizedException('이메일 또는 비밀번호가 올바르지 않습니다.');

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

  async loginWithSso(accessToken: string) {
    const issuer = this.config.get<string>('OIDC_ISSUER', 'http://localhost:8081/realms/ax-enterprise').replace(/\/$/, '');
    let response: Response;
    try {
      response = await fetch(`${issuer}/protocol/openid-connect/userinfo`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      });
    } catch {
      throw new ServiceUnavailableException('SSO 사용자 정보를 확인할 수 없습니다.');
    }
    if (!response.ok) throw new UnauthorizedException('유효하지 않은 SSO 토큰입니다.');
    const claims = await response.json() as { email?: string };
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
