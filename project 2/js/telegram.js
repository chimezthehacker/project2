// ============================================================
// TELEGRAM — Sends notifications to admin
// ============================================================

(function initTelegram() {
  window.sendTelegram = async function (message) {
    if (
      !CONFIG.TELEGRAM_BOT_TOKEN ||
      CONFIG.TELEGRAM_BOT_TOKEN === 'YOUR_BOT_TOKEN_HERE'
    ) {
      console.log('[Telegram Mock]', message);
      return false;
    }

    try {
      const resp = await fetch(
        `https://api.telegram.org/bot${CONFIG.TELEGRAM_BOT_TOKEN}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: CONFIG.TELEGRAM_CHAT_ID,
            text: message,
            parse_mode: 'HTML',
          }),
        }
      );
      const data = await resp.json();
      if (!data.ok) console.warn('Telegram API warning:', data);
      return data.ok;
    } catch (e) {
      console.warn('Telegram unavailable:', e.message);
      return false;
    }
  };
})();