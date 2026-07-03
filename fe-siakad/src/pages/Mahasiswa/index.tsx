import { Outlet, useNavigate } from "react-router-dom";

export default function Ruangan() {
  const navigate = useNavigate();

  return (
    <div className="space-y-6">

      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            Manajemen Ruangan
          </h1>

          <p className="text-gray-500 mt-1">
            Kelola data ruangan kampus
          </p>
        </div>

        <button
          onClick={() => navigate("/ruangan/new")}
          className="bg-indigo-600 hover:bg-indigo-700 transition text-white px-5 py-3 rounded-xl shadow"
        >
          + Tambah Ruangan
        </button>

      </div>

      <Outlet />

    </div>
  );
}