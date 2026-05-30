import { PrismaClient } from '@prisma/client';
import PDFDocument from 'pdfkit';
import { Document, Packer, Paragraph, Table, TableRow, TableCell, WidthType, AlignmentType, BorderStyle } from 'docx';

const prisma = new PrismaClient();

export const exportPDF = async (req, res) => {
  try {
    const soal = await prisma.soal.findFirst({
      where: { id: req.params.id, userId: req.userId }
    });
    if (!soal) return res.status(404).json({ message: 'Soal tidak ditemukan' });

    const doc = new PDFDocument({ margin: 50 });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=soal-${soal.id}.pdf`);
    doc.pipe(res);

    // Header
    doc.fontSize(14).text('SOAL UJIAN', { align: 'center' });
    doc.fontSize(12).text(`Mata Pelajaran: ${soal.mataPelajaran}`, { align: 'center' });
    doc.text(`Kelas: ${soal.kelas}   Semester: ${soal.semester}   Kurikulum: ${soal.kurikulum}`, { align: 'center' });
    doc.moveDown();

    // Petunjuk
    if (soal.hasilSoal.petunjuk) {
      doc.fontSize(11).text('PETUNJUK PENGERJAAN:', { underline: true });
      doc.fontSize(10).text(soal.hasilSoal.petunjuk);
      doc.moveDown();
    }

    // Soal
    const soalList = soal.hasilSoal;
    soalList.forEach((s, idx
