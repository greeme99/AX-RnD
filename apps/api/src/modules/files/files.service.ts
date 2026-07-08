import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import * as path from 'path';
import { randomUUID } from 'crypto';

@Injectable()
export class FilesService {
  private readonly uploadDir: string;

  constructor(private config: ConfigService) {
    // 로컬 스토리지 (MinIO 연동은 Sprint 2에서 전환)
    this.uploadDir = path.join(process.cwd(), 'uploads');
    if (!fs.existsSync(this.uploadDir)) {
      fs.mkdirSync(this.uploadDir, { recursive: true });
    }
  }

  async uploadFile(file: Express.Multer.File, uploaderId: string): Promise<{
    fileId: string;
    fileName: string;
    originalName: string;
    mimeType: string;
    size: number;
    filePath: string;
    url: string;
  }> {
    try {
      const fileId = randomUUID();
      const ext = path.extname(file.originalname);
      const storedName = `${fileId}${ext}`;
      const filePath = path.join(this.uploadDir, storedName);

      fs.writeFileSync(filePath, file.buffer);

      const apiBase = this.config.get<string>('NEXT_PUBLIC_API_URL', 'http://localhost:4000');
      return {
        fileId,
        fileName: storedName,
        originalName: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
        filePath: `/uploads/${storedName}`,
        url: `${apiBase}/uploads/${storedName}`,
      };
    } catch (err) {
      throw new InternalServerErrorException('파일 업로드에 실패했습니다.');
    }
  }

  async deleteFile(fileName: string): Promise<void> {
    const filePath = path.join(this.uploadDir, fileName);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  }
}
