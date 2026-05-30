export default function PreviewSoal({ data }) {
  const soalList = data.soal || []

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
      {/* Header Lembar Soal */}
      <div className="text-center border-b-2 border-gray-300 pb-4 mb-6">
        <h1 className="text-xl font-bold">SOAL UJIAN</h1>
        <p className="text-base">Mata Pelajaran: {data.mataPelajaran || '-'}</p>
        <p className="text-base">Kelas: {data.kelas || '-'} &nbsp;|&nbsp; Semester: {data.semester || '-'}</p>
        <p className="text-base">Kurikulum: {data.kurikulum || '-'}</p>
      </div>

      {/* Petunjuk */}
      {data.petunjuk && (
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <p className="font-semibold mb-1">PETUNJUK PENGERJAAN:</p>
          <p className="text-sm leading-relaxed">{data.petunjuk}</p>
        </div>
      )}

      {/* Daftar Soal */}
      {soalList.length === 0 ? (
        <p className="text-center text-gray-400">Belum ada soal.</p>
      ) : (
        soalList.map((s, idx) => (
          <div key={idx} className="mb-6 p-4 border border-gray-200 rounded-lg hover:border-primary transition">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <p className="font-semibold text-sm text-gray-500 mb-1">
                  {s.tipe === 'pilihan_ganda' ? 'PILIHAN GANDA' :
                   s.tipe === 'pg_kompleks' ? 'PG KOMPLEKS' :
                   s.tipe === 'benar_salah' ? 'BENAR/SALAH' :
                   s.tipe === 'menjodohkan' ? 'MENJODOHKAN' :
                   s.tipe === 'sebab_akibat' ? 'SEBAB AKIBAT' :
                   s.tipe === 'isian' ? 'ISIAN' : 'SOAL'}
                </p>
                <p className="text-base leading-relaxed">
                  <span className="font-bold">{s.no}.</span> {s.pertanyaan}
                </p>
                {s.opsi && typeof s.opsi === 'object' && (
                  <div className="mt-2 space-y-1">
                    {Object.entries(s.opsi).filter(([_, v]) => v !== '' && v !== null).map(([key, val]) => (
                      <p key={key} className="text-sm ml-4">{key.toUpperCase()}. {val}</p>
                    ))}
                  </div>
                )}
                {/* Khusus menjodohkan */}
                {s.tipe === 'menjodohkan' && (
                  <div className="mt-2 grid grid-cols-2 gap-4">
                    <div>
                      <p className="font-semibold text-xs mb-1">Kolom Kiri</p>
                      {s.kolomKiri?.map((item, i) => (
                        <p key={i} className="text-sm">{String.fromCharCode(97+i)}. {item}</p>
                      ))}
                    </div>
                    <div>
                      <p className="font-semibold text-xs mb-1">Kolom Kanan</p>
                      {s.kolomKanan?.map((item, i) => (
                        <p key={i} className="text-sm">{i+1}. {item}</p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              {/* Bookmark / Flag Ikon (opsional) */}
              <button className="text-gray-400 hover:text-primary transition ml-2" title="Tandai soal">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  )
}
