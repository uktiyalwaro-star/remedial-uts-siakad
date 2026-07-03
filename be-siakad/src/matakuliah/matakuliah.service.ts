import { Injectable } from '@nestjs/common';
import { CreateMatakuliahDto } from './create-matakuliah.dto';

@Injectable()
export class MatakuliahService {
  private data = [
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

  create(dto: CreateMatakuliahDto) {
    const dataBaru = {
      id: this.data.length + 1,
      ...dto,
    };

    this.data.push(dataBaru);

    return dataBaru;
  }

  findAll() {
    return this.data;
  }

  findOne(id: number) {
    return this.data.find((m) => m.id === id);
  }

  update(id: number, dto: CreateMatakuliahDto) {
    const index = this.data.findIndex((m) => m.id === id);

    if (index === -1) {
      return { message: 'Data tidak ditemukan' };
    }

    this.data[index] = {
      ...this.data[index],
      ...dto,
    };

    return this.data[index];
  }

  remove(id: number) {
    const index = this.data.findIndex((m) => m.id === id);

    if (index === -1) {
      return { message: 'Data tidak ditemukan' };
    }

    return this.data.splice(index, 1)[0];
  }
}