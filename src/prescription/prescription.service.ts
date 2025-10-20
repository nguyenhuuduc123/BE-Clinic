import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreatePrescriptionDto } from './dto/create-prescription.dto';
import { UpdatePrescriptionDto } from './dto/update-prescription.dto';

@Injectable()
export class PrescriptionService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreatePrescriptionDto) {
    return this.prisma.prescription.create({
      data: dto,
    });
  }

  async findAll() {
    return this.prisma.prescription.findMany({
      include: {
        doctor: true,
        appointment: true,
      },
    });
  }

  async findOne(id: number) {
    return this.prisma.prescription.findUnique({
      where: { id },
      include: {
        doctor: true,
        appointment: true,
      },
    });
  }

  async update(id: number, dto: UpdatePrescriptionDto) {
    return this.prisma.prescription.update({
      where: { id },
      data: dto,
    });
  }

  async remove(id: number) {
    return this.prisma.prescription.delete({
      where: { id },
    });
  }
}
