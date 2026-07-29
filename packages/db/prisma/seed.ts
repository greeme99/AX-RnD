// 실행 환경변수로 전달된 통합 관리 계정을 안전하게 준비한다.
import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const email = process.env.AX_PORTAL_ADMIN_EMAIL;
  const password = process.env.AX_PORTAL_ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error('AX_PORTAL_ADMIN_EMAIL 및 AX_PORTAL_ADMIN_PASSWORD 환경변수가 필요합니다.');
  }

  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.user.upsert({
    where: { email },
    update: { name: 'AX Platform 관리자', role: 'ADMIN', passwordHash, isActive: true },
    create: {
      email,
      name: 'AX Platform 관리자',
      role: 'ADMIN',
      passwordHash,
      deptCode: 'PLATFORM',
      companyCode: 'DY',
    },
  });
}

main()
  .then(() => console.log('통합 관리 계정을 준비했습니다.'))
  .finally(async () => prisma.$disconnect());
