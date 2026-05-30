import { Link } from 'react-router-dom'
import { useRiwayat, useHapusSoal } from '../hooks/useSoal'
import toast from 'react-hot-toast'
import { useState } from 'react'

export default function Riwayat() {
  const { data: riwayat, isLoading, error } = useRiwayat()
  const hapusMutation = useHapusSoal()
  const [confirmId, setConfirmId] = useState(null)

  const handleHapus = async (id) => {
    if (confirmId !== id) {
      setConfirmId(id)
      setTimeout(() => setConfirmId(null), 3000)
      return
    }
    try {
      await hapusMutation.mutateAsync(id)
      toast.success('Soal berhasil dihapus')
      setConfirmId(null)
    } catch (err) {
      toast.error('Gagal menghapus soal')
    }
  }

  const formatDate = (dateStr) => {
    const d = new Date(dateStr)
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })
  }

  const getFormatSummary = (formatObj) => {
    if (!formatObj) return '-'
    const entries = Object.entries(formatObj).filter(([_, v]) => v > 0)
    return entries.map(([key, val]) => `${key.replace(/_/g, ' ')}: ${val}`).join(', ')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-red-500">Gagal memuat riwayat: {error.message}</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">📚 Riwayat Soal</h1>
          <Link to="/" className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition">
            + Buat Soal Baru
          </Link>
        </div>

        {(!riwayat || riwayat.length === 0) ? (
          <div className="bg-white rounded-2xl shadow p-10 text-center">
            <p className="text-gray-400 text-lg">Belum ada soal yang digenerate.</p>
            <Link to="/" className="text-primary mt-2 inline-block hover:underline">Buat soal sekarang</Link>
          </div>
        ) : (
          <div className="space-y-4">
            {riwayat.map((item) => (
              <div key={item.id} className="bg-white rounded-xl shadow p-5 flex justify-between items-start hover:shadow-md transition">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{item.judulSoal}</h3>
                  <p className="text-sm text-gray-500">{item.mataPelajaran} - {item.kelas}</p>
                  <p className="text-xs text-gray-400 mt-1">{formatDate(item.createdAt)}</p>
                  <p className="text-xs text-gray-400 mt-1">{getFormatSummary(item.formatSoal)}</p>
                </div>
                <div className="flex gap-2 ml-4">
                  <Link
                    to={`/?soalId=${item.id}`}
                    className="bg-primary text-white px-3 py-1.5 rounded-lg text-sm hover:bg-primary-dark transition"
                  >
                    Lihat
                  </Link>
                  <button
                    onClick={() => handleHapus(item.id)}
                    className={`px-3 py-1.5 rounded-lg text-sm transition ${
                      confirmId === item.id
                        ? 'bg-red-600 text-white'
                        : 'bg-red-100 text-red-600 hover:bg-red-200'
                    }`}
                  >
                    {confirmId === item.id ? 'Konfirmasi Hapus?' : 'Hapus'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
