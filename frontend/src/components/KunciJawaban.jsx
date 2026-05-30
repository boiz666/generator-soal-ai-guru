export default function KunciJawaban({ data }) {
  const kunciList = data || []
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold">🔑 KUNCI JAWABAN</h3>
        <span className="text-xs text-gray-500">Scroll untuk lihat pembahasan</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-2 text-xs">No</th>
              <th className="border p-2 text-xs">Kunci Jawaban</th>
              <th className="border p-2 text-xs">Pembahasan</th>
            </tr>
          </thead>
          <tbody>
            {kunciList.length === 0 ? (
              <tr>
                <td colSpan={3} className="text-center text-gray-400 py-4">Belum ada kunci jawaban.</td>
              </tr>
            ) : (
              kunciList.map((k, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  <td className="border p-2 text-sm text-center font-semibold">{k.no}</td>
                  <td className="border p-2 text-sm font-medium text-green-700">{k.jawaban}</td>
                  <td className="border p-2 text-sm text-gray-600">{k.pembahasan || '-'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
