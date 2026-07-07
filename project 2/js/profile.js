// ============================================================
// PROFILE — Loads user data, updates UI, manages balance
// ============================================================

(function initProfile() {
  window.__profile = {
    id: null,
    full_name: 'Demo User',
    email: 'demo@example.com',
    balance: 500000,
  };

  window.loadProfile = async function () {
    const supabase = window.__supabase;
    if (!supabase) {
      updateProfileUI();
      return window.__profile;
    }

    try {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session || !session.user) {
        window.location.replace('index.html');
        return null;
      }

      const user = session.user;
      const { data: profile, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (profile) {
        window.__profile = {
          id: profile.id,
          full_name: profile.full_name || user.email?.split('@')[0] || 'User',
          email: profile.email || user.email,
          balance: Number(profile.balance) || 0,
        };
      } else {
        window.__profile = {
          id: user.id,
          full_name: user.email?.split('@')[0] || 'User',
          email: user.email,
          balance: 0,
        };
        // Auto-create profile in DB
        try {
          await supabase.from('profiles').insert({
            id: user.id,
            full_name: window.__profile.full_name,
            email: user.email,
            balance: 0,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          });
        } catch (e) {
          /* profile may already exist */
        }
      }

      updateProfileUI();
      return window.__profile;
    } catch (e) {
      console.warn('Profile load error (offline mode):', e.message);
      updateProfileUI();
      return window.__profile;
    }
  };

  function updateProfileUI() {
    const p = window.__profile;
    document.getElementById('userName').textContent = p.full_name;
    document.getElementById('userEmail').textContent = p.email;
    document.getElementById('userAvatar').textContent = p.full_name.charAt(0).toUpperCase();
    updateBalanceUI(p.balance);
  }

  window.updateBalanceUI = function (balance) {
    if (balance != null) window.__profile.balance = balance;
    const b = window.__profile.balance;
    const formatted = window.formatNaira(b);
    const ids = [
      'navBalance',
      'homeBalance',
      'portfolioBalance',
      'withdrawBalance',
    ];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = formatted;
    });
  };

  window.getBalance = function () {
    return window.__profile.balance;
  };

  window.deductBalance = function (amount) {
    window.__profile.balance -= amount;
    updateProfileUI();
  };
})();