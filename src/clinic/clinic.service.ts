import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateClinicDto } from './dto/create-clinic.dto';
import { UpdateClinicDto } from './dto/update-clinic.dto';
import { responseSuccess } from 'src/common/response/response.helper';


@Injectable()
export class ClinicService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createClinicDto: CreateClinicDto) {
    const dataRes = await this.prisma.clinic.create({
      data: createClinicDto,
    });
    Logger.log('Clinic created successfully', 'ClinicService');
    return responseSuccess(dataRes);
  }

  async findAll(page = 1, limit = 10, search?: string) {
    const skip = (page - 1) * limit;
    const where = search
      ? { name: { contains: search, mode: 'insensitive' } }
      : {};

    const [data, total] = await Promise.all([
      this.prisma.clinic.findMany({ where, skip, take: limit }),
      this.prisma.clinic.count({ where }),
    ]);

    return responseSuccess(data, 'Clinics fetched successfully', 201, page, limit, Math.ceil(total / limit));
  }

  async findOne(id: number) {
    const dataRes = await this.prisma.clinic.findUnique({
      where: { id },
    });
    return responseSuccess(dataRes);
  }

  async update(id: number, updateClinicDto: UpdateClinicDto) {
    const dataRes = await this.prisma.clinic.update({
      where: { id },
      data: updateClinicDto,
    });
    Logger.log(`Clinic updated successfully (ID: ${id})`, 'ClinicService');
    return responseSuccess(dataRes);
  }

  async remove(id: number) {
    const dataRes = await this.prisma.clinic.delete({
      where: { id },
    });
    Logger.log(`Clinic deleted successfully (ID: ${id})`, 'ClinicService');
    return responseSuccess(dataRes);
  }
}
