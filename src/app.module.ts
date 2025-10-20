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
import { DoctorModule } from './doctor/doctor.module';
import { SpecialtyModule } from './specialty/specialty.module';
import { ScheduleModule } from './schedule/schedule.module';
import { AppointmentModule } from './appointment/appointment.module';
import { DepartmentModule } from './department/department.module';
import { PrescriptionModule } from './prescription/prescription.module';


@Module({
  imports: [ConfigModule.forRoot({
    isGlobal: true,
  }),
    UsersModule, PrismaModule, AuthModule, CloudinaryModule, HospitalModule, ClinicModule, DoctorModule, SpecialtyModule, ScheduleModule, AppointmentModule, DepartmentModule, PrescriptionModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
