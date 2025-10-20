import { Injectable, Logger } from '@nestjs/common';
import { CreateHospitalDto } from './dto/create-hospital.dto';
import { UpdateHospitalDto } from './dto/update-hospital.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { responseSuccess } from 'src/common/response/response.helper';

@Injectable()
export class HospitalService {
  constructor(private prisma: PrismaService) {}

 async create(createHospitalDto: CreateHospitalDto) {
    const dataRes = await this.prisma.hospital.create({
      data: createHospitalDto,
    });
    Logger.log(`Hospital created successfully`, 'HospitalService');
    return responseSuccess(dataRes);
  }

 async findAll(page = 1, limit = 10, search?: string) {
    const skip = (page - 1) * limit;
    const where = search
      ? {
          OR: [
            { name: { contains: search, mode: 'insensitive' } },
            { address: { contains: search, mode: 'insensitive' } },
          ],
        }
     : {};
    const [data, total] = await Promise.all([
      this.prisma.hospital.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.hospital.count({ where }),
    ]);
    return responseSuccess(data,'Hospitals fetched successfully',201,page,limit,Math.ceil(total / limit));
  }

  findOne(id: number) {
    return `This action returns a #${id} hospital`;
  }

 async update(id: number, updateHospitalDto: UpdateHospitalDto) {
    const dataRes = await this.prisma.hospital.update({
      where: { id },
      data: updateHospitalDto,
    });
    return responseSuccess(dataRes);
  }

  remove(id: number) {
    return `This action removes a #${id} hospital`;
  }
}
