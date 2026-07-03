import {
  Controller,
  Get,
} from '@nestjs/common';

// =========================
// DATABASE MAHASISWA
// =========================
let mahasiswa = [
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

// =========================
// DATABASE MATAKULIAH
// =========================
let matakuliah = [
  {
    id: 1,
    kode: 'IF101',
    nama: 'Pemrograman Web',
    sks: 3,
    semester: 4,
    jurusan: 'Informatika',
    dosen: 'Pak Budi',
  },
  {
    id: 2,
    kode: 'IF102',
    nama: 'Basis Data',
    sks: 3,
    semester: 3,
    jurusan: 'Informatika',
    dosen: 'Bu Siti',
  },
  {
    id: 3,
    kode: 'IF103',
    nama: 'Jaringan Komputer',
    sks: 2,
    semester: 4,
    jurusan: 'Informatika',
    dosen: 'Pak Andi',
  },
];

@Controller()
export class AppController {
  @Get('mahasiswa')
  getMahasiswa() {
    return mahasiswa;
  }

  @Get('matakuliah')
  getMatakuliah() {
    return matakuliah;
  }
}