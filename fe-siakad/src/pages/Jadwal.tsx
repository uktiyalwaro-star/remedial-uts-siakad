export default function Jadwal() {
  const data = [
    {
      hari: "Senin",
      matkul: "Pemrograman Web",
      jam: "08:00 - 10:00",
      ruang: "Lab Komputer 1",
      dosen: "Pak Andi",
      warna: "bg-purple-100",
    },
    {
      hari: "Selasa",
      matkul: "Basis Data",
      jam: "10:00 - 12:00",
      ruang: "Ruang A2",
      dosen: "Bu Siti",
      warna: "bg-yellow-100",
    },
    {
      hari: "Rabu",
      matkul: "Struktur Data",
      jam: "13:00 - 15:00",
      ruang: "Lab Komputer 2",
      dosen: "Pak Budi",
      warna: "bg-blue-100",
    },
    {
      hari: "Kamis",
      matkul: "UI/UX",
      jam: "09:00 - 11:00",
      ruang: "Ruang B1",
      dosen: "Bu Rina",
      warna: "bg-green-100",
    },
  ];

  return (
    <div className="p-6">

      <h2 className="text-2xl font-semibold mb-6">
        Jadwal Perkuliahan
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

        {data.map((item, index) => (
          <div
            key={index}
            className={`${item.warna} rounded-2xl p-5 shadow-sm`}
          >

            <p className="text-sm text-gray-500 mb-2">
              {item.hari}
            </p>

            <h3 className="font-semibold text-lg mb-4">
              {item.matkul}
            </h3>

            <div className="space-y-2 text-sm text-gray-700">
              <p>🕒 {item.jam}</p>
              <p>🏫 {item.ruang}</p>
              <p>👨‍🏫 {item.dosen}</p>
            </div>

            <button
              className="mt-5 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
            >
              Absen
            </button>

          </div>
        ))}

      </div>
    </div>
  );
}