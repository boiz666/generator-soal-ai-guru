import { useState } from 'react'
import api from '@/lib/axios'
import toast from 'react-hot-toast'

export default function ExportButtons({ soalId }) {
  const [loadingPdf, setLoadingPdf] = useState(false)
  const [loadingWord, setLoadingWord] = useState(false)

  const downloadFile = (blob, filename) => {
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    a.remove()
    window.URL.revokeObjectURL(url)
  }

  const handleExportPDF = async () => {
    setLoadingPdf(true)
    try {
      const res = await api.post(`/export/pdf/${soalId}`, {}, {
        responseType: 'blob'
      })
      downloadFile(res.data, `soal-${soalId}.pdf`)
      toast.success('PDF berhasil di-download!')
    } catch (err) {
      toast.error('Gagal export PDF')
    } finally {
      setLoadingPdf(false)
    }
  }

  const handleExportWord = async () => {
    setLoadingWord(true)
    try {
      const res = await api.post(`/export/word/${soalId}`, {}, {
        responseType: 'blob'
      })
      downloadFile(res.data, `soal-${soalId}.docx`)
      toast.success('Word berhasil di-download!')
    } catch (err) {
      toast.error('Gagal export Word')
    } finally {
      setLoadingWord(false)
    }
  }

  return (
    <div className="flex gap-4 justify-center mt-6">
      <button
        onClick={handleExportPDF}
        disabled={loadingPdf}
        className="bg-red-500 text-white px-6 py-2 rounded-lg hover:bg-red-600 transition disabled:opacity-50 flex items-center gap-2"
      >
        {loadingPdf ? '⏳' : '📄'} Export PDF
      </button>
      <button
        onClick={handleExportWord}
        disabled={loadingWord}
        className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition disabled:opacity-50 flex items-center gap-2"
      >
        {loadingWord ? '⏳' : '📝'} Export Word
      </button>
      <button
        onClick={() => window.print()}
        className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition flex items-center gap-2"
      >
        🖨️ Print
      </button>
    </div>
  )
}
