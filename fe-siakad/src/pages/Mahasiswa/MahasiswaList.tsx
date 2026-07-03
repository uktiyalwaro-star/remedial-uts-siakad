import { useEffect, useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

export default function MahasiswaList() {

  const [data, setData] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    getMahasiswa();
  }, []);

  const getMahasiswa = async () => {
    try {
      const res = await api.get("/mahasiswa");
      setData(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleDelete = async (id: number) => {

    const confirmDelete = confirm(
      "Yakin mau hapus?"
    );

    if (!confirmDelete) return;

    try {

      await api.delete(
        `/mahasiswa/${id}`
      );

      getMahasiswa();

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="p-6">

      <h2 className="text-xl font-semibold mb-6">
        Data Mahasiswa
      </h2>

      <div className="bg-white rounded-xl shadow-md p-6 overflow-x-auto">

        <table className="w-full text-sm">

          <thead>
            <tr className="text-left border-b text-gray-600">

              <th className="py-3">ID</th>
              <th>NIM</th>
              <th>Nama</th>
              <th>Jurusan</th>
              <th>Semester</th>
              <th>Email</th>
              <th>No HP</th>
              <th>Aksi</th>

            </tr>
          </thead>

          <tbody>

            {data.map((item: any) => (

              <tr
                key={item.id}
                className="border-b hover:bg-gray-50"
              >

                <td className="py-3">
                  {item.id}
                </td>

                <td>
                  {item.nim || "-"}
                </td>

                <td>
                  {item.nama || "-"}
                </td>

                <td>
                  {item.jurusan || "-"}
                </td>

                <td>
                  {item.semester || "-"}
                </td>

                <td>
                  {item.email || "-"}
                </td>

                <td>
                  {item.hp || "-"}
                </td>

                <td>

                  <div className="flex gap-3">

                    <button
                      onClick={() =>
                        navigate(
                          `/mahasiswa/edit/${item.id}`
                        )
                      }
                      className="bg-yellow-400 text-white px-4 py-2 rounded-md text-sm hover:bg-yellow-500"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(item.id)
                      }
                      className="bg-red-500 text-white px-4 py-2 rounded-md text-sm hover:bg-red-600"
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