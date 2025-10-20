import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { CloudinaryModule } from './cloudinary/cloudinary.module';
import { HospitalModule } from './hospital/hospital.module';
import { ClinicModule } from './clinic/clinic.module';


@Module({
  imports: [ConfigModule.forRoot({
      isGlobal: true, 
  }),
     UsersModule, PrismaModule, AuthModule, CloudinaryModule, HospitalModule, ClinicModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
