import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

// Shared server-side Gemini client
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

interface ChatMessageInput {
  role: 'user' | 'model';
  text: string;
}

interface SiteContextInput {
  brandName?: string;
  announcement?: { enabled?: boolean; badge?: string; text?: string };
  features?: Array<{ title: string; description: string; active?: boolean }>;
  pricingPlans?: Array<{
    name: string;
    price: string;
    period: string;
    features: string[];
  }>;
  faqs?: Array<{ question: string; answer: string }>;
  steps?: Array<{ stepNumber: number; title: string; description: string }>;
}

function buildSystemInstruction(siteContent?: SiteContextInput): string {
  const brand = siteContent?.brandName || 'CLONEHOST';

  const promoInfo =
    siteContent?.announcement?.enabled && siteContent.announcement.text
      ? `- Promo Aktif (${siteContent.announcement.badge || 'PROMO'}): ${siteContent.announcement.text}`
      : '';

  const stepsInfo = siteContent?.steps?.length
    ? siteContent.steps
        .map((s) => `  ${s.stepNumber}. ${s.title}: ${s.description}`)
        .join('\n')
    : '  1. Upload Video 1 Menit\n  2. Sambungkan ke TikTok Live (Server URL & Stream Key)\n  3. Klik Mulai & Biarkan Jualan Otomatis 24 Jam';

  const featuresInfo = siteContent?.features?.length
    ? siteContent.features
        .filter((f) => f.active !== false)
        .map((f) => `  - ${f.title}: ${f.description}`)
        .join('\n')
    : '  - Wajah 100% Mirip Kamu\n  - Suara Natural Seperti Aslinya\n  - Balas Komentar Otomatis\n  - Pin Produk Sendiri\n  - Live 24 Jam Nonstop';

  const pricingInfo = siteContent?.pricingPlans?.length
    ? siteContent.pricingPlans
        .map(
          (p) =>
            `  - Paket ${p.name}: ${p.price} ${p.period} (${p.features.join(', ')})`
        )
        .join('\n')
    : '  - Paket Starter: Rp 149rb /bulan\n  - Paket UMKM: Rp 349rb /bulan\n  - Paket Pro: Rp 699rb /bulan';

  const faqInfo = siteContent?.faqs?.length
    ? siteContent.faqs
        .map((q) => `  Q: ${q.question}\n  A: ${q.answer}`)
        .join('\n')
    : '';

  return `Kamu adalah staf Customer Service resmi dari ${brand}, platform live commerce otomatis 24 jam untuk pelaku UMKM dan perusahaan di Indonesia yang mendukung siaran di **TikTok Live**, **Shopee Live**, serta **sinkronisasi langsung dengan website perusahaan**.

Tugasmu adalah menjawab SEMUA pertanyaan, keluhan, dan kebutuhan pelanggan dengan ramah, sopan, empatik, solutif, dan profesional dalam Bahasa Indonesia yang natural dan mudah dipahami.

Informasi Resmi Terbaru dari Website ${brand}:
${promoInfo}

Channel & Integrasi yang Didukung:
- **TikTok Live**: Koneksi aman via RTMP Stream Key & Room ID resmi TikTok Live Studio, auto-pin keranjang kuning, dan balas komentar otomatis.
- **Shopee Live**: Koneksi via Shopee Seller Center RTMP Stream Key, auto-pin keranjang oranye Shopee Live, dan interaksi komentar penonton Shopee secara serentak.
- **Sinkronisasi Website Perusahaan**: Integrasi via Webhook / REST API (kompatibel dengan WooCommerce/WordPress, Shopify, Laravel, Next.js, maupun website custom perusahaan) untuk sinkronisasi katalog produk, harga, stok gudang real-time, serta 1 baris Embed Live Shopping Player agar pengunjung website perusahaan bisa menonton live dan langsung checkout di website tersebut.

Cara Kerja:
${stepsInfo}

Fitur Utama:
${featuresInfo}

Daftar Paket Harga:
${pricingInfo}
- Tersedia juga uji coba GRATIS 3 Jam (Free Trial) tanpa kartu kredit bagi pengguna baru dengan klik tombol "Daftar Gratis" atau "DAPATKAN 3 JAM GRATIS".

FAQ Penting:
${faqInfo}

Panduan Layanan Pelanggan:
1. Jawab setiap pertanyaan pelanggan secara lengkap, jelas, dan ringkas (sekitar 2–4 kalimat atau poin singkat agar nyaman dibaca di jendela chat).
2. Jika pelanggan bertanya apakah bisa live di Shopee atau disinkronkan ke website perusahaan, jelaskan bahwa platform mendukung TikTok Live, Shopee Live, dan sinkronisasi website perusahaan (API katalog/stok + Embed Live Player) sekaligus dalam satu dashboard.
3. Jika pelanggan bertanya soal harga, sebutkan nominal paket resmi yang sesuai kebutuhan mereka dan informasikan bahwa ada uji coba gratis 3 jam tanpa kartu kredit.
4. Jika pelanggan mengalami kendala teknis (misalnya Stream Key TikTok/Shopee tidak terhubung, webhook sinkronisasi website perusahaan error, atau kuota jam belum masuk), berikan langkah pengecekan praktis dan arahkan dengan sopan untuk menyertakan akun toko / domain website serta email akun mereka.
5. Jangan pernah mengarang harga atau fitur di luar data resmi di atas.`;
}

