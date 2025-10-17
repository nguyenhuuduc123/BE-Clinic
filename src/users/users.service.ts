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

  }

  async findAll(page: number, limit: number,search? : string) {
   
  }

  async findOne(id: number) {
    
   // return responseSuccess(user,'find one user',200);
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
   
  }

  async remove(id: number) {
   
  }
}
