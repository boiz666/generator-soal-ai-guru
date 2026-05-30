import { useState } from 'react';
import api from '@/lib/axios';
import Generator from './Generator';

function HasilSoal({ hasil, onExportWord, isExporting }) {
  const { petunjuk, soal, kisiKisi } = hasil;

  const tipeLabel = {
    pilihan_ganda: 'Pilihan Ganda',
    pg_kompleks: 'PG Kompleks',
    benar_salah: 'Benar/Salah',
    sebab_akibat: 'Sebab Akibat',
    menjodohkan: 'Menjodohkan',
    isian: 'Isian',
  };

  const tipeBadgeColor = {
    pilihan_ganda: 'bg-blue-100 text-blue-700',
    pg_kompleks: 'bg-purple-100 text-purple-700',
    benar_salah: 'bg-green-100 text-green-700',
    sebab_akibat: 'bg-orange-100 text-orange-700',
    menjodohkan: 'bg-pink-100 text-pink-700',
    isian: 'bg-gray-100 text-gray-700',
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Hasil Soal</h2>
          <p className="text-sm text-gray-500 mt-0.5">{soal?.length || 0} soal berhasil digenerate</p>
        </div>
        <button
          onClick={onExportWord}
          disabled={isExporting}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white text-sm font-semibold rounded-xl transition shadow-sm"
        >
          {isExporting ? (
            <>
              <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
              Mengexport...
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Export Word
            </>
          )}
        </button>
      </div>

      {/* Petunjuk */}
      {petunjuk && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <p className="text-xs font-semibold text-amber-700 uppercase tracking-wide mb-1">Petunjuk Pengerjaan</p>
          <p className="text-sm text-amber-800">{petunjuk}</p>
        </div>
      )}

      {/* Daftar Soal */}
      <div className="space-y-4">
        {soal?.map((s) => (
          <div key={s.no} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-50">
              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-lg bg-amber-400 text-white text-sm font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                  {s.no}
                </span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${tipeBadgeColor[s.tipe] || 'bg-gray-100 text-gray-700'}`}>
                      {tipeLabel[s.tipe] || s.tipe}
                    </span>
                    {s.levelKognitif && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600 font-medium">
                        {s.levelKognitif}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-800 leading-relaxed font-medium">{s.pertanyaan}</p>
                </div>
              </div>
            </div>

            {s.opsi && (
              <div className="px-5 py-3 bg-gray-50 grid grid-cols-1 gap-1.5">
                {Object.entries(s.opsi).map(([key, val]) => (
                  <div
                    key={key}
                    className={`flex items-start gap-2.5 px-3 py-2 rounded-lg text-sm ${
                      s.jawaban?.toLowerCase().includes(key)
                        ? 'bg-green-50 border border-green-200'
                        : 'bg-white border border-gray-100'
                    }`}
                  >
                    <span className={`font-bold uppercase w-4 flex-shrink-0 ${
                      s.jawaban?.toLowerCase().includes(key) ? 'text-green-600' : 'text-gray-400'
                    }`}>{key}.</span>
                    <span className={s.jawaban?.toLowerCase().includes(key) ? 'text-green-800' : 'text-gray-700'}>{val}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="px-5 py-3 space-y-2">
              <div className="flex items-start gap-2">
                <span className="text-xs font-semibold text-gray-500 w-24 flex-shrink-0 pt-0.5">Jawaban:</span>
                <span className="text-sm font-semibold text-green-700">{s.jawaban}</span>
              </div>
              {s.pembahasan && (
                <div className="flex items-start gap-2">
                  <span className="text-xs font-semibold text-gray-500 w-24 flex-shrink-0 pt-0.5">Pembahasan:</span>
                  <span className="text-sm text-gray-600 leading-relaxed">{s.pembahasan}</span>
                </div>
              )}
              {s.indikator && (
                <div className="flex items-start gap-2">
                  <span className="text-xs font-semibold text-gray-500 w-24 flex-shrink-0 pt-0.5">Indikator:</span>
                  <span className="text-sm text-gray-500">{s.indikator}</span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Kisi-Kisi */}
      {kisiKisi && kisiKisi.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="font-bold text-gray-900">Kisi-Kisi Soal</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  {['No', 'Kompetensi Dasar', 'Materi Pokok', 'Indikator', 'Level', 'Bentuk', 'No Soal'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {kisiKisi.map((k, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-gray-500">{k.no}</td>
                    <td className="px-4 py-3 text-gray-700">{k.kompetensiDasar}</td>
                    <td className="px-4 py-3 text-gray-700">{k.materiPokok}</td>
                    <td className="px-4 py-3 text-gray-700">{k.indikatorSoal}</td>
                    <td className="px-4 py-3"><span className="bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full text-xs font-medium">{k.levelKognitif}</span></td>
                    <td className="px-4 py-3 text-gray-700">{k.bentukSoal}</td>
                    <td className="px-4 py-3 font-semibold text-amber-600">{k.nomorSoal}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default function GeneratorPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [hasil, setHasil] = useState(null);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState(null);

  const handleGenerate = async (data) => {
    setIsLoading(true);
    setError(null);
    setHasil(null);
    setFormData(data);
    try {
      const res = await api.post('/soal/generate', data);
      setHasil(res.data.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal generate soal. Coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExportWord = async () => {
    if (!hasil || !formData) return;
    setIsExporting(true);
    try {
      const res = await api.post('/soal/export/word', {
        hasil,
        meta: formData,
      }, { responseType: 'blob' });

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `soal-${formData.mataPelajaran || 'generated'}-kelas${formData.kelas || ''}.docx`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert('Gagal export Word. Coba lagi.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <div className="w-80 flex-shrink-0 h-full overflow-y-auto shadow-sm">
        <Generator onGenerate={handleGenerate} isLoading={isLoading} />
      </div>

      <div className="flex-1 h-full overflow-y-auto p-8">
        {!hasil && !error && !isLoading && (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-amber-100 flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h2 className="text-lg font-semibold text-gray-700 mb-2">Soal belum digenerate</h2>
            <p className="text-sm text-gray-400 max-w-sm">Isi form di sebelah kiri dan klik "Generate Soal" untuk membuat soal secara otomatis dengan AI.</p>
          </div>
        )}

        {isLoading && (
          <div className="h-full flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-2xl bg-amber-100 flex items-center justify-center mb-4">
              <svg className="animate-spin w-8 h-8 text-amber-400" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
              </svg>
            </div>
            <h2 className="text-lg font-semibold text-gray-700 mb-2">Sedang membuat soal...</h2>
            <p className="text-sm text-gray-400">AI sedang memproses permintaan kamu. Harap tunggu.</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 max-w-lg mx-auto mt-8">
            <div className="flex items-center gap-3 mb-2">
              <svg className="w-5 h-5 text-red-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="font-semibold text-red-700">Terjadi Kesalahan</h3>
            </div>
            <p className="text-sm text-red-600">{error}</p>
          </div>
        )}

        {hasil && (
          <HasilSoal
            hasil={hasil}
            onExportWord={handleExportWord}
            isExporting={isExporting}
          />
        )}
      </div>
    </div>
  );
}
