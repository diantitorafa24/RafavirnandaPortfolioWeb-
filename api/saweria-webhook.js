function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatRupiah(amount) {
  const num = Number(amount || 0);
  if (!Number.isFinite(num) || num <= 0) return 'Rp 0';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(num);
}

function getJakartaTimestamp() {
  return new Intl.DateTimeFormat('id-ID', {
    timeZone: 'Asia/Jakarta',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());
}

/**
 * Vercel serverless endpoint to receive Saweria donation webhooks
 * and forward formatted notifications to the owner's Telegram bot.
 */
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const expectedToken = process.env.SAWERIA_WEBHOOK_TOKEN;
  if (expectedToken) {
    const provided = req.query?.token || req.headers['x-saweria-token'];
    if (provided !== expectedToken) {
      return res.status(401).json({ error: 'Unauthorized webhook token' });
    }
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return res.status(200).json({ ok: true, skipped: 'Telegram env vars not configured' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const donatorName = escapeHtml(
      String(body.donator_name || body.donatorName || 'Seseorang').trim().slice(0, 80)
    );
    const amountRaw = body.amount_raw ?? body.amount ?? 0;
    const amountFormatted = formatRupiah(amountRaw);
    const rawMessage = String(body.message || '').trim().slice(0, 1000);
    const messageBlock = rawMessage
      ? `\n\n<blockquote>${escapeHtml(rawMessage)}</blockquote>`
      : '';
    const timestamp = getJakartaTimestamp();

    const text = [
      '🎉 <b>Dukungan Saweria Baru!</b>',
      '<i>rafavirnanda.my.id</i>',
      '',
      `💰 <b>Nominal:</b> <code>${escapeHtml(amountFormatted)}</code>`,
      `👤 <b>Dari:</b> ${donatorName}`,
      `🕒 <b>Waktu:</b> ${timestamp} WIB${messageBlock}`,
    ].join('\n');

    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
        reply_markup: {
          inline_keyboard: [
            [{ text: '☕ Buka Halaman Saweria', url: 'https://saweria.co/Rafavirnanda' }],
          ],
        },
      }),
    });

    if (!tgRes.ok) {
      return res.status(502).json({ ok: false });
    }
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(500).json({ ok: false });
  }
}
