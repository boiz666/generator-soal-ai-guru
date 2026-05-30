# Generator Soal AI untuk Guru

Aplikasi web untuk membantu guru membuat soal ujian secara otomatis menggunakan AI (Claude / GPT-4). Mendukung berbagai format soal, kisi-kisi otomatis, kunci jawaban, dan export PDF/Word.

## Tech Stack

- **Frontend:** React + Vite + Tailwind CSS + shadcn/ui
- **Backend:** Node.js + Express + Prisma ORM
- **Database:** PostgreSQL
- **AI:** Anthropic Claude API atau OpenAI GPT-4
- **Auth:** JWT

## Fitur

- Login/Register Guru
- Generate Soal dengan AI (banyak format)
- Preview Soal seperti lembar ujian
- Kisi-kisi otomatis
- Kunci Jawaban + Pembahasan
- Export ke PDF dan Word
- Riwayat Soal (Lihat, Hapus, Regenerate)
- Dark mode (opsional)

## Instalasi

### Prasyarat

- Node.js v18+
- PostgreSQL
- API Key (Anthropic atau OpenAI)

### 1. Clone repository

```bash
git clone <repo-url>
cd generator-soal-ai-guru
