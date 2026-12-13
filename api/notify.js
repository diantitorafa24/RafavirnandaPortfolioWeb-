export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return res.status(200).json({ ok: true, skipped: 'Telegram env vars not configured' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const type = body.type === 'comment' ? 'Komentar Baru' : 'Pesan Contact Baru';
    const sender = String(body.senderName || 'Anonim').slice(0, 80);
    const email = body.senderEmail ? `\nEmail: ${String(body.senderEmail).slice(0, 120)}` : '';
    const message = String(body.message || '').slice(0, 1000);

    const text = `[Rafavirnanda Portfolio]\n${type}\nDari: ${sender}${email}\n\n${message}`;

    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text }),
    });

    if (!tgRes.ok) {
      return res.status(502).json({ ok: false });
    }
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(500).json({ ok: false });
  }
}
