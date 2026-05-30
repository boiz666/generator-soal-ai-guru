const express = require('express');
const router = express.Router();

// POST /api/soal/export/word
router.post('/word', async (req, res) => {
  try {
    const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
            AlignmentType, HeadingLevel, BorderStyle, WidthType, ShadingType,
            VerticalAlign, LevelFormat } = require('docx');

    const { hasil, meta } = req.body;
    const { petunjuk, soal, kisiKisi } = hasil;
    const { judulSoal, mataPelajaran, kelas, semester, kurikulum } = meta;

    const border = { style: BorderStyle.SINGLE, size: 1, color: 'CCCCCC' };
    const borders = { top: border, bottom: border, left: border, right: border };

    const tipeLabel = {
      pilihan_ganda: 'Pilihan Ganda',
      pg_kompleks: 'PG Kompleks',
      benar_salah: 'Benar/Salah',
      sebab_akibat: 'Sebab Akibat',
      menjodohkan: 'Menjodohkan',
      isian: 'Isian',
    };

    const children = [];

    // ── JUDUL ──
    children.push(
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 80 },
        children: [new TextRun({ text: judulSoal || 'Soal Ujian', bold: true, size: 32, font: 'Arial' })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 40 },
        children: [new TextRun({ text: `Mata Pelajaran: ${mataPelajaran || '-'}  |  Kelas: ${kelas || '-'}  |  Semester: ${semester || '-'}`, size: 22, font: 'Arial' })],
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 240 },
        children: [new TextRun({ text: `Kurikulum: ${kurikulum || '-'}`, size: 22, font: 'Arial' })],
      }),
    );

    // ── PETUNJUK ──
    if (petunjuk) {
      children.push(
        new Paragraph({
          spacing: { before: 120, after: 80 },
          children: [new TextRun({ text: 'Petunjuk Pengerjaan:', bold: true, size: 24, font: 'Arial' })],
        }),
        new Paragraph({
          spacing: { after: 240 },
          children: [new TextRun({ text: petunjuk, size: 22, font: 'Arial', italics: true })],
        }),
      );
    }

    // ── SOAL ──
    children.push(
      new Paragraph({
        spacing: { before: 120, after: 160 },
        children: [new TextRun({ text: 'Soal', bold: true, size: 26, font: 'Arial' })],
        border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: 'F59E0B', space: 4 } },
      }),
    );

    soal?.forEach((s) => {
      // Nomor & pertanyaan
      children.push(
        new Paragraph({
          spacing: { before: 200, after: 100 },
          children: [
            new TextRun({ text: `${s.no}. `, bold: true, size: 24, font: 'Arial' }),
            new TextRun({ text: `[${tipeLabel[s.tipe] || s.tipe}]  `, color: '6366F1', size: 20, font: 'Arial' }),
            new TextRun({ text: s.pertanyaan, size: 24, font: 'Arial' }),
          ],
        }),
      );

      // Opsi jawaban
      if (s.opsi) {
        Object.entries(s.opsi).forEach(([key, val]) => {
          const isJawaban = s.jawaban?.toLowerCase().includes(key);
          children.push(
            new Paragraph({
              spacing: { before: 40, after: 40 },
              indent: { left: 560 },
              children: [
                new TextRun({ text: `${key.toUpperCase()}. `, bold: isJawaban, size: 22, font: 'Arial', color: isJawaban ? '16A34A' : '374151' }),
                new TextRun({ text: val, size: 22, font: 'Arial', bold: isJawaban, color: isJawaban ? '16A34A' : '374151' }),
              ],
            }),
          );
        });
      }

      // Jawaban & Pembahasan
      children.push(
        new Paragraph({
          spacing: { before: 100, after: 40 },
          indent: { left: 560 },
          children: [
            new TextRun({ text: 'Jawaban: ', bold: true, size: 20, font: 'Arial', color: '16A34A' }),
            new TextRun({ text: s.jawaban || '-', size: 20, font: 'Arial', color: '16A34A' }),
          ],
        }),
      );
      if (s.pembahasan) {
        children.push(
          new Paragraph({
            spacing: { after: 40 },
            indent: { left: 560 },
            children: [
              new TextRun({ text: 'Pembahasan: ', bold: true, size: 20, font: 'Arial', color: '6B7280' }),
              new TextRun({ text: s.pembahasan, size: 20, font: 'Arial', color: '6B7280', italics: true }),
            ],
          }),
        );
      }
    });

    // ── KISI-KISI ──
    if (kisiKisi && kisiKisi.length > 0) {
      children.push(
        new Paragraph({
          spacing: { before: 480, after: 160 },
          children: [new TextRun({ text: 'Kisi-Kisi Soal', bold: true, size: 26, font: 'Arial' })],
          border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: 'F59E0B', space: 4 } },
        }),
      );

      const headerCell = (text) => new TableCell({
        borders,
        width: { size: 1200, type: WidthType.DXA },
        shading: { fill: 'FEF3C7', type: ShadingType.CLEAR },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text, bold: true, size: 18, font: 'Arial' })] })],
      });

      const dataCell = (text, width = 1200) => new TableCell({
        borders,
        width: { size: width, type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        children: [new Paragraph({ children: [new TextRun({ text: String(text || '-'), size: 18, font: 'Arial' })] })],
      });

      const tableRows = [
        new TableRow({
          children: [
            headerCell('No'), headerCell('Kompetensi Dasar'), headerCell('Materi Pokok'),
            headerCell('Indikator Soal'), headerCell('Level'), headerCell('Bentuk'), headerCell('No Soal'),
          ],
        }),
        ...kisiKisi.map(k => new TableRow({
          children: [
            dataCell(k.no, 600), dataCell(k.kompetensiDasar, 1800), dataCell(k.materiPokok, 1500),
            dataCell(k.indikatorSoal, 1800), dataCell(k.levelKognitif, 900), dataCell(k.bentukSoal, 1100), dataCell(k.nomorSoal, 660),
          ],
        })),
      ];

      children.push(
        new Table({
          width: { size: 8360, type: WidthType.DXA },
          columnWidths: [600, 1800, 1500, 1800, 900, 1100, 660],
          rows: tableRows,
        }),
      );
    }

    const doc = new Document({
      styles: {
        default: { document: { run: { font: 'Arial', size: 24 } } },
      },
      sections: [{
        properties: {
          page: {
            size: { width: 11906, height: 16838 },
            margin: { top: 1440, right: 1440, bottom: 1440, left: 1800 },
          },
        },
        children,
      }],
    });

    const buffer = await Packer.toBuffer(doc);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    res.setHeader('Content-Disposition', `attachment; filename="soal.docx"`);
    res.send(buffer);

  } catch (err) {
    console.error('Export Word error:', err);
    res.status(500).json({ message: 'Gagal export Word: ' + err.message });
  }
});

module.exports = router;
