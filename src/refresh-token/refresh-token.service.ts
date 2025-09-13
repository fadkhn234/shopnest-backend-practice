import { Injectable } from '@nestjs/common';

import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RefreshTokenService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, token: string, expiresAt: Date) {
    const hash = await bcrypt.hash(token, 10);
    return this.prisma.refreshToken.create({
      data: { userId, tokenHash: hash, expiresAt },
    });
  }

  async findByUser(userId: number) {
    return this.prisma.refreshToken.findMany({ where: { userId } });
  }

  async revoke(userId: number) {
    return this.prisma.refreshToken.deleteMany({ where: { userId } });
  }

  async validate(userId: number, token: string) {
    const tokens = await this.findByUser(userId);
    for (const t of tokens) {
      const isMatch = await bcrypt.compare(token, t.tokenHash);
      if (isMatch && t.expiresAt > new Date()) return true;
    }
    return false;
  }
}
