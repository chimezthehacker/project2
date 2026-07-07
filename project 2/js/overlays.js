// ============================================================
// OVERLAYS — Modal system (tap backdrop to close)
// ============================================================

(function initOverlays() {
  window.openOverlay = function (id) {
    window.closeAllOverlays();
    const overlay = document.getElementById(id);
    if (overlay) {
      overlay.classList.add('active');
      document.body.style.overflow = 'hidden';
      document.dispatchEvent(new CustomEvent('overlayOpened', { detail: id }));
    }
  };

  window.closeAllOverlays = function () {
    document.querySelectorAll('.overlay').forEach((o) => o.classList.remove('active'));
    document.body.style.overflow = '';
  };

  document.addEventListener('DOMContentLoaded', () => {
    // Backdrop click closes overlay
    document.querySelectorAll('.overlay-backdrop').forEach((b) => {
      b.addEventListener('click', window.closeAllOverlays);
    });

    // Close buttons
    document.querySelectorAll('.overlay-close').forEach((btn) => {
      btn.addEventListener('click', window.closeAllOverlays);
    });

    // Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') window.closeAllOverlays();
    });
  });
})();