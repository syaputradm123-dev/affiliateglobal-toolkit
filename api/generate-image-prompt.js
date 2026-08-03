export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { desc, style, ratio, useModel, modelDesc, useTypography, image } = req.body;
  const apiKey = process.env.GEMINI_API_KEY;

  const prompt = `Buatkan SATU paragraf prompt fotografi produk dalam Bahasa Inggris untuk AI image generator (Midjourney style), berdasarkan:
Deskripsi produk: ${desc}
Gaya foto: ${style}
Rasio: ${ratio}
${useModel === 'Dengan Model' ? `Sertakan model dengan deskripsi: ${modelDesc || 'a natural fitting model'}` : 'Tanpa model/orang.'}
${useTypography === 'Dengan Teks & Logo' ? 'Sertakan instruksi tipografi singkat dan logo elegan yang relevan dengan produk.' : ''}

Balas HANYA dengan 1 paragraf prompt bahasa Inggris siap pakai, tanpa penjelasan tambahan, akhiri dengan "--ar ${ratio} --v 6.0"`;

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
    res.status(200).json({ result: text.trim() });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}
