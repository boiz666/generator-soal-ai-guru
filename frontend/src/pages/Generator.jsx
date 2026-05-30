import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  judulSoal: z.string().min(1, 'Judul wajib diisi'),
  mataPelajaran: z.string().min(1, 'Mata pelajaran wajib diisi'),
  kelas: z.string().min(1, 'Kelas wajib diisi'),
  semester: z.string().min(1, 'Semester wajib diisi'),
  kurikulum: z.string().min(1, 'Kurikulum wajib diisi'),
  materi: z.string().optional(),
  tingkatKesulitan: z.string().optional(),
  levelKognitif: z.array(z.string()).optional(),
  formatSoal: z.object({
    pilihan_ganda: z.number().min(0).optional().default(0),
    pg_kompleks: z.number().min(0).optional().default(0),
    benar_salah: z.number().min(0).optional().default(0),
    sebab_akibat: z.number().min(0).optional().default(0),
    menjodohkan: z.number().min(0).optional().default(0),
    isian: z.number().min(0).optional().default(0),
  }).optional().default({}),
  jumlahOpsi: z.string().optional().default('4'),
});

const LEVEL_KOGNITIF = ['C1 Mengingat', 'C2 Memahami', 'C3 Menerapkan', 'C4 Menganalisis', 'C5 Mengevaluasi', 'C6 Mencipta'];

const FORMAT_SOAL_LABELS = {
  pilihan_ganda: 'Pilihan Ganda',
  pg_kompleks: 'PG Kompleks',
  benar_salah: 'Benar/Salah',
  sebab_akibat: 'Sebab Akibat',
  menjodohkan: 'Menjodohkan',
  isian: 'Isian',
};

