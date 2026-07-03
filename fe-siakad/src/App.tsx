import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layout/MainLayout";

import Dashboard from "./pages/Dashboard";

import Mahasiswa from "./pages/Mahasiswa";
import MahasiswaList from "./pages/Mahasiswa/MahasiswaList";
import MahasiswaForm from "./pages/Mahasiswa/MahasiswaForm";
import MahasiswaEdit from "./pages/Mahasiswa/MahasiswaEdit";

import Matakuliah from "./pages/Matakuliah";
import MatakuliahList from "./pages/Matakuliah/MatakuliahList";
import MatakuliahForm from "./pages/Matakuliah/MatakuliahForm";
import MatakuliahEdit from "./pages/Matakuliah/MatakuliahEdit";

import Jadwal from "./pages/Jadwal";

import Ruangan from "./pages/Ruangan";
import RuanganList from "./pages/Ruangan/RuanganList";
import RuanganForm from "./pages/Ruangan/RuanganForm";
import RuanganEdit from "./pages/Ruangan/RuanganEdit";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<MainLayout />}>

          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route path="/dashboard" element={<Dashboard />} />

          <Route path="/mahasiswa" element={<Mahasiswa />}>
            <Route index element={<MahasiswaList />} />
            <Route path="new" element={<MahasiswaForm />} />
            <Route path="edit/:id" element={<MahasiswaEdit />} />
          </Route>

          <Route path="/matakuliah" element={<Matakuliah />}>
            <Route index element={<MatakuliahList />} />
            <Route path="new" element={<MatakuliahForm />} />
            <Route path="edit/:id" element={<MatakuliahEdit />} />
          </Route>

          <Route path="/ruangan" element={<Ruangan />}>
            <Route index element={<RuanganList />} />
            <Route path="new" element={<RuanganForm />} />
            <Route path="edit/:id" element={<RuanganEdit />} />
          </Route>

          <Route path="/jadwal" element={<Jadwal />} />

        </Route>
      </Routes>
    </Router>
  );
}