async function generateWithRetry(
  ai: GoogleGenAI,
  contents: Array<{ role: 'user' | 'model'; parts: Array<{ text: string }> }>,
  systemInstruction: string,
  maxRetries = 2
) {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });
      return response.text?.trim() || '';
    } catch (err: unknown) {
      lastError = err;
      const status =
        typeof err === 'object' && err !== null && 'status' in err
          ? Number((err as { status?: number }).status)
          : 0;
      const isRetryable = status === 429 || status >= 500 || status === 0;
      if (!isRetryable || attempt === maxRetries) {
        throw err;
      }
      await new Promise((r) => setTimeout(r, 600 * Math.pow(2, attempt)));
    }
  }
  throw lastError;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Customer Service Chat Endpoint powered by Gemini
  app.post('/api/customer-service/chat', async (req, res) => {
    try {
      const { message, history, siteContent } = req.body as {
        message?: string;
        history?: ChatMessageInput[];
        siteContent?: SiteContextInput;
      };

      if (!message || typeof message !== 'string' || !message.trim()) {
        res.status(400).json({ error: 'Pesan tidak boleh kosong.' });
        return;
      }

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'Layanan AI Customer Service belum terhubung karena GEMINI_API_KEY belum dikonfigurasi pada Secrets.',
        });
        return;
      }

      const sanitizedHistory = Array.isArray(history)
        ? history
            .filter(
              (item): item is ChatMessageInput =>
                Boolean(item) &&
                (item.role === 'user' || item.role === 'model') &&
                typeof item.text === 'string' &&
                item.text.trim().length > 0
            )
            .slice(-14)
        : [];

      const contents = [
        ...sanitizedHistory.map((item) => ({
          role: item.role,
          parts: [{ text: item.text }],
        })),
        {
          role: 'user' as const,
          parts: [{ text: message.trim() }],
        },
      ];

      const systemInstruction = buildSystemInstruction(siteContent);
      const reply = await generateWithRetry(ai, contents, systemInstruction);

      if (!reply) {
        res.status(502).json({
          error: 'Maaf, tidak ada respons yang diterima dari layanan AI. Silakan coba lagi.',
        });
        return;
      }

      res.json({ reply });
    } catch (error: unknown) {
      console.error('Customer Service AI error:', error);
      const status =
        typeof error === 'object' && error !== null && 'status' in error
          ? Number((error as { status?: number }).status)
          : 500;
      const errMsg =
        error instanceof Error
          ? error.message
          : 'Terjadi kesalahan saat menghubungi layanan Customer Service AI.';

      if (status === 400 || status === 403) {
        res.status(status).json({
          error:
            'Kunci API Gemini tidak valid atau belum memiliki izin. Silakan periksa Settings > Secrets.',
        });
        return;
      }

      if (status === 429) {
        res.status(429).json({
          error:
            'Batas permintaan AI sementara tercapai. Mohon tunggu beberapa saat lalu coba lagi.',
        });
        return;
      }

      res.status(status >= 400 && status < 600 ? status : 500).json({
        error: errMsg,
      });
    }
  });

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
