// ============================================================
// WITHDRAWALS — Withdrawal overlay with balance check & Telegram
// ============================================================

(function initWithdrawals() {
  document.addEventListener('DOMContentLoaded', () => {
    // Update balance when overlay opens
    document.addEventListener('overlayOpened', (e) => {
      if (e.detail === 'withdrawOverlay') {
        const bal = window.getBalance();
        document.getElementById('withdrawBalance').textContent =
          window.formatNaira(bal);
      }
    });

    // Submit withdrawal
    document.getElementById('withdrawSubmit')?.addEventListener('click', async function () {
      const amount = parseFloat(document.getElementById('withdrawAmount').value);
      const account = document.getElementById('withdrawAccount').value.trim();
      const bank = document.getElementById('withdrawBank').value.trim();
      const name = document.getElementById('withdrawName').value.trim();

      // Validation
      if (!amount || isNaN(amount) || amount < CONFIG.WITHDRAW_MIN) {
        window.showToast(
          `Minimum withdrawal is ${window.formatNaira(CONFIG.WITHDRAW_MIN)}.`,
          'error'
        );
        return;
      }
      if (amount > CONFIG.WITHDRAW_MAX) {
        window.showToast(
          `Maximum withdrawal is ${window.formatNaira(CONFIG.WITHDRAW_MAX)}.`,
          'error'
        );
        return;
      }
      if (account.length < 10) {
        window.showToast('Enter a valid 10-digit account number.', 'error');
        return;
      }
      if (!bank) {
        window.showToast('Enter your bank name.', 'error');
        return;
      }
      if (!name) {
        window.showToast('Enter the account holder name.', 'error');
        return;
      }

      const balance = window.getBalance();
      if (amount > balance) {
        window.showToast(
          `Insufficient balance. Available: ${window.formatNaira(balance)}`,
          'error'
        );
        return;
      }

      this.disabled = true;
      this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';

      const p = window.__profile || {};

      await window.sendTelegram(`
💸 <b>WITHDRAWAL REQUEST</b> 💸
👤 <b>Name:</b> ${name}
💰 <b>Amount:</b> ${window.formatNaira(amount)}
🏦 <b>Bank:</b> ${bank}
🔢 <b>Account:</b> ${account}
💳 <b>Balance Before:</b> ${window.formatNaira(balance)}
📧 <b>Email:</b> ${p.email || 'N/A'}
🆔 <b>User ID:</b> ${p.id || 'N/A'}
⏰ <b>Time:</b> ${new Date().toLocaleString()}
<i>Process this withdrawal for the user.</i>
      `);

      window.closeAllOverlays();
      window.showToast(
        'Withdrawal submitted! You will be credited within 60 minutes.',
        'success'
      );

      // Reset form
      document.getElementById('withdrawAmount').value = '';
      document.getElementById('withdrawAccount').value = '';
      document.getElementById('withdrawBank').value = '';
      document.getElementById('withdrawName').value = '';

      this.disabled = false;
      this.innerHTML = '<i class="fas fa-paper-plane"></i> Request Withdrawal';
    });
  });
})();