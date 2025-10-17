import { IsString, IsOptional, IsBoolean, IsDateString } from 'class-validator';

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
