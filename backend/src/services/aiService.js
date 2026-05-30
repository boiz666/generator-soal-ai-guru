import dotenv from 'dotenv';
dotenv.config();

const AI_PROVIDER = process.env.AI_PROVIDER || 'gemini';
const ANTHROPIC_API_KEY = process.env.ANTHROPIC_API_KEY;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

async function callClaude(prompt) {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 8192,
      messages: [{ role: 'user', content: prompt }]
    })
  });
  const data = await response.json();
  if (data.error) throw new Error(data.error.message);
  return data.content[0].text;
}

async function callOpenAI(prompt) {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: 'gpt-4',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 8192,
      temperature: 0.7
    })
  });
  const data = await response.json();
  if (data.error) throw new Error(data.error.message);
  return data.choices[0].message.content;
}

async function callGemini(prompt, retries = 3) {
  for (let i = 0; i < retries; i++) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 65536 }
      })
    });
    const data = await response.json();
    if (data.error?.code === 503 || data.error?.status === 'UNAVAILABLE') {
      await new Promise(r => setTimeout(r, 2000 * (i + 1)));
      continue;
    }
    if (data.error) throw new Error(data.error.message);
    return data.candidates[0].content.parts[0].text;
  }
  throw new Error('Gemini server sedang sibuk. Coba lagi beberapa saat.');
}

export async function generateSoalAI(params) {
  const {
    mataPelajaran, kelas, kurikulum, semester, materi,
    tingkatKesulitan, levelKognitif, formatSoal, jumlahOpsi
  } = params;

  const formatDesc = Object.entries(formatSoal)
    .filter(([_, val]) => val > 0)
    .map(([key, val]) => `${val} soal ${key.replace(/_/g, ' ')}`)
    .join(', ');

  const prompt = `Kamu adalah pembuat soal ujian profesional untuk guru sekolah Indonesia.
Buatkan soal ujian dengan spesifikasi berikut:
- Mata Pelajaran: ${mataPelajaran}
- Kelas: ${kelas}
- Kurikulum: ${kurikulum}
- Semester: ${semester}
- Materi/Topik: ${materi}
- Tingkat Kesulitan: ${tingkatKesulitan}
- Level Kognitif Bloom: ${levelKognitif.join(', ')}
Format soal yang diminta:
${formatDesc}${jumlahOpsi ? `\n- Setiap soal pilihan ganda memiliki ${jumlahOpsi} opsi jawaban` : ''}

Kembalikan response dalam format JSON dengan struktur:
{
  "petunjuk": "string petunjuk pengerjaan",
  "soal": [
    {
      "no": number,
      "tipe": "pilihan_ganda | pg_kompleks | benar_salah | menjodohkan | isian | sebab_akibat",
      "pertanyaan": "string",
      "opsi": { "a": "string", "b": "string", "c": "string", "d": "string" } | null,
      "jawaban": "string",
      "pembahasan": "string",
      "levelKognitif": "C1 ... C6",
      "indikator": "string",
      "kompetensiDasar": "string"
    }
  ],
  "kisiKisi": [
    {
      "no": number,
      "kompetensiDasar": "string",
      "materiPokok": "string",
      "indikatorSoal": "string",
      "levelKognitif": "string",
      "bentukSoal": "string",
      "nomorSoal": number
    }
  ]
}
Pastikan semua soal dalam Bahasa Indonesia yang baik dan benar. Jangan tambahkan teks lain di luar JSON.`;

  let raw;
  if (AI_PROVIDER === 'claude') {
    raw = await callClaude(prompt);
  } else if (AI_PROVIDER === 'openai') {
    raw = await callOpenAI(prompt);
  } else {
    raw = await callGemini(prompt);
  }

  // Parse JSON - bersihkan markdown code block jika ada
  const cleaned = raw.replace(/```json|```/g, '').trim();
  const jsonMatch = cleaned.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error('Response dari AI tidak mengandung JSON yang valid');
  const result = JSON.parse(jsonMatch[0]);
  return result;
}
