/* Free Invoice Maker — cookie consent banner and Google Consent Mode v2 update.
   The default consent state is set inline in <head> (build.mjs) before gtag/AdSense load. */
(function () {
  'use strict';

  var KEY = 'fim.consent.v1';
  var banner = document.getElementById('cookie-banner');
  if (!banner) return;

  function stored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function show(open) {
    banner.hidden = !open;
    if (open) document.body.classList.add('consent-open');
    else document.body.classList.remove('consent-open');
  }

  function choose(state) {
    try { localStorage.setItem(KEY, state); } catch (e) { /* private mode: applies to this page only */ }
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        ad_storage: state,
        ad_user_data: state,
        ad_personalization: state,
        analytics_storage: state
      });
    }
    show(false);
  }

  Array.prototype.forEach.call(banner.querySelectorAll('[data-consent]'), function (btn) {
    btn.addEventListener('click', function () { choose(btn.getAttribute('data-consent')); });
  });

  // Footer "Cookie settings" link re-opens the banner so the choice can be changed.
  Array.prototype.forEach.call(document.querySelectorAll('[data-consent-open]'), function (el) {
    el.addEventListener('click', function (e) {
      e.preventDefault();
      show(true);
    });
  });

  var current = stored();
  if (current !== 'granted' && current !== 'denied') show(true);
})();
