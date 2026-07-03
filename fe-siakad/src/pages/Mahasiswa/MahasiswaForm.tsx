import { useState } from "react";
import api from "../../services/api";
import { useNavigate } from "react-router-dom";

export default function MahasiswaForm() {
  const [nim, setNim] = useState("");
  const [nama, setNama] = useState("");
  const [jurusan, setJurusan] = useState("");
  const [semester, setSemester] = useState("");
  const [email, setEmail] = useState("");
  const [hp, setHp] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (!nama || !nim) {
      return alert("NIM dan Nama wajib diisi!");
    }

    try {
      await api.post("/mahasiswa", {
        nim,
        nama,
        jurusan,
        semester,
        email,
        hp,
      });

      navigate("/mahasiswa");
    } catch (error) {
      console.log(error);
      alert("Gagal tambah data");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-6">
        Tambah Mahasiswa
      </h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-xl p-6 space-y-4 max-w-xl"
      >

        <input
          value={nim}
          onChange={(e) => setNim(e.target.value)}
          placeholder="NIM"
          className="border px-3 py-2 rounded w-full"
        />

        <input
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Nama Mahasiswa"
          className="border px-3 py-2 rounded w-full"
        />

        <input
          value={jurusan}
          onChange={(e) => setJurusan(e.target.value)}
          placeholder="Jurusan"
          className="border px-3 py-2 rounded w-full"
        />

        <input
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          placeholder="Semester"
          className="border px-3 py-2 rounded w-full"
        />

        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="border px-3 py-2 rounded w-full"
        />

        <input
          value={hp}
          onChange={(e) => setHp(e.target.value)}
          placeholder="No HP"
          className="border px-3 py-2 rounded w-full"
        />

        <button
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Simpan
        </button>

      </form>
    </div>
  );
}