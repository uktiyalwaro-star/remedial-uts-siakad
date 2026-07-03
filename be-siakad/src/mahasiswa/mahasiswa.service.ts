import { Injectable } from '@nestjs/common';
import { CreateMahasiswaDto } from './dto/create-mahasiswa.dto';
import { UpdateMahasiswaDto } from './dto/update-mahasiswa.dto';
import { EmailService } from '../email/email.service';

const mahasiswa = [
  {
    id: 1,
    nim: '2311001',
    nama: 'Budi',
    jurusan: 'Informatika',
    semester: 4,
    email: 'budi@gmail.com',
    hp: '08123456789',
  },
  {
    id: 2,
    nim: '2311002',
    nama: 'Siti',
    jurusan: 'Sistem Informasi',
    semester: 2,
    email: 'siti@gmail.com',
    hp: '08129876543',
  },
  {
    id: 3,
    nim: '2311003',
    nama: 'Andi',
    jurusan: 'Teknik Industri',
    semester: 6,
    email: 'andi@gmail.com',
    hp: '081212121212',
  },
];

@Injectable()
export class MahasiswaService {
  constructor(private readonly emailService: EmailService) {}

  async create(createMahasiswaDto: CreateMahasiswaDto) {
    await this.emailService.sendRegistrationEmail(
      createMahasiswaDto.email,
      createMahasiswaDto.nama,
    );

    const dataBaru = {
      id: mahasiswa.length + 1,
      ...createMahasiswaDto,
    };

    mahasiswa.push(dataBaru);

    return dataBaru;
  }

  findAll() {
    return mahasiswa;
  }

  findOne(id: number) {
    return mahasiswa.find((m) => m.id === id);
  }

  update(id: number, updateMahasiswaDto: UpdateMahasiswaDto) {
    const index = mahasiswa.findIndex((m) => m.id === id);

    if (index === -1) {
      return { message: 'Data tidak ditemukan' };
    }

    mahasiswa[index] = {
      ...mahasiswa[index],
      ...updateMahasiswaDto,
    };

    return mahasiswa[index];
  }

  remove(id: number) {
    const index = mahasiswa.findIndex((m) => m.id === id);

    if (index === -1) {
      return { message: 'Data tidak ditemukan' };
    }

    const deleted = mahasiswa.splice(index, 1);

    return deleted[0];
  }
}