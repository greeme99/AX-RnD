-- 사용자 로그인 비밀번호 해시를 보관하는 컬럼을 추가한다.
ALTER TABLE "users" ADD COLUMN "password_hash" TEXT;
