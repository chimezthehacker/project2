// ============================================================
// DEPOSITS — Deposit overlay with Telegram notification
// ============================================================

(function initDeposits() {
  document.addEventListener('DOMContentLoaded', () => {
    // Radio card selection
    document.querySelectorAll('.radio-card').forEach((card) => {
      card.addEventListener('click', function () {
        document.querySelectorAll('.radio-card').forEach((c) => c.classList.remove('selected'));
        this.classList.add('selected');
        this.querySelector('input[type="radio"]').checked = true;
        const contactInput = document.getElementById('depositContact');
        if (contactInput) {
          contactInput.placeholder =
            this.dataset.method === 'email'
              ? 'you@example.com'
              : '+2348012345678';
        }
      });
    });

    // Submit deposit
    document.getElementById('depositSubmit')?.addEventListener('click', async function () {
      const method =
        document.querySelector('.radio-card.selected')?.dataset.method || 'email';
      const amount = document.getElementById('depositAmount').value.trim();
      const contact = document.getElementById('depositContact').value.trim();

      if (!amount || amount < 100) {
        window.showToast('Enter a valid amount (min ₦100).', 'error');
        return;
      }
      if (!contact) {
        window.showToast(`Enter your ${method === 'email' ? 'email' : 'WhatsApp number'}.`, 'error');
        return;
      }

      this.disabled = true;
      this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';

      const p = window.__profile || {};

      await window.sendTelegram(`
💰 <b>NEW DEPOSIT REQUEST</b> 💰
👤 <b>Name:</b> ${p.full_name || 'Unknown'}
📧 <b>Email:</b> ${p.email || 'N/A'}
📬 <b>Method:</b> ${method.toUpperCase()}
📞 <b>Contact:</b> ${contact}
💵 <b>Amount:</b> ${window.formatNaira(parseInt(amount))}
⏰ <b>Time:</b> ${new Date().toLocaleString()}
🆔 <b>User ID:</b> ${p.id || 'N/A'}
<i>Send account details to user via ${method}.</i>
      `);

      window.closeAllOverlays();
      window.showToast(
        `Account details sent to your ${method}. Check your ${method === 'email' ? 'inbox' : 'WhatsApp'}.`,
        'success'
      );

      document.getElementById('depositAmount').value = '';
      document.getElementById('depositContact').value = '';

      this.disabled = false;
      this.innerHTML = '<i class="fas fa-paper-plane"></i> Send Request';
    });
  });
})();