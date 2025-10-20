import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateSpecialtyDto {
  @IsString()
  @IsNotEmpty({ message: 'Tên chuyên khoa không được để trống' })
  name: string;

  @IsString()
  @IsOptional()
  description?: string;
}
