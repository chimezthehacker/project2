// ============================================================
// PRODUCTS — Renders products, handles purchase click & confirm
// ============================================================

(function initProducts() {
  function createCard(product) {
    const profitText =
      product.category === 'vip' ? '35% every 24hrs' : '25% every 24hrs';
    return `
      <div class="product-card">
        <div class="product-name">${product.name}</div>
        <div class="product-price">${window.formatNaira(product.price)}</div>
        <div class="product-return">
          <span class="badge-profit ${product.category === 'vip' ? 'vip-badge' : ''}">${profitText}</span>
        </div>
        <div class="product-desc">Min. investment: ${window.formatNaira(product.price)}</div>
        <button class="product-purchase-btn no-funds" data-id="${product.id}" data-category="${product.category}">
          <i class="fas fa-cart-shopping"></i> Purchase
        </button>
      </div>
    `;
  }

  window.renderProducts = function () {
    const regularEl = document.getElementById('regularProducts');
    const vipEl = document.getElementById('vipProducts');

    if (regularEl) {
      regularEl.innerHTML = CONFIG.REGULAR_PRODUCTS.map(createCard).join('');
    }
    if (vipEl) {
      vipEl.innerHTML = CONFIG.VIP_PRODUCTS.map(createCard).join('');
    }

    // Bind purchase buttons
    document.querySelectorAll('.product-purchase-btn').forEach((btn) => {
      btn.addEventListener('click', function () {
        window.handlePurchaseClick(this.dataset.id);
      });
    });
  };

  window.handlePurchaseClick = async function (productId) {
    const allProducts = [...CONFIG.REGULAR_PRODUCTS, ...CONFIG.VIP_PRODUCTS];
    const product = allProducts.find((p) => p.id === productId);
    if (!product) return;

    const balance = window.getBalance();

    if (balance < product.price) {
      window.showToast(
        `Insufficient balance. Need ${window.formatNaira(product.price)}. Please deposit.`,
        'warning'
      );
      window.openOverlay('depositOverlay');
      return;
    }

    // Show purchase confirmation
    document.getElementById('purchaseProductName').textContent = product.name;
    document.getElementById('purchaseProductPrice').textContent =
      window.formatNaira(product.price);
    document.getElementById('purchaseProfitPercent').textContent =
      `${product.returnPercent}%`;
    document.getElementById('purchaseConfirm').dataset.productId = product.id;
    window.openOverlay('purchaseOverlay');
  };

  window.confirmPurchase = async function () {
    const btn = document.getElementById('purchaseConfirm');
    const productId = btn.dataset.productId;
    const allProducts = [...CONFIG.REGULAR_PRODUCTS, ...CONFIG.VIP_PRODUCTS];
    const product = allProducts.find((p) => p.id === productId);
    if (!product) return;

    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';

    try {
      const supabase = window.__supabase;
      let newBalance = window.getBalance() - product.price;

      // Try Supabase update
      if (supabase) {
        try {
          const {
            data: { session },
          } = await supabase.auth.getSession();
          if (session) {
            await supabase
              .from('profiles')
              .update({ balance: newBalance, updated_at: new Date().toISOString() })
              .eq('id', session.user.id);

            const now = new Date();
            const endTime = new Date(now.getTime() + 24 * 60 * 60 * 1000);
            await supabase.from('investments').insert({
              user_id: session.user.id,
              product_id: product.id,
              product_name: product.name,
              amount: product.price,
              return_percent: product.returnPercent,
              status: 'active',
              purchased_at: now.toISOString(),
              ends_at: endTime.toISOString(),
            });
          }
        } catch (e) {
          console.warn('Supabase purchase save failed, using local:', e.message);
        }
      }

      // Always save locally
      const now = Date.now();
      const endTime = now + 24 * 60 * 60 * 1000;
      localStorage.setItem(
        'activeInvestment',
        JSON.stringify({
          productId: product.id,
          productName: product.name,
          amount: product.price,
          returnPercent: product.returnPercent,
          startTime: now,
          endTime: endTime,
          notified: false,
        })
      );

      // Update local balance
      window.deductBalance(product.price);

      window.closeAllOverlays();
      window.showToast(`Successfully purchased ${product.name}!`, 'success');

      // Notify Telegram
      const p = window.__profile;
      await window.sendTelegram(`
🚀 <b>NEW INVESTMENT</b> 🚀
👤 <b>Name:</b> ${p.full_name}
📧 <b>Email:</b> ${p.email}
📦 <b>Product:</b> ${product.name}
💰 <b>Amount:</b> ${window.formatNaira(product.price)}
📈 <b>Return:</b> ${product.returnPercent}% (24hrs)
⏰ <b>Time:</b> ${new Date().toLocaleString()}
🆔 <b>User ID:</b> ${p.id}
      `);

      if (window.renderActiveInvestment) window.renderActiveInvestment();
    } catch (err) {
      console.error('Purchase error:', err);
      window.showToast('Purchase failed. Try again.', 'error');
    } finally {
      btn.disabled = false;
      btn.innerHTML = '<i class="fas fa-check-circle"></i> Confirm Purchase';
    }
  };

  // Bind confirm button on DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    document
      .getElementById('purchaseConfirm')
      ?.addEventListener('click', window.confirmPurchase);
  });
})();