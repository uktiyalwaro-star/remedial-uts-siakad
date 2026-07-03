import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function RuanganForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    kodeRuangan: "",
    namaRuangan: "",
    gedung: "",
    lantai: "",
    kapasitas: "",
    kategori: "LAB",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setLoading(true);

    try {
      await api.post("/ruangan", {
        ...form,
        lantai: Number(form.lantai),
        kapasitas: Number(form.kapasitas),
      });

      alert("Data Ruangan berhasil disimpan!");

      navigate("/ruangan");
    } catch (error) {
      console.log(error);
      alert("Gagal menyimpan data");
    }

    setLoading(false);
  };

  return (
    <div className="bg-white p-6 rounded shadow">

      <h2 className="text-xl font-bold mb-4">
        Tambah Ruangan
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <input
          type="text"
          name="kodeRuangan"
          placeholder="Kode Ruangan"
          className="border p-2 w-full"
          value={form.kodeRuangan}
          onChange={handleChange}
        />

        <input
          type="text"
          name="namaRuangan"
          placeholder="Nama Ruangan"
          className="border p-2 w-full"
          value={form.namaRuangan}
          onChange={handleChange}
        />

        <input
          type="text"
          name="gedung"
          placeholder="Gedung"
          className="border p-2 w-full"
          value={form.gedung}
          onChange={handleChange}
        />

        <input
          type="number"
          name="lantai"
          placeholder="Lantai"
          className="border p-2 w-full"
          value={form.lantai}
          onChange={handleChange}
        />

        <input
          type="number"
          name="kapasitas"
          placeholder="Kapasitas"
          className="border p-2 w-full"
          value={form.kapasitas}
          onChange={handleChange}
        />

        <select
          name="kategori"
          className="border p-2 w-full"
          value={form.kategori}
          onChange={handleChange}
        >
          <option value="LAB">LAB</option>
          <option value="RUANGAN_KELAS">
            RUANGAN_KELAS
          </option>
        </select>

        <div className="flex gap-2">

          <button
            type="submit"
            disabled={loading}
            className="bg-indigo-600 text-white px-4 py-2 rounded"
          >
            {loading ? "Menyimpan..." : "Simpan"}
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