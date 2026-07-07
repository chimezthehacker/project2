// ============================================================
// SUPABASE CLIENT — Initializes once, exports globally
// ============================================================

(function initSupabase() {
  // Prevent double initialization
  if (window.__supabaseInitialized) return;
  window.__supabaseInitialized = true;

  let client = null;

  try {
    if (typeof window.supabase !== 'undefined' && window.supabase.createClient) {
      client = window.supabase.createClient(
        CONFIG.SUPABASE_URL,
        CONFIG.SUPABASE_ANON_KEY,
        {
          auth: {
            autoRefreshToken: true,
            persistSession: true,
            detectSessionInUrl: true,
          },
        }
      );
      console.log('✅ Supabase client ready');
    } else {
      console.warn('⚠️ Supabase JS SDK not loaded. Offline mode.');
    }
  } catch (e) {
    console.error('❌ Supabase init error:', e);
  }

  // Expose globally
  window.__supabase = client;
  window.supabaseReady = function () {
    return window.__supabase !== null;
  };
})();