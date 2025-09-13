import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTagDto } from './dto/create-tag.dto';

@Injectable()
export class TagService {
  constructor(private prisma: PrismaService) {}

  async createTag(dto: CreateTagDto) {
    return this.prisma.tag.create({
      data: { name: dto.name },
    });
  }

  async findAll() {
    return this.prisma.tag.findMany();
  }

  async findOne(id: number) {
    return this.prisma.tag.findUnique({ where: { id } });
  }

  async delete(id: number) {
    return this.prisma.tag.delete({ where: { id } });
  }

  async addTagToProduct(productId: number, tagId: number) {
    return this.prisma.productTag.create({
      data: {
        productId,
        tagId,
      },
    });
  }

  async getTagsForProduct(productId: number) {
    return this.prisma.productTag.findMany({
      where: { productId },
      include: { tag: true },
    });
  }
}
