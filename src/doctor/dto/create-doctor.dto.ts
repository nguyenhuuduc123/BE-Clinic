import {
  IsInt,
  IsOptional,
  IsString,
  IsNumber,
  IsPositive,
  IsDecimal,
} from 'class-validator';

export class CreateDoctorDto {
  @IsInt()
  id: number;

  @IsInt()
  specialtyId: number;

  @IsOptional()
  @IsInt()
  experienceYears?: number;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  consultationFee?: number;

  @IsOptional()
  @IsString()
  workingClinic?: string;

  @IsOptional()
  @IsInt()
  clinicId?: number;
}
