// ============================================================
// PORTFOLIO — Active investment timer + holdings table
// ============================================================

(function initPortfolio() {
  window.renderActiveInvestment = function () {
    const data = localStorage.getItem('activeInvestment');
    const timerEl = document.getElementById('homeTimer');
    const portfolioTimerEl = document.getElementById('portfolioTimer');
    const expectedEl = document.getElementById('portfolioExpected');
    const productEl = document.getElementById('homeActiveProduct');
    const portfolioProductEl = document.getElementById('portfolioProduct');
    const profitEl = document.getElementById('homeProfit');
    const statusContainer = document.getElementById('investmentStatus');

    if (!data) {
      // No active investment
      const els = [timerEl, portfolioTimerEl];
      els.forEach((el) => { if (el) el.textContent = '--:--:--'; });
      if (expectedEl) expectedEl.textContent = 'N0.00';
      const prodEls = [productEl, portfolioProductEl];
      prodEls.forEach((el) => { if (el) el.textContent = 'None'; });
      if (profitEl) profitEl.textContent = 'N0.00';

      if (statusContainer) {
        statusContainer.innerHTML = `
          <div class="status-empty">
            <i class="fas fa-box-open"></i>
            <p>You have no active investments.</p>
            <p class="text-muted">Browse our products and start earning today.</p>
            <button class="btn btn-primary" onclick="window.switchPage('products')">Browse Products</button>
          </div>
        `;
      }
      return;
    }

    const invest = JSON.parse(data);
    const now = Date.now();
    const remaining = Math.max(0, invest.endTime - now);
    const totalDuration = 24 * 60 * 60 * 1000;
    const elapsed = now - invest.startTime;
    const progress = Math.min(elapsed / totalDuration, 1);
    const expectedProfit = invest.amount * (invest.returnPercent / 100);
    const currentProfit = Math.floor(expectedProfit * progress);

    const timerStr = window.formatTimer(remaining);

    if (timerEl) timerEl.textContent = timerStr;
    if (portfolioTimerEl) portfolioTimerEl.textContent = timerStr;
    if (expectedEl) expectedEl.textContent = window.formatNaira(expectedProfit);
    if (productEl) productEl.textContent = invest.productName;
    if (portfolioProductEl) portfolioProductEl.textContent = invest.productName;
    if (profitEl) profitEl.textContent = window.formatNaira(currentProfit);

    if (statusContainer) {
      statusContainer.innerHTML = `
        <div class="status-active">
          <div class="status-item">
            <span class="label">Product</span>
            <span class="value">${invest.productName}</span>
          </div>
          <div class="status-item">
            <span class="label">Invested Amount</span>
            <span class="value">${window.formatNaira(invest.amount)}</span>
          </div>
          <div class="status-item">
            <span class="label">Return Rate</span>
            <span class="value" style="color:var(--success)">+${invest.returnPercent}%</span>
          </div>
          <div class="status-item">
            <span class="label">Time Remaining</span>
            <span class="value">${timerStr}</span>
          </div>
        </div>
      `;
    }

    // Investment completed
    if (remaining <= 0 && !invest.notified) {
      invest.notified = true;
      localStorage.setItem('activeInvestment', JSON.stringify(invest));

      // Move to history
      const history = JSON.parse(localStorage.getItem('investmentHistory') || '[]');
      history.push({
        product_name: invest.productName,
        amount: invest.amount,
        return_percent: invest.returnPercent,
        status: 'completed',
        purchased_at: new Date(invest.startTime).toISOString(),
      });
      localStorage.setItem('investmentHistory', JSON.stringify(history));

      // Notify admin via Telegram
      window.sendTelegram(`
⏰ <b>INVESTMENT COMPLETED</b> ⏰
📦 <b>Product:</b> ${invest.productName}
💰 <b>Amount:</b> ${window.formatNaira(invest.amount)}
📈 <b>Expected Return:</b> ${window.formatNaira(expectedProfit)}
👤 <b>User:</b> ${window.__profile?.full_name || 'Unknown'}
📧 <b>Email:</b> ${window.__profile?.email || 'N/A'}
<i>Update the user's balance manually.</i>
      `);

      window.showToast('Investment cycle completed! Admin will update your balance.', 'success');
      localStorage.removeItem('activeInvestment');
      window.renderActiveInvestment();
      return;
    }

    if (remaining > 0) {
      setTimeout(window.renderActiveInvestment, 1000);
    }
  };

  window.loadHoldingsHistory = async function () {
    const tbody = document.getElementById('holdingsBody');
    if (!tbody) return;

    const localHistory = JSON.parse(localStorage.getItem('investmentHistory') || '[]');
    const activeData = localStorage.getItem('activeInvestment');
    let rows = [];

    if (activeData) {
      const inv = JSON.parse(activeData);
      rows.push({
        product_name: inv.productName,
        amount: inv.amount,
        return_percent: inv.returnPercent,
        status: 'active',
        purchased_at: new Date(inv.startTime).toISOString(),
      });
    }

    rows = [...rows, ...localHistory];

    // Try Supabase for additional history
    if (rows.length <= 1 && window.__supabase) {
      try {
        const {
          data: { session },
        } = await window.__supabase.auth.getSession();
        if (session) {
          const { data: investments } = await window.__supabase
            .from('investments')
            .select('*')
            .eq('user_id', session.user.id)
            .order('purchased_at', { ascending: false });
          if (investments && investments.length > 0) rows = investments;
        }
      } catch (e) {
        /* ignore */
      }
    }

    if (rows.length === 0) {
      tbody.innerHTML =
        '<tr><td colspan="5" class="text-muted" style="text-align:center;padding:32px;">No investments yet.</td></tr>';
      return;
    }

    tbody.innerHTML = rows
      .map((inv) => {
        const date = new Date(inv.purchased_at).toLocaleDateString();
        const statusClass = inv.status === 'active' ? 'active' : 'completed';
        return `
          <tr>
            <td><strong>${inv.product_name}</strong></td>
            <td>${window.formatNaira(inv.amount)}</td>
            <td>${inv.return_percent}%</td>
            <td><span class="status-badge ${statusClass}">${inv.status}</span></td>
            <td>${date}</td>
          </tr>
        `;
      })
      .join('');
  };
})();