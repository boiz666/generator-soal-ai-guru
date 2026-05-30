import { PrismaClient } from '@prisma/client';
import { generateSoalAI } from '../services/aiService.js';

const prisma = new PrismaClient();

export const generate = async (req, res) => {
  try {
    const userId = req.userId;
    const {
      judulSoal, mataPelajaran, kelas, semester, kurikulum, materi,
      tingkatKesulitan, levelKognitif, formatSoal, jumlahOpsi
    } = req.body;

    if (!judulSoal || !mataPelajaran || !kelas) {
      return res.status(400).json({ message: 'Judul, mata pelajaran, dan kelas wajib diisi' });
    }

    const aiResult = await generateSoalAI({
      mataPelajaran,
      kelas,
      kurikulum: kurikulum || 'Kurikulum Merdeka',
      semester,
      materi,
      tingkatKesulitan,
      levelKognitif: levelKognitif || ['C1','C2','C3'],
      formatSoal,
      jumlahOpsi: jumlahOpsi || 4
    });

    const soal = await prisma.soal.create({
      data: {
        userId,
        judulSoal,
        mataPelajaran,
        kelas,
        semester,
        kurikulum: kurikulum || 'Kurikulum Merdeka',
        materi,
        tingkatKesulitan,
        levelKognitif: JSON.stringify(levelKognitif),
        formatSoal: JSON.parse(JSON.stringify(formatSoal)),
        hasilSoal: aiResult.soal,
        kisiKisi: aiResult.kisiKisi,
        kunciJawaban: aiResult.soal.map(s => ({ no: s.no, jawaban: s.jawaban, pembahasan: s.pembahasan }))
      }
    });

    res.status(201).json({
      id: soal.id,
      petunjuk: aiResult.petunjuk,
      soal: aiResult.soal,
      kisiKisi: aiResult.kisiKisi,
      kunciJawaban: soal.kunciJawaban
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const riwayat = async (req, res) => {
  try {
    const userId = req.userId;
    const soals = await prisma.soal.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      select: {
        id: true, judulSoal: true, mataPelajaran: true, kelas: true,
        createdAt: true, formatSoal: true
      }
    });
    res.json(soals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDetail = async (req, res) => {
  try {
    const soal = await prisma.soal.findFirst({
      where: { id: req.params.id, userId: req.userId }
    });
    if (!soal) return res.status(404).json({ message: 'Soal tidak ditemukan' });
    res.json(soal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const hapus = async (req, res) => {
  try {
    const soal = await prisma.soal.findFirst({
      where: { id: req.params.id, userId: req.userId }
    });
    if (!soal) return res.status(404).json({ message: 'Soal tidak ditemukan' });
    await prisma.soal.delete({ where: { id: req.params.id } });
    res.json({ message: 'Soal berhasil dihapus' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
