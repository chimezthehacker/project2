// ============================================================
// DASHBOARD — Main entry point, orchestrates initialization
// ============================================================

(async function main() {
  console.log('🚀 ApexGuard Dashboard starting...');

  // Wait for DOM
  if (document.readyState === 'loading') {
    await new Promise((resolve) =>
      document.addEventListener('DOMContentLoaded', resolve)
    );
  }

  // Load user profile (will redirect if no session)
  const profile = await window.loadProfile();
  if (!profile) return; // Redirect already happened

  // Render products
  window.renderProducts();

  // Start investment timer
  window.renderActiveInvestment();

  // Load holdings history
  window.loadHoldingsHistory();

  console.log('✅ ApexGuard Dashboard ready');
  console.log(`👤 ${profile.full_name} | 💰 ${window.formatNaira(profile.balance)}`);
})();