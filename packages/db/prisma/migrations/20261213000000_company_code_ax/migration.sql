-- 회사코드 표준 AX (STD-ARC-11, MASTER_DATA_STANDARD 2단계). 기본값 DY -> AX, 기존 DY 행 정리.
ALTER TABLE "users" ALTER COLUMN "company_code" SET DEFAULT 'AX';
ALTER TABLE "projects" ALTER COLUMN "company_code" SET DEFAULT 'AX';
UPDATE "users" SET "company_code" = 'AX' WHERE "company_code" = 'DY';
UPDATE "projects" SET "company_code" = 'AX' WHERE "company_code" = 'DY';
