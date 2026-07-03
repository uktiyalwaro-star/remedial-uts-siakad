import { useEffect, useMemo, useState } from "react";
import api from "../services/api";

type Mahasiswa = {
  nim?: string;
  nama?: string;
  jurusan?: string;
  semester?: number;
};

type MataKuliah = {
  kode?: string;
  nama?: string;
  sks?: number;
};

export default function Dashboard() {
  const [mahasiswa, setMahasiswa] = useState<Mahasiswa[]>([]);
  const [matakuliah, setMatakuliah] = useState<MataKuliah[]>([]);

  useEffect(() => {
    Promise.all([
      api.get("/mahasiswa"),
      api.get("/matakuliah"),
    ])
      .then(([resMahasiswa, resMatakuliah]) => {
        setMahasiswa(
          Array.isArray(resMahasiswa.data)
            ? resMahasiswa.data
            : []
        );

        setMatakuliah(
          Array.isArray(resMatakuliah.data)
            ? resMatakuliah.data
            : []
        );
      })
      .catch((err) => console.log(err));
  }, []);

  const getAngkatan = (semester?: number) => {
    if (!semester) return "-";

    const tahunSekarang = new Date().getFullYear();

    return tahunSekarang - Math.floor(semester / 2);
  };

  const totalSKS = useMemo(() => {
    return matakuliah.reduce(
      (total, item) => total + Number(item.sks ?? 0),
      0
    );
  }, [matakuliah]);

  const rataSKS = useMemo(() => {
    if (matakuliah.length === 0) return "0";

    return (totalSKS / matakuliah.length).toFixed(2);
  }, [matakuliah, totalSKS]);

  const topMahasiswa = [...mahasiswa]
    .sort(
      (a, b) =>
        Number(b.semester ?? 0) -
        Number(a.semester ?? 0)
    )
    .slice(0, 3);

  const topMatakuliah = [...matakuliah]
    .sort(
      (a, b) =>
        Number(b.sks ?? 0) -
        Number(a.sks ?? 0)
    )
    .slice(0, 3);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">

      <h1 className="text-3xl font-bold mb-6">
        Dashboard Akademik
      </h1>

      {/* Ringkasan */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

        <div className="bg-white rounded-xl shadow p-5">
          <h3 className="text-gray-500 text-sm">
            Total Mahasiswa
          </h3>

          <p className="text-4xl font-bold text-blue-600 mt-2">
            {mahasiswa.length}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <h3 className="text-gray-500 text-sm">
            Total Mata Kuliah
          </h3>

          <p className="text-4xl font-bold text-green-600 mt-2">
            {matakuliah.length}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <h3 className="text-gray-500 text-sm">
            Total SKS
          </h3>

          <p className="text-4xl font-bold text-orange-500 mt-2">
            {totalSKS}
          </p>
        </div>

        <div className="bg-white rounded-xl shadow p-5">
          <h3 className="text-gray-500 text-sm">
            Rata-rata SKS
          </h3>

          <p className="text-4xl font-bold text-purple-600 mt-2">
            {rataSKS}
          </p>
        </div>

      </div>

      {/* Top Mahasiswa */}
      <div className="bg-white rounded-xl shadow p-5 mb-8">

        <h2 className="text-xl font-bold mb-4">
          Top 3 Mahasiswa
        </h2>

        <table className="w-full">

          <thead className="border-b">
            <tr>
              <th className="text-left py-2">NIM</th>
              <th className="text-left py-2">Nama</th>
              <th className="text-left py-2">Program Studi</th>
              <th className="text-left py-2">Angkatan</th>
            </tr>
          </thead>

          <tbody>

            {topMahasiswa.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="py-2">{item.nim}</td>
                <td>{item.nama}</td>
                <td>{item.jurusan}</td>
                <td>{getAngkatan(item.semester)}</td>
              </tr>
            ))}

            {topMahasiswa.length === 0 && (
              <tr>
                <td
                  colSpan={4}
                  className="text-center py-4 text-gray-500"
                >
                  Tidak ada data mahasiswa
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

      {/* Top Mata Kuliah */}
      <div className="bg-white rounded-xl shadow p-5">

        <h2 className="text-xl font-bold mb-4">
          Top 3 Mata Kuliah
        </h2>

        <table className="w-full">

          <thead className="border-b">
            <tr>
              <th className="text-left py-2">Kode</th>
              <th className="text-left py-2">Nama Mata Kuliah</th>
              <th className="text-left py-2">SKS</th>
            </tr>
          </thead>

          <tbody>

            {topMatakuliah.map((item, index) => (
              <tr key={index} className="border-b">
                <td className="py-2">{item.kode}</td>
                <td>{item.nama}</td>
                <td>{item.sks}</td>
              </tr>
            ))}

            {topMatakuliah.length === 0 && (
              <tr>
                <td
                  colSpan={3}
                  className="text-center py-4 text-gray-500"
                >
                  Tidak ada data mata kuliah
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}