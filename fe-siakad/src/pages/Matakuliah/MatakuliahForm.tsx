import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function MatakuliahForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    kode: "",
    nama: "",
    sks: "",
    semester: "",
    jurusan: "",
    dosen: "",
  });

  const handleChange = (e: any) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    try {
      await api.post("/matakuliah", {
        ...form,
        sks: Number(form.sks),
        semester: Number(form.semester),
      });

      alert("Data Matakuliah berhasil disimpan!");

      navigate("/matakuliah");
    } catch (error) {
      console.log(error);
      alert("Gagal menyimpan data");
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-xl font-bold mb-4">
        Tambah Matakuliah
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          name="kode"
          placeholder="Kode MK"
          className="border p-2 w-full"
          onChange={handleChange}
        />

        <input
          type="text"
          name="nama"
          placeholder="Nama Mata Kuliah"
          className="border p-2 w-full"
          onChange={handleChange}
        />

        <input
          type="number"
          name="sks"
          placeholder="SKS"
          className="border p-2 w-full"
          onChange={handleChange}
        />

        <input
          type="number"
          name="semester"
          placeholder="Semester"
          className="border p-2 w-full"
          onChange={handleChange}
        />

        <input
          type="text"
          name="jurusan"
          placeholder="Jurusan"
          className="border p-2 w-full"
          onChange={handleChange}
        />

        <input
          type="text"
          name="dosen"
          placeholder="Nama Dosen"
          className="border p-2 w-full"
          onChange={handleChange}
        />

        <div className="flex gap-2">
          <button
            type="submit"
            className="bg-indigo-600 text-white px-4 py-2 rounded"
          >
            Simpan
          </button>

          <button
            type="button"
            onClick={() => navigate("/matakuliah")}
            className="bg-gray-500 text-white px-4 py-2 rounded"
          >
            Batal
          </button>
        </div>

      </form>
    </div>
  );
}