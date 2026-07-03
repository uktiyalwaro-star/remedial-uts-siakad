import { IsNotEmpty, IsNumber, IsString } from 'class-validator';

export class CreateMatakuliahDto {
  @IsNotEmpty()
  @IsString()
  kode: string;

  @IsNotEmpty()
  @IsString()
  nama: string;

  @IsNotEmpty()
  @IsNumber()
  sks: number;

  @IsNotEmpty()
  @IsNumber()
  semester: number;

  @IsNotEmpty()
  @IsString()
  jurusan: string;

  @IsNotEmpty()
  @IsString()
  dosen: string;
}