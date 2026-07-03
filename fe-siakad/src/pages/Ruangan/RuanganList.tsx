import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function RuanganList() {
  const navigate = useNavigate();

  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [kategori, setKategori] = useState("");

  useEffect(() => {
    getRuangan();
  }, []);

  const getRuangan = async () => {
    setLoading(true);

    try {
      const res = await api.get("/ruangan", {
        params: {
          search,
          kategori,
        },
      });

      setData(res.data);
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  };

  const handleDelete = async (kodeRuangan: string) => {
    const confirmDelete = confirm("Yakin ingin menghapus data?");

    if (!confirmDelete) return;

    try {
      await api.delete(`/ruangan/${kodeRuangan}`);

      setData(
        data.filter(
          (item) => item.kodeRuangan !== kodeRuangan
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6">

      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">

        <h2 className="text-xl font-semibold">
          Data Ruangan
        </h2>

        <div className="flex flex-wrap gap-3">

          <input
            type="text"
            placeholder="Cari Ruangan..."
            className="border rounded-lg px-3 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            className="border rounded-lg px-3 py-2"
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
          >
            <option value="">Semua</option>
            <option value="LAB">LAB</option>
            <option value="RUANGAN_KELAS">
              RUANGAN KELAS
            </option>
          </select>

          <button
            onClick={getRuangan}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 rounded-lg transition"
          >
            Cari
          </button>

        </div>

      </div>

      {loading ? (

        <div className="text-center py-10">
          Loading...
        </div>

      ) : (

        <div className="overflow-x-auto">

          <table className="w-full text-sm">

            <thead>

              <tr className="bg-gray-100 text-left text-gray-700">

                <th className="p-3">Kode</th>
                <th className="p-3">Nama Ruangan</th>
                <th className="p-3">Gedung</th>
                <th className="p-3">Lantai</th>
                <th className="p-3">Kapasitas</th>
                <th className="p-3">Kategori</th>
                <th className="p-3 text-center">
                  Aksi
                </th>

              </tr>

            </thead>

            <tbody>

              {data.length === 0 ? (

                <tr>

                  <td
                    colSpan={7}
                    className="text-center py-8 text-gray-500"
                  >
                    Data Ruangan tidak ditemukan.
                  </td>

                </tr>

              ) : (

                data.map((r) => (

                  <tr
                    key={r.kodeRuangan}
                    className="border-b hover:bg-gray-50"
                  >

                    <td className="p-3">{r.kodeRuangan}</td>
                    <td className="p-3">{r.namaRuangan}</td>
                    <td className="p-3">{r.gedung}</td>
                    <td className="p-3">{r.lantai}</td>
                    <td className="p-3">{r.kapasitas}</td>
                    <td className="p-3">{r.kategori}</td>

                    <td className="p-3">

                      <div className="flex justify-center gap-2">

                        <button
                          onClick={() =>
                            navigate(`/ruangan/edit/${r.kodeRuangan}`)
                          }
                          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-md"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(r.kodeRuangan)
                          }
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md"
                        >
                          Hapus
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      )}

    </div>
  );
}