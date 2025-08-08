import * as bcrypt from 'bcryptjs';
import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { responseSuccess } from '../common/response/response.helper';
import { plainToInstance } from 'class-transformer';
import { UserDto } from './dto/user.dto';
@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}
  async create(createUserDto: CreateUserDto) {

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);
    
    createUserDto.password = hashedPassword;
    const newUser = await  this.prisma.user.create({
      data : createUserDto,
    });

    const serializedUser = plainToInstance(UserDto, newUser);
    
    return responseSuccess(serializedUser, 'User created'); 
  }

  async findAll(page: number, limit: number,search? : string) {
   const skip = (page - 1) * limit;
    const where = search
    ? {
        OR: [
          { name: { contains: search.toLowerCase() } },
          { email: { contains: search.toLowerCase() } },
        ],
      }
    : {};
    const [data, total] = await Promise.all([
      this.prisma.user.findMany({
        where,
        skip,
        take:  Number(limit),
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.user.count({where}),
    ]);

    return responseSuccess({users : data,total},'get all user',200,page,limit);
  }

  async findOne(id: number) {
    const user = await this.prisma.user.findUnique({
    where: {
      id: id,
    },
  });
    return responseSuccess(user,'find one user',200);
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const userUpdate = this.prisma.user.update({
      where: { id },
      data: updateUserDto,
    });
    return responseSuccess(userUpdate,'update user',200);
  }

  async remove(id: number) {
    const userDelete = await this.prisma.user.update({
    where: { id },
    data: { isDeleted: true },
  });

    return responseSuccess(userDelete,'delete user',200);
  }
}
