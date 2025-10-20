import { IsString, IsOptional, IsBoolean, IsDateString, IsEmail } from 'class-validator';

export class CreateHospitalDto {
  @IsString()
  name: string;

  @IsString()
  address: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsOptional()
  @IsString()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  website?: string;

  @IsOptional()
  @IsDateString()
  openTime?: Date;

  @IsOptional()
  @IsDateString()
  closeTime?: Date;

  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
