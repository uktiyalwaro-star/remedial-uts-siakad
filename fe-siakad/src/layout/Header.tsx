export default function Header() {
  return (
    <div className="bg-white px-6 py-3 shadow flex justify-between items-center">

      {/* MENU ATAS */}
      <div className="flex gap-6 text-sm">
        <span className="text-orange-500 border-b-2 border-orange-500 pb-1">
          Perkuliahan
        </span>
        <span className="text-gray-500">Perwalian</span>
      </div>

      {/* PROFILE */}
      <div className="w-9 h-9 rounded-full bg-gray-300 flex items-center justify-center text-sm font-semibold">
        UH
      </div>

    </div>
  );
}