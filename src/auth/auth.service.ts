import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { LoginDto } from './dto/login.dto';
import { LOGGER } from 'src/utils/logger';
import { SignupDto } from './dto/signup.dto';
import { responseError } from 'src/common/response/response.helper';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async validateUser(email: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { email } });
    
    if (!user) throw new UnauthorizedException('Email not found');
   
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) throw new UnauthorizedException('Invalid password');
    return user;
  }

  async login(dto: LoginDto) {
    
    const user = await this.validateUser(dto.email, dto.password);

    const payload = {
      sub: user.id,
      role: user.role,
      email: user.email,
    };
    
    LOGGER.info(`User ${user.email} logged in successfully`);
    return {
      access_token: this.jwtService.sign(payload, { expiresIn: '1d' }),
      refresh_token: this.jwtService.sign(payload, { expiresIn: '7d' }),
    };
  }


  async signup(dto: SignupDto) {
     const { email, password, name, phone, gender } = dto;

    const existingUser = await this.prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      throw  responseError('Email đã tồn tại');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await this.prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        phone,
        gender,
      },
    });

    const { password: _, ...result } = user;

    const payload = {
      sub: user.id,
      role: user.role,
      email: user.email,
    };
    LOGGER.info(`User ${user.email} signup successfully`);
    return {
      access_token: this.jwtService.sign(payload, { expiresIn: '1d' }),
      refresh_token: this.jwtService.sign(payload, { expiresIn: '7d' }),
      user: result,
    };
  }

  async googleLogin(req) {
    if (!req.user) {
      return 'No user from google';
    }

    // Kiểm tra user đã tồn tại chưa
    let user = await this.prisma.user.findUnique({
      where: { email: req.user.email },
    });

    if (!user) {
      // user = await this.prisma.user.create({
      //   data: {
      //     name: `${req.user.firstName} ${req.user.lastName}`,
      //     email: req.user.email
      //     // avatar: req.user.picture,
      //     // provider: 'GOOGLE',
      //   },
      // });
    }

    const payload = { email: user.email, sub: user.id };
    const token = this.jwtService.sign(payload);

    return {
      message: 'Login successful',
      access_token: token,
      user,
    };
  }

}
