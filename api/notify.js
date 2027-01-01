const RATE_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;
const ipHits = new Map();

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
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

function getClientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (ipHits.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= MAX_REQUESTS_PER_WINDOW) {
    ipHits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipHits.set(ip, timestamps);

  if (ipHits.size > 500) {
    for (const [key, list] of ipHits.entries()) {
      if (list.every((ts) => now - ts >= RATE_WINDOW_MS)) {
        ipHits.delete(key);
      }
    }
  }
  return false;
}

function isAllowedOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try {
    const { hostname } = new URL(origin);
    return (
      hostname === 'rafavirnanda.my.id' ||
      hostname === 'www.rafavirnanda.my.id' ||
      hostname.endsWith('.vercel.app') ||
      hostname === 'localhost' ||
      hostname === '127.0.0.1'
    );
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  if (!isAllowedOrigin(req)) {
    return res.status(403).json({ error: 'Forbidden origin' });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return res.status(429).json({ error: 'Too many requests, please try again later.' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return res.status(200).json({ ok: true, skipped: 'Telegram env vars not configured' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const rawMessage = String(body.message || '').trim();
    if (!rawMessage) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const isComment = body.type === 'comment';
    const header = isComment
      ? '💬 <b>Komentar Buku Tamu Baru</b>'
      : '📩 <b>Pesan Masuk Baru</b>';

    const sender = escapeHtml(String(body.senderName || 'Anonim').trim().slice(0, 80));
    const rawEmail = body.senderEmail ? String(body.senderEmail).trim().slice(0, 120) : '';
    const emailLine = rawEmail ? `\n📧 <b>Email:</b> <code>${escapeHtml(rawEmail)}</code>` : '';
    const message = escapeHtml(rawMessage.slice(0, 1000));
    const timestamp = getJakartaTimestamp();

    const text = [
      header,
      '<i>rafavirnanda.my.id</i>',
      '',
      `👤 <b>Dari:</b> ${sender}${emailLine}`,
      `🕒 <b>Waktu:</b> ${timestamp} WIB`,
      '',
      `<blockquote>${message}</blockquote>`,
    ].join('\n');

    const replyMarkup = {
      inline_keyboard: [
        [
          {
            text: isComment ? '💬 Lihat Buku Tamu' : '📥 Buka Admin Inbox',
            url: isComment
              ? 'https://rafavirnanda.my.id/#contact'
              : 'https://rafavirnanda.my.id/admin',
          },
        ],
      ],
    };

    const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'HTML',
        disable_web_page_preview: true,
        reply_markup: replyMarkup,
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
