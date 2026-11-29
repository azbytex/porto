interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
}

interface VercelRequest {
  method?: string;
  body?: ContactPayload | string;
}

interface VercelResponse {
  status: (code: number) => VercelResponse;
  json: (data: Record<string, unknown>) => void;
  setHeader: (name: string, value: string) => void;
}

/**
 * Vercel Serverless Function untuk menangani formulir kontak portofolio.
 * Dapat dihubungkan ke Resend, Formspree, atau webhook Discord/Telegram melalui environment variables.
 */
export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Content-Type', 'application/json');

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Metode tidak diizinkan.' });
  }

  let payload: ContactPayload = {};
  try {
    payload = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body ?? {});
  } catch {
    return res.status(400).json({ ok: false, error: 'Format payload tidak valid.' });
  }

  const name = (payload.name ?? '').trim();
  const email = (payload.email ?? '').trim();
  const message = (payload.message ?? '').trim();

  if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
    return res.status(400).json({
      ok: false,
      error: 'Mohon isi nama, email valid, dan pesan minimal 10 karakter.',
    });
  }

  // Opsional: teruskan ke Webhook (mis. Discord/Slack) atau Resend jika env tersedia di Vercel
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: `**Pesan Portofolio Baru**\n**Nama:** ${name}\n**Email:** ${email}\n**Pesan:**\n${message}`,
        }),
      });
    } catch (err) {
      console.error('Gagal meneruskan webhook:', err);
    }
  }

  return res.status(200).json({
    ok: true,
    message: 'Pesan berhasil diterima. Terima kasih sudah menghubungi!',
  });
}

