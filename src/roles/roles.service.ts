import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateRoleDto } from './dto/create-role.dto';

@Injectable()
export class RolesService {
  constructor(private prisma: PrismaService) {}
  async create(dto: CreateRoleDto) {
    const exists = await this.prisma.role.findUnique({
      where: { name: dto.name },
    });

    if (exists) throw new BadRequestException('Role already exists');
    return this.prisma.role.create({
      data: { name: dto.name },
    });
  }
  async findAll() {
    return this.prisma.role.findMany();
  }
}
