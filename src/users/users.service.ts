import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import { responseSuccess } from '../common/response/response.helper';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}
  async  create(createUserDto: CreateUserDto) {
    const newUser = await  this.prisma.user.create({
      data : createUserDto,
    });
    return responseSuccess(newUser, 'User created'); 
  }

  findAll() {
    return `This action returns all users`;
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
