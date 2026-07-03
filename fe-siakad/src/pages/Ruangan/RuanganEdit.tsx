import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function RuanganEdit() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    kodeRuangan: "LAB001",
    namaRuangan: "Lab Komputer",
    gedung: "Gedung A",
    lantai: "2",
    kapasitas: "30",
    kategori: "LAB",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    alert("Data Ruangan berhasil diupdate!");

    navigate("/ruangan");
  };

  return (
    <div className="bg-white p-6 rounded shadow">

      <h2 className="text-xl font-bold mb-4">
        Edit Ruangan : {id}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          name="kodeRuangan"
          value={form.kodeRuangan}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          type="text"
          name="namaRuangan"
          value={form.namaRuangan}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          type="text"
          name="gedung"
          value={form.gedung}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          type="number"
          name="lantai"
          value={form.lantai}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <input
          type="number"
          name="kapasitas"
          value={form.kapasitas}
          onChange={handleChange}
          className="border p-2 w-full"
        />

        <select
          name="kategori"
          value={form.kategori}
          onChange={handleChange}
          className="border p-2 w-full"
        >
          <option value="LAB">LAB</option>
          <option value="RUANGAN_KELAS">RUANGAN_KELAS</option>
        </select>

        <div className="flex gap-2">

          <button
            type="submit"
            className="bg-yellow-500 text-white px-4 py-2 rounded"
          >
            Update
          </button>

          <button
            type="button"
            onClick={() => navigate("/ruangan")}
            className="bg-gray-500 text-white px-4 py-2 rounded"
          >
            Batal
          </button>

        </div>

      </form>

    </div>
  );
}