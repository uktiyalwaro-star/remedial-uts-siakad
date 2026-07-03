import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function MatakuliahList() {
const navigate = useNavigate();

const [data, setData] = useState<any[]>([]);

useEffect(() => {
getMatakuliah();
}, []);

const getMatakuliah = async () => {
try {
const res = await api.get("/matakuliah");
setData(res.data);
} catch (error) {
console.log(error);
}
};

const handleDelete = async (id: number) => {
const confirmDelete = confirm("Yakin mau hapus?");

if (!confirmDelete) return;

try {
  await api.delete(`/matakuliah/${id}`);

  setData(
    data.filter((item) => item.id !== id)
  );
} catch (error) {
  console.log(error);
}

};

const handleEdit = (id: number) => {
navigate(`/matakuliah/edit/${id}`);
};

return ( <div className="bg-white p-6 rounded-xl shadow-md"> <div className="flex justify-between items-center mb-6"> <h2 className="text-xl font-semibold">
Data Mata Kuliah </h2> </div>

  <div className="overflow-x-auto">
    <table className="w-full text-left text-sm">
      <thead className="border-b text-gray-600">
        <tr>
          <th className="p-3">Kode MK</th>
          <th className="p-3">Nama Mata Kuliah</th>
          <th className="p-3">SKS</th>
          <th className="p-3">Semester</th>
          <th className="p-3">Jurusan</th>
          <th className="p-3">Dosen</th>
          <th className="p-3">Aksi</th>
        </tr>
      </thead>

      <tbody>
        {data.map((m) => (
          <tr
            key={m.id}
            className="border-b hover:bg-gray-50"
          >
            <td className="p-3">{m.kode || "-"}</td>
            <td className="p-3">{m.nama || "-"}</td>
            <td className="p-3">{m.sks || "-"}</td>
            <td className="p-3">{m.semester || "-"}</td>
            <td className="p-3">{m.jurusan || "-"}</td>
            <td className="p-3">{m.dosen || "-"}</td>

            <td className="p-3">
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(m.id)}
                  className="bg-yellow-400 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(m.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Hapus
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>

);
}
