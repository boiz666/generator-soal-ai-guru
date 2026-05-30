export default function KisiKisi({ data }) {
  const kisiList = data || []
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 max-w-4xl mx-auto">
      <h3 className="text-lg font-bold mb-4">📋 KISI-KISI SOAL</h3>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2 text-xs">No</th>
              <th className="border p-2 text-xs">Kompetensi Dasar</th>
              <th className="border p-2 text-xs">Materi Pokok</th>
              <th className="border p-2 text-xs">Indikator Soal</th>
              <th className="border p-2 text-xs">Level Kognitif</th>
              <th className="border p-2 text-xs">Bentuk Soal</th>
              <th className="border p-2 text-xs">Nomor Soal</th>
            </tr>
          </thead>
          <tbody>
            {kisiList.map((k, idx) => (
              <tr key={idx} className="hover:bg-gray-50">
                <td className="border p-2 text-sm text-center">{k.no}</td>
                <td className="border p-2 text-sm">{k.kompetensiDasar || k.kompetensi_dasar || '-'}</td>
                <td className="border p-2 text-sm">{k.materiPokok || k.materi_pokok || '-'}</td>
                <td className="border p-2 text-sm">{k.indikatorSoal || k.indikator_soal || '-'}</td>
                <td className="border p-2 text-sm text-center">{k.levelKognitif || k.level_kognitif || '-'}</td>
                <td className="border p-2 text-sm text-center">{k.bentukSoal || k.bentuk_soal || '-'}</td>
                <td className="border p-2 text-sm text-center">{k.nomorSoal || k.nomor_soal || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
