import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
  Min,
  MinLength,
} from 'class-validator';
import { KategoriRuangan } from '../entities/ruangan.entity';

export class CreateRuanganDto {
  @IsString()
  @MinLength(3)
  kodeRuangan: string;

  @IsString()
  @IsNotEmpty()
  namaRuangan: string;

  @IsString()
  @IsNotEmpty()
  gedung: string;

  @IsNumber()
  lantai: number;

  @IsNumber()
  @Min(1)
  kapasitas: number;

  @IsEnum(KategoriRuangan)
  kategori: KategoriRuangan;
}