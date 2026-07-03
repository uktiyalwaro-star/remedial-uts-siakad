export enum KategoriRuangan {
  LAB = 'LAB',
  RUANGAN_KELAS = 'RUANGAN_KELAS',
}

export class Ruangan {
  kodeRuangan: string;
  namaRuangan: string;
  gedung: string;
  lantai: number;
  kapasitas: number;
  kategori: KategoriRuangan;
}