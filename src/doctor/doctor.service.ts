import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateDoctorDto } from './dto/create-doctor.dto';
import { UpdateDoctorDto } from './dto/update-doctor.dto';
import { responseError, responseSuccess } from 'src/common/response/response.helper';



@Injectable()
export class DoctorService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createDoctorDto: CreateDoctorDto) {
    const doctor = await this.prisma.doctor.create({
      data: createDoctorDto,
      include: {
        user: true,
        specialty: true,
        clinic: true,
      },
    });
    Logger.log('Doctor created successfully', 'DoctorService');
    return responseSuccess(doctor);
  }

  async findAll(page = 1, limit = 10, search?: string) {
    const skip = (page - 1) * limit;

    const where = search
      ? {
          OR: [
            { user: { name: { contains: search, mode: 'insensitive' } } },
            { workingClinic: { contains: search, mode: 'insensitive' } },
          ],
        }
      : {};

    const [data, total] = await Promise.all([
      this.prisma.doctor.findMany({
        where,
        skip,
        take: limit,
        include: {
          user: true,
          specialty: true,
          clinic: true,
        },
      }),
      this.prisma.doctor.count({ where }),
    ]);

   // return responseSuccess({ data, total, page, limit });
    return responseSuccess(data,'doctor fetched successfully',201,page,limit,Math.ceil(total / limit));
  }

  async findOne(id: number) {
    const doctor = await this.prisma.doctor.findUnique({
      where: { id },
      include: {
        user: true,
        specialty: true,
        clinic: true,
        schedules: true,
      },
    });
    if (!doctor) throw new NotFoundException('Doctor not found');
    return responseSuccess(doctor);
  }

  async update(id: number, updateDoctorDto: UpdateDoctorDto) {
    // query check doctor exist
    const existingDoctor = await this.prisma.doctor.findUnique({
      where: { id },
    });
    if (!existingDoctor) return  responseError('Doctor not found');

    const doctor = await this.prisma.doctor.update({
      where: { id },
      data: updateDoctorDto,
      include: {
        user: true,
        specialty: true,
        clinic: true,
      },
    });
    Logger.log(`Doctor updated successfully (ID: ${id})`, 'DoctorService');
    return responseSuccess(doctor);
  }

  async remove(id: number) {
    const doctor = await this.prisma.doctor.delete({
      where: { id },
    });
    Logger.log(`Doctor deleted successfully (ID: ${id})`, 'DoctorService');
    return responseSuccess(doctor);
  }
}
