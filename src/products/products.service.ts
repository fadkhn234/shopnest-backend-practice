import { Injectable } from '@nestjs/common';

import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProductService {
  constructor(private prisma: PrismaService) {}

  async create(createProductDto: CreateProductDto) {
    if (createProductDto.categoryId) {
      const category = await this.prisma.category.findUnique({
        where: { id: createProductDto.categoryId },
      });
      if (!category) {
        throw new Error(
          `Category with ID ${createProductDto.categoryId} does not exist`,
        );
      }
    }
    return this.prisma.product.create({
      data: createProductDto,
    });
  }

  async findAll() {
    return this.prisma.product.findMany({
      include: {
        productTags: {
          include: { tag: true },
        },
      },
    });
  }

  async findOne(id: number) {
    return this.prisma.product.findUnique({
      where: { id },
    });
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    return this.prisma.product.update({
      where: { id },
      data: updateProductDto,
    });
  }

  async remove(id: number) {
    return this.prisma.product.delete({
      where: { id },
    });
  }

  async searchProducts(query: string, page = 1, limit = 10) {
    const filters: any[] = [{ name: { contains: query, mode: 'insensitive' } }];

    if (query) {
      filters.push({ description: { contains: query, mode: 'insensitive' } });
    }

    return this.prisma.product.findMany({
      where: {
        OR: filters,
      },
      skip: (page - 1) * limit,
      take: limit,
    });
  }
}
