import { IsInt, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreatePrescriptionDto {
  @IsNotEmpty()
  @IsInt()
  appointmentId: number;

  @IsNotEmpty()
  @IsInt()
  doctorId: number;

  @IsNotEmpty()
  @IsString()
  medicineList: string; // ví dụ: "Paracetamol 500mg - 2 viên/ngày; Vitamin C 1000mg - 1 viên/ngày"

  @IsOptional()
  @IsString()
  notes?: string;
}
