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
    const isComment = body.type === 'comment';
    const header = isComment
      ? '💬 <b>Komentar Buku Tamu Baru</b>'
      : '📩 <b>Pesan Masuk Baru</b>';

    const sender = escapeHtml(String(body.senderName || 'Anonim').trim().slice(0, 80));
    const rawEmail = body.senderEmail ? String(body.senderEmail).trim().slice(0, 120) : '';
    const emailLine = rawEmail ? `\n📧 <b>Email:</b> <code>${escapeHtml(rawEmail)}</code>` : '';
    const message = escapeHtml(String(body.message || '').trim().slice(0, 1000));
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
