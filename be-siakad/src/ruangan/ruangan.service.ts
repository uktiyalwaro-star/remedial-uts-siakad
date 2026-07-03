import { Injectable } from '@nestjs/common';
import { CreateRuanganDto } from './dto/create-ruangan.dto';
import { UpdateRuanganDto } from './dto/update-ruangan.dto';
import { KategoriRuangan } from './entities/ruangan.entity';

const ruangan = [
  {
    kodeRuangan: 'LAB001',
    namaRuangan: 'Lab Komputer 1',
    gedung: 'Gedung A',
    lantai: 2,
    kapasitas: 30,
    kategori: KategoriRuangan.LAB,
  },
  {
    kodeRuangan: 'RK101',
    namaRuangan: 'Ruang Kelas 101',
    gedung: 'Gedung B',
    lantai: 1,
    kapasitas: 40,
    kategori: KategoriRuangan.RUANGAN_KELAS,
  },
];

@Injectable()
export class RuanganService {
  create(createRuanganDto: CreateRuanganDto) {
    ruangan.push(createRuanganDto);
    return createRuanganDto;
  }

  findAll(search?: string, kategori?: string) {
    let data = ruangan;

    if (search) {
      data = data.filter(
        (r) =>
          r.kodeRuangan.toLowerCase().includes(search.toLowerCase()) ||
          r.namaRuangan.toLowerCase().includes(search.toLowerCase()),
      );
    }

    if (kategori) {
      data = data.filter((r) => r.kategori === kategori);
    }

    return data;
  }

  findOne(kodeRuangan: string) {
    return ruangan.find((r) => r.kodeRuangan === kodeRuangan);
  }

  update(kodeRuangan: string, updateRuanganDto: UpdateRuanganDto) {
    const index = ruangan.findIndex(
      (r) => r.kodeRuangan === kodeRuangan,
    );

    if (index === -1) {
      return { message: 'Data tidak ditemukan' };
    }

    ruangan[index] = {
      ...ruangan[index],
      ...updateRuanganDto,
    };

    return ruangan[index];
  }

  remove(kodeRuangan: string) {
    const index = ruangan.findIndex(
      (r) => r.kodeRuangan === kodeRuangan,
    );

    if (index === -1) {
      return { message: 'Data tidak ditemukan' };
    }

    return ruangan.splice(index, 1)[0];
  }
}