import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function MatakuliahEdit() {
const navigate = useNavigate();
const { id } = useParams();

const [form, setForm] = useState({
kode: "IF101",
nama: "Pemrograman Web",
sks: "3",
semester: "4",
jurusan: "Informatika",
dosen: "Pak Budi",
});

const handleChange = (e: any) => {
setForm({
...form,
[e.target.name]: e.target.value,
});
};

const handleSubmit = (e: any) => {
e.preventDefault();

alert("Data Matakuliah berhasil diupdate!");

navigate("/matakuliah");

};

return ( <div className="bg-white p-6 rounded shadow"> <h2 className="text-xl font-bold mb-4">
Edit Matakuliah ID: {id} </h2>

  <form onSubmit={handleSubmit} className="space-y-4">
    <input type="text" name="kode" value={form.kode} onChange={handleChange} className="border p-2 w-full" />
    <input type="text" name="nama" value={form.nama} onChange={handleChange} className="border p-2 w-full" />
    <input type="number" name="sks" value={form.sks} onChange={handleChange} className="border p-2 w-full" />
    <input type="number" name="semester" value={form.semester} onChange={handleChange} className="border p-2 w-full" />
    <input type="text" name="jurusan" value={form.jurusan} onChange={handleChange} className="border p-2 w-full" />
    <input type="text" name="dosen" value={form.dosen} onChange={handleChange} className="border p-2 w-full" />

    <div className="flex gap-2">
      <button type="submit" className="bg-yellow-500 text-white px-4 py-2 rounded">
        Update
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
