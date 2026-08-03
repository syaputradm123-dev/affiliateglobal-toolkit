export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { desc, vidStyle, voStyle, voLang, duration, image } = req.body;
  const apiKey = process.env.GEMINI_API_KEY;

  const prompt = `Buatkan script video produk berdasarkan:
Deskripsi produk: ${desc}
Gaya visual: ${vidStyle}
Gaya voice over: ${voStyle}
Durasi: ${duration}
${voStyle !== 'No Voice Over' ? `Bahasa dialog voice over: ${voLang}` : 'Tanpa voice over, hanya musik.'}

Balas dengan format ini, instruksi teknis kamera/lighting dalam Bahasa Inggris:
[VISUAL INSTRUCTIONS]
Style: ...
Duration: ...
Action: ...

[AUDIO / VOICE OVER]
Voice Actor: ...
Dialog: "..." (dalam bahasa yang diminta, dalam tanda kutip)
Music: ...`;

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
