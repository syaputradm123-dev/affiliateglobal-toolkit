export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { title, desc, lang, image } = req.body;
  const apiKey = process.env.GEMINI_API_KEY;

  const langInstruction = lang === 'Bahasa Indonesia'
    ? 'Tulis dalam Bahasa Indonesia yang santai, elegan, dan mengalir seperti rekomendasi tulus dari teman, bukan bahasa iklan yang memaksa.'
    : 'Write in natural, casual English like a genuine recommendation from a friend, not a hard-sell ad.';

  const prompt = `Kamu adalah copywriter profesional. Berdasarkan informasi produk berikut (anggap ini bahan mentah, BUKAN teks final):
Nama produk: ${title}
Info produk: ${desc}

Tulis ulang menjadi konten promosi yang elegan dan menarik. ${langInstruction}
WAJIB tetap akurat sesuai info produk di atas, jangan mengarang produk lain.

Balas PERSIS dengan format ini, tanpa markdown, tanpa tambahan lain:
Judul >> [headline menarik dengan angle/hook]
Deskripsi >> [paragraf hook 2-3 kalimat]
Keunggulan >> 
- [poin 1]
- [poin 2]
- [poin 3]
Penutup >> [1-2 kalimat CTA halus]`;

  try {
    const parts = [{ text: prompt }];
    if (image) {
      parts.push({ inline_data: { mime_type: image.mimeType, data: image.data } });
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts }] })
      }
    );
    const data = await response.json();
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Gagal generate, coba lagi.';
    res.status(200).json({ result: text });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
