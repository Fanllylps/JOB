import { NextResponse } from 'next/server';
import { buildPrompt } from '@/lib/geminiPrompts';

const errorMessage = {
  400: 'Permintaan AI tidak valid. Coba periksa data lowongan/profil.',
  401: 'API key Gemini tidak valid.',
  403: 'Akses ke Gemini ditolak. Periksa API key.',
  429: 'Terlalu banyak permintaan. Coba lagi beberapa saat.',
  503: 'Layanan AI sedang sibuk. Coba beberapa menit lagi.'
};

export async function POST(req) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ success: false, message: 'GEMINI_API_KEY belum diatur di server.' }, { status: 500 });
    }

    const body = await req.json();
    const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash-lite';
    const prompt = buildPrompt(body.type, body.job, body.profile);

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 1200 }
      })
    });

    if (!response.ok) {
      const details = await response.text();
      return NextResponse.json({ success: false, message: errorMessage[response.status] || 'Gagal menghubungi Gemini API.', details }, { status: response.status });
    }

    const data = await response.json();
    const result = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!result?.trim()) {
      return NextResponse.json({ success: false, message: 'Respon AI kosong. Coba ulangi lagi.' }, { status: 502 });
    }

    return NextResponse.json({ success: true, result });
  } catch (error) {
    return NextResponse.json({ success: false, message: 'Terjadi gangguan jaringan saat memproses AI.', details: String(error?.message || error) }, { status: 500 });
  }
}
