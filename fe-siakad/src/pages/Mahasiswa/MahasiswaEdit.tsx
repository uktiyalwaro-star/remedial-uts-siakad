import { useState, useEffect } from "react";
import api from "../../services/api";
import { useNavigate, useParams } from "react-router-dom";

export default function MahasiswaEdit() {
const navigate = useNavigate();
const { id } = useParams();

const [form, setForm] = useState({
nim: "",
nama: "",
jurusan: "",
semester: "",
email: "",
hp: "",
});

useEffect(() => {
getDetail();
}, []);

const getDetail = async () => {
try {
const res = await api.get("/mahasiswa");


  const data = res.data.find(
    (m: any) => m.id === Number(id)
  );

  if (data) {
    setForm({
      nim: data.nim || "",
      nama: data.nama || "",
      jurusan: data.jurusan || "",
      semester: data.semester || "",
      email: data.email || "",
      hp: data.hp || "",
    });
  }
} catch (error) {
  console.log(error);
}

};

const handleChange = (e: any) => {
setForm({
...form,
[e.target.name]: e.target.value,
});
};

const handleUpdate = async (e: any) => {
e.preventDefault();

try {
  await api.put(
    `/mahasiswa/${id}`,
    form
  );

  alert("Data mahasiswa berhasil diupdate!");

  navigate("/mahasiswa");
} catch (error) {
  console.log(error);
}

};

return ( <div className="bg-white p-6 rounded-xl shadow-md"> <h2 className="text-xl font-semibold mb-6">
Edit Mahasiswa </h2>

  <form
    onSubmit={handleUpdate}
    className="space-y-4"
  >
    <input
      type="text"
      name="nim"
      value={form.nim}
      onChange={handleChange}
      placeholder="NIM"
      className="w-full border p-3 rounded"
    />

    <input
      type="text"
      name="nama"
      value={form.nama}
      onChange={handleChange}
      placeholder="Nama"
      className="w-full border p-3 rounded"
    />

    <input
      type="text"
      name="jurusan"
      value={form.jurusan}
      onChange={handleChange}
      placeholder="Jurusan"
      className="w-full border p-3 rounded"
    />

    <input
      type="number"
      name="semester"
      value={form.semester}
      onChange={handleChange}
      placeholder="Semester"
      className="w-full border p-3 rounded"
    />

    <input
      type="email"
      name="email"
      value={form.email}
      onChange={handleChange}
      placeholder="Email"
      className="w-full border p-3 rounded"
    />

    <input
      type="text"
      name="hp"
      value={form.hp}
      onChange={handleChange}
      placeholder="No HP"
      className="w-full border p-3 rounded"
    />

    <div className="flex gap-2">
      <button
        type="submit"
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Update
      </button>

      <button
        type="button"
        onClick={() => navigate("/mahasiswa")}
        className="bg-gray-500 text-white px-4 py-2 rounded"
      >
        Batal
      </button>
    </div>
  </form>
</div>

);
}
