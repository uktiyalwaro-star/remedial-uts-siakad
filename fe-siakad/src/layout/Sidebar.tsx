import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Calendar,
  ClipboardList,
  Users,
  BookOpen,
  Settings,
  LogOut,
  Monitor,
  Building2
} from "lucide-react";

import logo from "../assets/Logowidyatama.png";

export default function Sidebar() {
  const location = useLocation();

  const menu = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Mahasiswa", icon: Users, path: "/mahasiswa" },

    // MENU MATAKULIAH
    { name: "Matakuliah", icon: BookOpen, path: "/matakuliah" },
    { name: "Ruangan", icon: Building2, path: "/ruangan" },

    { name: "Jadwal", icon: Calendar, path: "/jadwal" },
    { name: "Kehadiran", icon: ClipboardList, path: "/kehadiran" },
    { name: "Nilai", icon: Users, path: "/nilai" },
    { name: "Daftar Kelas Online", icon: BookOpen, path: "/kelas" },
  ];

  const other = [
    { name: "Persiapan Kuliah", icon: Monitor, path: "/persiapan" },
    { name: "Monitoring TA", icon: Monitor, path: "/ta" },
    { name: "Pengaturan Akun", icon: Settings, path: "/setting" },
  ];

  return (
    <div className="w-64 bg-[#2F2C79] text-white h-screen p-5 flex flex-col justify-between rounded-r-3xl">

      <div>

        {/* LOGO */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-9 h-9 bg-white rounded-full flex items-center justify-center overflow-hidden">
            <img src={logo} className="w-6 h-6 object-contain" />
          </div>

          <h1 className="text-base font-semibold tracking-wide">
            SYTAMA
          </h1>
        </div>

        {/* MENU */}
        <p className="text-xs text-gray-300 mb-2">
          Perkuliahan
        </p>

        <ul className="space-y-2">
          {menu.map((item) => {
            const Icon = item.icon;
            const active = location.pathname === item.path;

            return (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-2 text-sm rounded-lg ${
                    active
                      ? "bg-orange-500 text-white shadow"
                      : "text-gray-200 hover:bg-[#3A3790]"
                  }`}
                >
                  <Icon size={18} />
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* LAINNYA */}
        <p className="text-xs text-gray-300 mt-6 mb-2">
          Lainnya
        </p>

        <ul className="space-y-2">
          {other.map((item) => {
            const Icon = item.icon;

            return (
              <li key={item.name}>
                <Link
                  to={item.path}
                  className="flex items-center gap-3 px-4 py-2 text-sm rounded-lg text-gray-200 hover:bg-[#3A3790]"
                >
                  <Icon size={18} />
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>

      </div>

      {/* LOGOUT */}
      <button className="flex items-center gap-2 text-sm text-gray-300 hover:text-white">
        <LogOut size={18} />
        Logout
      </button>

    </div>
  );
}