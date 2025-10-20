import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { Prisma } from '@prisma/client';

@Injectable()
export class SpecialtyService {
  constructor(private prisma: PrismaService) {}

  async create(data: Prisma.SpecialtyCreateInput) {
    return this.prisma.specialty.create({ data });
  }

  async findAll() {
    return this.prisma.specialty.findMany({
      include: { doctors: true }, // Lấy cả danh sách bác sĩ nếu muốn
    });
  }

  async findOne(id: number) {
    const specialty = await this.prisma.specialty.findUnique({
      where: { id },
      include: { doctors: true },
    });
    if (!specialty) throw new NotFoundException('Specialty not found');
    return specialty;
  }

  async update(id: number, data: Prisma.SpecialtyUpdateInput) {
    const exist = await this.prisma.specialty.findUnique({ where: { id } });
    if (!exist) throw new NotFoundException('Specialty not found');
    return this.prisma.specialty.update({
      where: { id },
      data,
    });
  }

  async remove(id: number) {
    const exist = await this.prisma.specialty.findUnique({ where: { id } });
    if (!exist) throw new NotFoundException('Specialty not found');
    return this.prisma.specialty.delete({ where: { id } });
  }
}