export default function Generator({ onGenerate, isLoading }) {
  const [levelKognitif, setLevelKognitif] = useState([]);
  const [formatSoal, setFormatSoal] = useState({
    pilihan_ganda: 0,
    pg_kompleks: 0,
    benar_salah: 0,
    sebab_akibat: 0,
    menjodohkan: 0,
    isian: 0,
  });

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      judulSoal: '',
      mataPelajaran: '',
      kelas: '',
      semester: 'Ganjil',
      kurikulum: 'Kurikulum Merdeka',
      materi: '',
      tingkatKesulitan: 'Sedang',
      jumlahOpsi: '4',
    }
  });

  const toggleKognitif = (level) => {
    setLevelKognitif(prev =>
      prev.includes(level)
        ? prev.filter(l => l !== level)
        : [...prev, level]
    );
  };

  const updateFormat = (key, value) => {
    const num = Math.max(0, parseInt(value) || 0);
    setFormatSoal(prev => ({ ...prev, [key]: num }));
  };

  const onSubmit = (data) => {
    onGenerate({ ...data, levelKognitif, formatSoal });
  };

  const inputClass = "w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition";
  const labelClass = "block text-xs font-semibold text-gray-600 uppercase tracking-wide mb-1";
  const errorClass = "text-red-500 text-xs mt-1";

  return (
    <aside className="w-full h-full bg-white border-r border-gray-100 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-6 py-5 border-b border-gray-100 bg-gradient-to-r from-amber-50 to-orange-50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-400 flex items-center justify-center shadow-sm">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.347.347a3.75 3.75 0 01-5.303 0l-.347-.347z" />
            </svg>
          </div>
          <div>
            <h1 className="text-base font-bold text-gray-900">Generator Soal AI</h1>
            <p className="text-xs text-gray-500">Buat soal otomatis dengan AI</p>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="flex-1 overflow-y-auto px-6 py-5">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

          {/* Judul Soal */}
          <div>
            <label className={labelClass}>Judul Soal</label>
            <input {...register('judulSoal')} placeholder="Masukkan judul soal" className={inputClass} />
            {errors.judulSoal && <p className={errorClass}>{errors.judulSoal.message}</p>}
          </div>

          {/* Mata Pelajaran */}
          <div>
            <label className={labelClass}>Mata Pelajaran</label>
            <input {...register('mataPelajaran')} placeholder="Contoh: Matematika" className={inputClass} />
            {errors.mataPelajaran && <p className={errorClass}>{errors.mataPelajaran.message}</p>}
          </div>

          {/* Kelas & Semester */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelClass}>Kelas</label>
              <select {...register('kelas')} className={inputClass}>
                <option value="">Pilih kelas</option>
                {['VII','VIII','IX','X','XI','XII'].map(k => (
                  <option key={k} value={k}>{k}</option>
                ))}
              </select>
              {errors.kelas && <p className={errorClass}>{errors.kelas.message}</p>}
            </div>
            <div>
              <label className={labelClass}>Semester</label>
              <select {...register('semester')} className={inputClass}>
                <option value="Ganjil">Ganjil</option>
                <option value="Genap">Genap</option>
              </select>
            </div>
          </div>

          {/* Kurikulum */}
          <div>
            <label className={labelClass}>Kurikulum</label>
            <select {...register('kurikulum')} className={inputClass}>
              <option value="Kurikulum Merdeka">Kurikulum Merdeka</option>
              <option value="K13">Kurikulum 2013 (K13)</option>
              <option value="K13 Revisi">K13 Revisi</option>
            </select>
          </div>

          {/* Materi */}
          <div>
            <label className={labelClass}>Materi <span className="normal-case text-gray-400 font-normal">(opsional)</span></label>
            <input {...register('materi')} placeholder="Contoh: Persamaan Linear" className={inputClass} />
          </div>

          {/* Tingkat Kesulitan */}
          <div>
            <label className={labelClass}>Tingkat Kesulitan</label>
            <div className="flex gap-2">
              {['Mudah', 'Sedang', 'Sulit'].map(level => (
                <label key={level} className="flex-1">
                  <input type="radio" {...register('tingkatKesulitan')} value={level} className="sr-only peer" />
                  <span className="block text-center text-xs py-2 rounded-lg border border-gray-200 cursor-pointer peer-checked:bg-amber-400 peer-checked:border-amber-400 peer-checked:text-white peer-checked:font-semibold transition hover:border-amber-300">
                    {level}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Level Kognitif */}
          <div>
            <label className={labelClass}>Level Kognitif <span className="normal-case text-gray-400 font-normal">(opsional)</span></label>
            <div className="flex flex-wrap gap-2">
              {LEVEL_KOGNITIF.map(level => (
                <button
                  key={level}
                  type="button"
                  onClick={() => toggleKognitif(level)}
                  className={`text-xs px-3 py-1.5 rounded-full border transition font-medium ${
                    levelKognitif.includes(level)
                      ? 'bg-amber-400 border-amber-400 text-white'
                      : 'border-gray-200 text-gray-600 hover:border-amber-300'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          {/* Format Soal */}
          <div>
            <label className={labelClass}>Format & Jumlah Soal</label>
            <div className="space-y-2">
              {Object.entries(FORMAT_SOAL_LABELS).map(([key, label]) => (
                <div key={key} className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
                  <span className="text-sm text-gray-700">{label}</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => updateFormat(key, formatSoal[key] - 1)}
                      className="w-6 h-6 rounded-md bg-white border border-gray-200 text-gray-600 flex items-center justify-center hover:border-amber-400 hover:text-amber-500 transition text-sm font-bold"
                    >−</button>
                    <span className="w-8 text-center text-sm font-semibold text-gray-800">{formatSoal[key]}</span>
                    <button
                      type="button"
                      onClick={() => updateFormat(key, formatSoal[key] + 1)}
                      className="w-6 h-6 rounded-md bg-white border border-gray-200 text-gray-600 flex items-center justify-center hover:border-amber-400 hover:text-amber-500 transition text-sm font-bold"
                    >+</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Jumlah Opsi */}
          <div>
            <label className={labelClass}>Jumlah Opsi Pilihan Ganda</label>
            <select {...register('jumlahOpsi')} className={inputClass}>
              <option value="3">3 opsi (A, B, C)</option>
              <option value="4">4 opsi (A, B, C, D)</option>
              <option value="5">5 opsi (A, B, C, D, E)</option>
            </select>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-500 disabled:bg-gray-200 disabled:text-gray-400 text-white font-semibold text-sm transition shadow-sm hover:shadow-md disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
                Memproses...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Generate Soal
              </>
            )}
          </button>

        </form>
      </div>
    </aside>
  );
}