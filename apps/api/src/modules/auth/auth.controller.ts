import { Controller, Post, Get, Body, Request, UseGuards, UnauthorizedException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import type { LoginDto, RegisterDto } from './auth.service';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';
import { RolesGuard } from '../../common/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';

@ApiTags('auth')
@Controller('api/v1/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  @ApiOperation({ summary: '로그인' })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Post('sso')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Keycloak SSO 도메인 세션 교환' })
  loginWithSso(@Request() request: { headers: { authorization?: string } }) {
    const authorization = request.headers.authorization;
    if (!authorization?.startsWith('Bearer ')) throw new UnauthorizedException('SSO 토큰이 필요합니다.');
    return this.authService.loginWithSso(authorization.slice('Bearer '.length));
  }

  // 가드가 없으면 누구나 계정을 만들고 password 로그인으로 SSO 게이트를 우회할 수 있다 (SSO 리뷰 P0-3).
  @Post('register')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @ApiBearerAuth()
  @ApiOperation({ summary: '회원 등록 (관리자 전용)' })
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '내 정보 조회' })
  me(@Request() req: any) {
    return this.authService.me(req.user.id);
  }
}
