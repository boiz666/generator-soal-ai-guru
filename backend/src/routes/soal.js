const express = require('express');
const router = express.Router();

// Dynamic import untuk ES Module aiService
async function getAiService() {
  const { generateSoalAI } = await import('../services/aiService.js');
  return { generateSoalAI };
}

// POST /api/soal/generate
router.post('/generate', async (req, res) => {
  try {
    const {
      judulSoal,
      mataPelajaran,
      kelas,
      semester,
      kurikulum,
      materi,
      tingkatKesulitan,
      levelKognitif,
      formatSoal,
      jumlahOpsi,
    } = req.body;

    // Validasi input wajib
    if (!mataPelajaran || !kelas || !semester || !kurikulum) {
      return res.status(400).json({ message: 'Data tidak lengkap. Isi semua field wajib.' });
    }

    // Pastikan formatSoal ada
    const format = formatSoal || {
      pilihan_ganda: 5,
      pg_kompleks: 0,
      benar_salah: 0,
      sebab_akibat: 0,
      menjodohkan: 0,
      isian: 0,
    };

    const { generateSoalAI } = await getAiService();

    const hasil = await generateSoalAI({
      judulSoal,
      mataPelajaran,
      kelas,
      semester,
      kurikulum,
      materi: materi || mataPelajaran,
      tingkatKesulitan: tingkatKesulitan || 'Sedang',
      levelKognitif: levelKognitif || ['C1 Mengingat', 'C2 Memahami'],
      formatSoal: format,
      jumlahOpsi: jumlahOpsi || '4',
    });

    res.json({ success: true, data: hasil });
  } catch (err) {
    console.error('Error generate soal:', err.message);
    res.status(500).json({ message: err.message || 'Gagal generate soal' });
  }
});

// GET /api/soal/riwayat
router.get('/riwayat', async (req, res) => {
  res.json({ success: true, data: [] });
});

const exportWordRouter = require('./exportWord');
router.use('/export', exportWordRouter);

module.exports = router;
