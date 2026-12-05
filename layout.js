/* Shared menu, alerts bar and footer for every page. To change the menu or footer, edit it here - once. */
(function () {
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var GC = window.GOATCOUNTER_CODE || '';   /* GoatCounter site code from data.js; must be read before the footer is built */

  var NAV = [
    ['index.html', 'Home'],
    ['about.html', 'About'],
    ['programmes.html', 'Programmes'],
    ['resources.html', 'Resources'],
    ['faculty.html', 'Faculty & Research'],
    ['student-life.html', 'Student Life'],
    ['gallery.html', 'Gallery'],
    ['news.html', 'News'],
    ['alumni-contact.html', 'Alumni & Contact']
  ];
  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  if (page === 'faculty-details.html') page = 'faculty.html';

  var nav = NAV.map(function (n) {
    var on = n[0] === page;
    return '<a href="' + n[0] + '"' + (on ? ' aria-current="page"' : '') + ' style="color:' + (on ? '#fff' : '#c7cede') + ';text-decoration:none;font-size:16.5px;font-weight:600;padding:6px 2px;border-bottom:2px solid ' + (on ? '#d9ab5c' : 'transparent') + ';">' + esc(n[1]) + '</a>';
  }).join('');

  var header =
    '<header class="site-header" style="position:-webkit-sticky;position:sticky;top:0;z-index:1000;background:#141d33;color:#eef1f6;border-bottom:1px solid #33405e;box-shadow:0 2px 12px rgba(10,16,32,0.35);">' +
    '<div class="hdr-inner" style="max-width:1140px;margin:0 auto;padding:14px 24px;display:flex;align-items:center;justify-content:space-between;gap:20px;flex-wrap:wrap;">' +
    '<a href="index.html" style="display:flex;align-items:center;gap:12px;text-decoration:none;color:inherit;">' +
    '<span style="width:44px;height:44px;border-radius:50%;border:1.5px solid #d9ab5c;background:#fbf9f3;display:flex;align-items:center;justify-content:center;overflow:hidden;flex-shrink:0;"><img src="assets/logo.jpg" alt="Vikram Dev University logo" style="width:100%;height:100%;object-fit:cover;"></span>' +
    '<span style="line-height:1.25;"><span style="display:block;font-size:14px;letter-spacing:0.02em;color:#b8c0d4;">Vikram Dev University, Jayapur</span>' +
    '<span style="display:block;font-family:Fraunces,Georgia,serif;font-size:18px;font-weight:600;">Department of Physics</span></span></a>' +
    '<nav class="site-nav" aria-label="Main" style="display:flex;gap:20px;flex-wrap:wrap;row-gap:6px;">' + nav + '</nav></div></header>';

  /* alerts bar: the list is ALERTS in data.js; shown twice in each half so the loop is seamless on wide screens */
  var _d = new Date(), _p = function (n) { return (n < 10 ? '0' : '') + n; };
  var TODAY = _d.getFullYear() + '-' + _p(_d.getMonth() + 1) + '-' + _p(_d.getDate());
  var AL = (window.ALERTS || []).filter(function (a) { return !a.until || a.until >= TODAY; });   /* "until" = last day to show */
  var ticker = '';
  if (AL.length) {
    var mk = function (tab) {
      return AL.map(function (a) {
        return '<span style="margin-right:60px;font-size:14.5px;"><a href="' + esc(a.url) + '"' + (a.external ? ' target="_blank" rel="noopener"' : '') + (tab ? ' tabindex="-1"' : '') + ' style="color:#fff;text-decoration:underline;text-underline-offset:3px;">' + esc(a.label) + '</a>' + esc(a.text || '') + '</span>';
      }).join('');
    };
    var dup = '<span class="ticker-dup" aria-hidden="true">' + mk(true) + mk(true) + mk(true) + '</span>';
    ticker =
      '<div class="ticker-wrap" role="region" aria-label="Alerts" style="background:#2f5d58;color:#eaf3f1;overflow:hidden;position:relative;border-bottom:1px solid #33405e;">' +
      '<div class="ticker-inner" style="max-width:1140px;margin:0 auto;padding:9px 24px;display:flex;align-items:center;gap:14px;">' +
      '<span style="flex-shrink:0;font-weight:700;font-size:14px;letter-spacing:0.02em;background:#b8862e;color:#1c1404;padding:3px 10px;border-radius:2px;">Alerts</span>' +
      '<div class="ticker-viewport" style="overflow:hidden;flex:1;min-width:0;white-space:nowrap;"><div class="ticker-track" style="display:inline-block;animation:marquee 60s linear infinite;">' + mk(false) + dup + '</div></div>' +
      '<button type="button" id="tickerPause" aria-pressed="false" style="flex-shrink:0;font:inherit;font-size:14px;font-weight:600;color:#eaf3f1;background:transparent;border:1.5px solid #9bbcb7;border-radius:3px;padding:2px 12px;cursor:pointer;">Pause</button>' +
      '</div></div>';
  }

  /* social icons: shown only for the links filled in under SOCIAL in data.js */
  var SOC = window.SOCIAL || {};
  var SOCIAL_ICONS = {
    instagram: ['Instagram', '<rect x="3" y="3" width="18" height="18" rx="5"></rect><circle cx="12" cy="12" r="4"></circle><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"></circle>'],
    linkedin: ['LinkedIn', '<rect x="3" y="3" width="18" height="18" rx="3"></rect><path d="M8 11v5M8 8v.01M12 16v-5M12 13c0-1.6 1-2.2 2.1-2.2S16 11.6 16 13.2V16"></path>'],
    x: ['X (Twitter)', '<path d="M5 4l14 16M19 4L5 20"></path>'],
    facebook: ['Facebook', '<path d="M14.5 21v-8h2.7l.5-3.2h-3.2V7.9c0-.9.4-1.6 1.7-1.6H18V3.5c-.4-.1-1.3-.2-2.3-.2-2.5 0-4 1.5-4 4.1v2.4H9V13h2.7v8z"></path>'],
    youtube: ['YouTube', '<rect x="3" y="6" width="18" height="12" rx="4"></rect><path d="M10.5 9.5v5l4-2.5z" fill="currentColor"></path>']
  };
  var social = Object.keys(SOCIAL_ICONS).filter(function (k) { return SOC[k]; }).map(function (k) {
    return '<a href="' + esc(SOC[k]) + '" target="_blank" rel="noopener" aria-label="Department of Physics on ' + SOCIAL_ICONS[k][0] + '" title="' + SOCIAL_ICONS[k][0] + '" style="width:40px;height:40px;border-radius:50%;border:1.5px solid #4a5878;color:#eef1f6;display:inline-flex;align-items:center;justify-content:center;text-decoration:none;">' +
      '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + SOCIAL_ICONS[k][1] + '</svg></a>';
  }).join('');
  var socialBlock = social ? '<div style="margin-top:18px;"><div style="font-size:14px;font-weight:600;color:#98a3bd;margin-bottom:8px;">Follow the department</div><div style="display:flex;gap:10px;flex-wrap:wrap;">' + social + '</div></div>' : '';

  var footer =
    '<footer style="background:#141d33;color:#c7cede;margin-top:0;"><div style="max-width:1140px;margin:0 auto;padding:44px 24px 24px;">' +
    '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:36px;margin-bottom:32px;">' +
    '<div><h4 style="color:#fff;font-size:17px;">Department of Physics</h4>' +
    '<p style="font-size:14.5px;margin:0 0 14px;">Vikram Dev University, Jayapur, Koraput, Odisha, India. Part of the university that carries forward Jeypore College, founded 1947.</p>' +
    '<p style="font-size:14px;margin:0;"><a href="mailto:vdu.physics@gmail.com" style="color:#d9ab5c;text-decoration:none;">vdu.physics@gmail.com</a></p>' + socialBlock + '</div>' +
    '<div><h4 style="color:#fff;font-size:15px;">Quick links</h4><ul style="list-style:none;padding:0;margin:0;font-size:14.5px;line-height:2;">' +
    '<li><a href="https://vikramdevuniversity.ac.in/#/home" target="_blank" rel="noopener" style="color:#c7cede;text-decoration:none;">University home</a></li>' +
    '<li><a href="programmes.html" style="color:#c7cede;text-decoration:none;">Programmes</a></li>' +
    '<li><a href="resources.html" style="color:#c7cede;text-decoration:none;">Student resources</a></li>' +
    '<li><a href="faculty.html" style="color:#c7cede;text-decoration:none;">Faculty &amp; Research</a></li>' +
    '<li><a href="news.html" style="color:#c7cede;text-decoration:none;">News &amp; Notices</a></li></ul></div>' +
    '<div><h4 style="color:#fff;font-size:15px;">Department</h4><ul style="list-style:none;padding:0;margin:0;font-size:14.5px;line-height:2;">' +
    '<li><a href="about.html" style="color:#c7cede;text-decoration:none;">About &amp; Facilities</a></li>' +
    '<li><a href="student-life.html" style="color:#c7cede;text-decoration:none;">Student Life</a></li>' +
    '<li><a href="student-life.html#achievements" style="color:#c7cede;text-decoration:none;">Achievements</a></li>' +
    '<li><a href="gallery.html" style="color:#c7cede;text-decoration:none;">Gallery</a></li>' +
    '<li><a href="alumni-contact.html#alumni" style="color:#c7cede;text-decoration:none;">Alumni</a></li>' +
    '<li><a href="alumni-contact.html#contact" style="color:#c7cede;text-decoration:none;">Contact</a></li></ul></div></div>' +
    '<div style="border-top:1px solid #33405e;padding-top:18px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 20px;font-size:14px;color:#98a3bd;">' +
    '<span>© ' + new Date().getFullYear() + ' Department of Physics, Vikram Dev University.' + (GC ? ' <span id="visitorCount" style="margin-left:14px;color:#c7cede;"></span>' : '') + '</span>' +
    '<span>तमसो मा ज्योतिर्गमय — From darkness, lead me to light.</span>' +
    (window.SITE_UPDATED ? '<span style="width:100%;font-size:14px;color:#7f8aa6;">Site updated: ' + esc(window.SITE_UPDATED) + '</span>' : '') + '</div></div></footer>';

  /* visitor counter (GoatCounter): switched on by GOATCOUNTER_CODE in data.js; nothing happens while it is empty */
  if (GC) {
    var gs = document.createElement('script');
    gs.async = true;
    gs.setAttribute('data-goatcounter', 'https://' + GC + '.goatcounter.com/count');
    gs.src = 'https://gc.zgo.at/count.js';
    document.head.appendChild(gs);
  }
  function showVisitors() {
    var el = document.getElementById('visitorCount');
    if (!el || !GC) return;
    el.textContent = 'Visitors: \u2026';
    if (!window.fetch) { el.textContent = 'Visitors: not available in this browser'; return; }
    fetch('https://' + GC + '.goatcounter.com/counter/TOTAL.json').then(function (r) {
      if (!r.ok) throw new Error('error ' + r.status);
      return r.json();
    }).then(function (j) {
      var n = j.count_unique || j.count;
      el.textContent = 'Visitors: ' + (n || '0');
    }).catch(function (e) {
      el.textContent = 'Visitors: unavailable (' + ((e && e.message && /^error/.test(e.message)) ? e.message : 'blocked or offline') + ')';
    });
  }

  /* the header goes in at once (this script sits right under the placeholder), so it is there before the rest of the page loads */
  var h = document.getElementById('site-header');
  if (!document.getElementById('layoutCss')) {
    var ls = document.createElement('style'); ls.id = 'layoutCss';
    ls.textContent = '.skip-link{position:absolute;left:-9999px;top:8px;z-index:3000;background:#fff;color:#141d33;font-weight:700;padding:10px 16px;border:2px solid #b8862e;text-decoration:none;}' +
      '.skip-link:focus{left:8px;}' +
      '.ticker-wrap:hover .ticker-track,.ticker-wrap:focus-within .ticker-track{animation-play-state:paused !important;}' +
      '@media (prefers-reduced-motion: reduce){.ticker-track{animation:none !important;}.ticker-dup{display:none;}.ticker-viewport{white-space:normal !important;}#tickerPause{display:none;}}';
    document.head.appendChild(ls);
  }
  if (h) h.outerHTML = '<a class="skip-link" href="#top">Skip to main content</a>' + header + ticker;
  var pb = document.getElementById('tickerPause');
  if (pb) pb.addEventListener('click', function () {
    var tr = document.querySelector('.ticker-track'), paused = pb.getAttribute('aria-pressed') === 'true';
    if (tr) tr.style.animationPlayState = paused ? 'running' : 'paused';
    pb.setAttribute('aria-pressed', paused ? 'false' : 'true');
    pb.textContent = paused ? 'Pause' : 'Play';
  });
  function putFooter() { var f = document.getElementById('site-footer'); if (f) f.outerHTML = footer; showVisitors(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', putFooter); else putFooter();
})();
