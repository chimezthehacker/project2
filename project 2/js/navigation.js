// ============================================================
// NAVIGATION — Page switching, sidebar, bottom nav
// ============================================================

(function initNavigation() {
  window.switchPage = function (pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach((p) => p.classList.remove('active'));
    const target = document.getElementById(`page-${pageName}`);
    if (target) target.classList.add('active');

    // Update nav active states
    document.querySelectorAll('.nav-item, .bottom-nav-item').forEach((n) => n.classList.remove('active'));
    const navItem = document.querySelector(`.nav-item[data-page="${pageName}"]`);
    const bottomItem = document.querySelector(`.bottom-nav-item[data-page="${pageName}"]`);
    if (navItem) navItem.classList.add('active');
    if (bottomItem) bottomItem.classList.add('active');

    // Refresh dynamic content
    if (pageName === 'home' || pageName === 'portfolio') {
      if (window.renderActiveInvestment) window.renderActiveInvestment();
    }
    if (pageName === 'portfolio') {
      if (window.loadHoldingsHistory) window.loadHoldingsHistory();
    }
  };

  // Bind navigation after DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.nav-item, .bottom-nav-item').forEach((item) => {
      item.addEventListener('click', function () {
        const page = this.dataset.page;
        if (page) window.switchPage(page);
      });
    });

    // Quick action buttons
    const bind = (id, fn) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener('click', fn);
    };

    bind('qaDeposit', () => window.openOverlay('depositOverlay'));
    bind('qaWithdraw', () => window.openOverlay('withdrawOverlay'));
    bind('qaProducts', () => window.switchPage('products'));
    bind('qaPortfolio', () => window.switchPage('portfolio'));

    // Floating buttons
    bind('floatDeposit', () => window.openOverlay('depositOverlay'));
    bind('floatWithdraw', () => window.openOverlay('withdrawOverlay'));
    bind('floatProducts', () => window.switchPage('products'));
    bind('floatPortfolio', () => window.switchPage('portfolio'));

    // Browse products from empty state
    bind('statusBrowseBtn', () => window.switchPage('products'));

    // Logout
    bind('dashboardLogout', async () => {
      const supabase = window.__supabase;
      if (supabase) await supabase.auth.signOut();
      window.showToast('Logged out successfully.', 'success');
      setTimeout(() => (window.location.href = 'index.html'), 500);
    });
  });
})();