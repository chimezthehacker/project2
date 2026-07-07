// ============================================================
// AUTH.JS — Login, Signup, Forgot Password handlers
// Exports: window.__handleLogin, __handleSignup, __handleForgotPassword
// ============================================================

(function initAuth() {
  'use strict';

  function getSupabase() {
    return window.__supabase || (typeof supabase !== 'undefined' ? supabase : null);
  }

  window.__handleLogin = async function (email, password) {
    const sb = getSupabase();
    if (!sb) {
      console.warn('[Auth] Supabase not available — demo mode login');
      if (email && password) {
        return { success: true };
      }
      return { success: false, error: 'Auth service unavailable.' };
    }

    try {
      const { data, error } = await sb.auth.signInWithPassword({
        email: email,
        password: password
      });
      if (error) return { success: false, error: error.message };
      return { success: true, data: data };
    } catch (err) {
      console.error('[Auth] Login error:', err);
      return { success: false, error: 'Connection error. Please try again.' };
    }
  };

  window.__handleSignup = async function (name, email, password) {
    const sb = getSupabase();
    if (!sb) {
      console.warn('[Auth] Supabase not available — demo mode signup');
      return { success: true };
    }

    try {
      const { data, error } = await sb.auth.signUp({
        email: email,
        password: password,
        options: {
          data: { full_name: name }
        }
      });
      if (error) return { success: false, error: error.message };
      return { success: true, data: data };
    } catch (err) {
      console.error('[Auth] Signup error:', err);
      return { success: false, error: 'Connection error. Please try again.' };
    }
  };

  window.__handleForgotPassword = async function (email) {
    const sb = getSupabase();
    if (!sb) {
      console.warn('[Auth] Supabase not available — demo mode forgot password');
      return { success: true };
    }

    try {
      const { data, error } = await sb.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + '/dashboard.html'
      });
      if (error) return { success: false, error: error.message };
      return { success: true, data: data };
    } catch (err) {
      console.error('[Auth] Forgot password error:', err);
      return { success: false, error: 'Connection error. Please try again.' };
    }
  };

  console.log('[Auth] ✓ Handlers initialized');
})();