/* Page logic shared by all pages (each part only runs if its place exists on the page): faculty cards, Resources page, notices, achievements, home highlights, seminar form, gallery. Data lives in facultyData.js and data.js. */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- faculty & support cards ---------- */
  var SVG_PHONE = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" style="flex-shrink:0;"><path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.5 2.3.8 3.6.8.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.7 21 3 13.3 3 4c0-.6.4-1 1-1h3c.6 0 1 .4 1 1 0 1.3.3 2.5.8 3.6.2.3.1.7-.2 1L6.6 10.8z"></path></svg>';
  var SVG_MAIL = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" style="flex-shrink:0;"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M4 7l8 6 8-6"></path></svg>';
  var SVG_SCHOLAR = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" style="flex-shrink:0;"><path d="M12 4L3 9l9 5 7.5-4.2V15"></path><path d="M7 11.5V16c0 1.4 2.2 3 5 3s5-1.6 5-3v-4.5"></path></svg>';
  var SVG_RG = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true" style="flex-shrink:0;"><circle cx="6" cy="7" r="2.3"></circle><circle cx="18" cy="7" r="2.3"></circle><circle cx="12" cy="17" r="2.3"></circle><path d="M7.7 8.7L10.5 15M16.3 8.7L13.5 15M8.3 7h7.4"></path></svg>';
  var LINK = 'display:inline-flex;align-items:center;gap:6px;color:#2f5d58;text-decoration:none;font-size:14px;';

  /* faculty who have study materials (resources in data.js with "faculty": id) */
  var OWNERS = {};
  (window.RESOURCES || []).forEach(function (r) { if (r.faculty && r.url) OWNERS[r.faculty] = true; });

  function cardHtml(id, p) {
    var c = Object.assign({}, p, p.card || {});
    var name = c.personName || p.name;
    var pos = c.objectPosition || 'top';
    var avatar = c.avatarSrc
      ? '<img src="' + esc(c.avatarSrc) + '" alt="' + esc(name) + '" loading="lazy" style="width:100%;height:100%;object-fit:cover;object-position:' + esc(pos) + ';transform:scale(' + esc(c.zoom || 1) + ');transform-origin:' + esc(pos) + ';">'
      : '<span>' + esc(c.initials || '') + '</span>';
    var emails = (c.emails || []).map(function (e) { return '<a href="mailto:' + esc(e) + '" style="' + LINK + '">' + SVG_MAIL + '<span>' + esc(e) + '</span></a>'; }).join('');
    var links = (c.links || []).map(function (l) {
      var icon = /scholar/i.test(l.label) ? SVG_SCHOLAR : (/researchgate/i.test(l.label) ? SVG_RG : '');
      var label = l.label.replace(' profile', '').replace(' (personal website)', '');
      return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener" style="' + LINK + '">' + icon + '<span>' + esc(label) + '</span></a>';
    }).join('');
    return '<div style="border-top:2px solid #b8862e;padding-top:20px;display:flex;flex-direction:column;">' +
      '<div style="width:140px;height:140px;border-radius:50%;background:#141d33;color:#d9ab5c;display:flex;align-items:center;justify-content:center;font-family:Fraunces,Georgia,serif;font-size:40px;margin-bottom:18px;overflow:hidden;border:1.5px solid #d9ab5c;flex-shrink:0;">' + avatar + '</div>' +
      '<h3 style="font-family:Fraunces,Georgia,serif;font-size:17px;font-weight:600;margin:0 0 2px;color:#1c2430;">' + esc(name) + '</h3>' +
      '<div style="color:#8a6016;font-size:14px;font-weight:600;margin-bottom:8px;">' + esc(c.role) + '</div>' +
      (c.spec ? '<p style="color:#5b6472;font-size:14.5px;margin:0 0 6px;">' + esc(c.spec) + '</p>' : '') +
      (c.researchFocus ? '<p style="color:#5b6472;font-size:14.5px;margin:0 0 6px;"><strong style="color:#1c2430;">Research focus:</strong> ' + esc(c.researchFocus) + '</p>' : '') +
      (c.phone ? '<p style="color:#5b6472;font-size:14px;margin:0 0 6px;"><a href="tel:+91' + esc(c.phone) + '" style="display:inline-flex;align-items:center;gap:6px;color:#2f5d58;text-decoration:none;">' + SVG_PHONE + '<span>+91-' + esc(c.phone) + '</span></a></p>' : '') +
      '<div style="display:flex;flex-direction:column;gap:6px;margin-top:2px;">' + emails + links + '</div>' +
      '<div style="display:flex;gap:14px;margin-top:8px;">' +
      (c.cv ? '<a href="' + esc(c.cv) + '" target="_blank" rel="noopener" style="color:#2f5d58;font-size:14px;font-weight:600;text-decoration:none;">View CV</a>' : '') +
      (OWNERS[id] ? '<a href="faculty-details.html?id=' + esc(id) + '#materials" style="color:#2f5d58;font-size:14px;font-weight:600;text-decoration:none;">Study materials &#8250;</a>' : '') +
      (c.noDetails ? '' : '<a href="faculty-details.html?id=' + esc(id) + '" style="color:#8a6016;font-size:14px;font-weight:600;text-decoration:none;">Details &#8250;</a>') +
      '</div></div>';
  }

  var FD = window.FACULTY_DATA;
  if (FD) {
    ['faculty:facultyGrid', 'support:supportGrid', 'hss:hssGrid'].forEach(function (pair) {
      var parts = pair.split(':'), box = $(parts[1]);
      if (!box) return;
      box.innerHTML = FD.ORDER[parts[0]].map(function (id) { return cardHtml(id, FD.FACULTY[id]); }).join('');
    });
  }

  if ($('heroFacultyCount') && FD) $('heroFacultyCount').textContent = FD.ORDER.faculty.length;   /* Home banner: number of teaching faculty */

  /* ---------- study resources (Resources page) ---------- */
  var V = window.VDU;
  if ($('resRows') && V) {
    var ALL = V.allResources().filter(function (r) { return !r.faculty; });   /* files owned by a faculty member live on that person's Details page */
    var LIVE = ALL.filter(function (r) { return r.url; });                     /* empty url = "Coming soon" placeholder */
    var TYPES = ['All', 'Syllabus', 'Time Table', 'Question Papers', 'Lecture Notes', 'Slides', 'Model Q&A', 'Assignments & Labs'];
    var PROGS = ['All', 'B.Sc. (Hons)', 'M.Sc.'];
    var state = { type: 'All', prog: 'All', q: '' };

    function chip(label, active, size, pad, key, val) {
      return '<button data-k="' + key + '" data-v="' + esc(val) + '" style="font:inherit;font-size:' + size + 'px;font-weight:600;cursor:pointer;padding:' + pad + ';border-radius:999px;border:1.5px solid ' + (active ? '#141d33' : '#c9c1ab') + ';background:' + (active ? '#141d33' : 'transparent') + ';color:' + (active ? '#fff' : '#1c2430') + ';">' + esc(label) + '</button>';
    }

    /* pointer to materials that live on a faculty member's page (e.g. IKS on Dr. Bikash's page) */
    function renderSignpost() {
      if (!$('resSignpost')) return;
      var seen = {}, out = '';
      (window.RESOURCES || []).forEach(function (r) {
        if (!r.faculty || !r.course) return;
        var k = r.faculty + '|' + r.course; if (seen[k]) return; seen[k] = 1;
        var p = FD && FD.FACULTY[r.faculty];
        out += '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px 20px;border:1px solid #ddd6c4;border-left:3px solid #b8862e;background:#fbf9f3;padding:14px 18px;margin-bottom:12px;">' +
          '<div><div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:16.5px;line-height:1.3;">' + esc(r.course) + '</div>' +
          '<div style="color:#5b6472;font-size:14px;">Lecture notes, slides and model Q&amp;A are on ' + esc(p ? p.name : 'the faculty member\u2019s page') + '\u2019s page under Teaching.</div></div>' +
          '<a href="faculty-details.html?id=' + esc(r.faculty) + '#materials" style="background:#2f5d58;color:#fff;font-weight:600;font-size:14.5px;text-decoration:none;padding:10px 18px;white-space:nowrap;">Open materials \u203a</a></div>';
      });
      $('resSignpost').innerHTML = out;
    }

    function renderResources() {
      $('resTypeChips').innerHTML = TYPES.map(function (x) {
        var n = x === 'All' ? LIVE.length : LIVE.filter(function (r) { return r.type === x; }).length;
        return chip(x + ' (' + n + ')', state.type === x, 14, '7px 14px', 'type', x);
      }).join('');
      $('resProgChips').innerHTML = PROGS.map(function (x) { return chip(x, state.prog === x, 14, '5px 12px', 'prog', x); }).join('');
      var q = state.q.trim().toLowerCase();
      var shown = ALL.filter(function (r) {
        return (state.type === 'All' || r.type === state.type) && (state.prog === 'All' || r.programme === state.prog) &&
          (!q || [r.title, r.course, r.unit, r.unitTitle, r.type, r.programme, r.semester, r.year].join(' ').toLowerCase().indexOf(q) > -1);
      }).sort(function (a, b) { return (b.added || '').localeCompare(a.added || ''); });
      var res = V.groupsHtml(shown);
      $('resRows').innerHTML = res.html;
      $('resEmpty').hidden = res.groups > 0;
      $('resCount').textContent = 'Showing ' + res.live + ' of ' + LIVE.length + ' resources';
    }
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('button[data-k]');
      if (!b) return;
      state[b.getAttribute('data-k')] = b.getAttribute('data-v');
      renderResources();
    });
    $('resQuery').addEventListener('input', function (e) { state.q = e.target.value; renderResources(); });
    renderSignpost();
    renderResources();
  }

  /* ---------- news & notices ---------- */
  var NT = window.NOTICES || [];
  function noticeCards(group) {
    return NT.filter(function (n) { return n.group === group; }).map(function (n) {
      return '<div style="border:1px solid #ddd6c4;background:#fbf9f3;padding:18px 20px;display:flex;flex-direction:column;">' +
        '<span style="align-self:flex-start;font-weight:700;font-size:14px;color:#2f5d58;background:#e4eeec;padding:2px 9px;border-radius:2px;margin-bottom:10px;">' + esc(n.tag) + '</span>' +
        '<h4 style="font-size:16px;margin:0 0 6px;">' + esc(n.title) + '</h4>' +
        '<p style="color:#5b6472;font-size:14.5px;margin:0 0 10px;">' + esc(n.text) + '</p>' +
        (n.url ? '<a href="' + esc(n.url) + '" target="_blank" rel="noopener" style="color:#2f5d58;font-weight:600;font-size:14.5px;text-decoration:none;margin-top:auto;">' + esc(n.linkText || 'Read more') + ' \u203a</a>' : '') + '</div>';
    }).join('');
  }
  if ($('noticeExams')) $('noticeExams').innerHTML = noticeCards('exam');
  if ($('noticeOpps')) $('noticeOpps').innerHTML = noticeCards('opportunity');

  /* ---------- student clubs ---------- */
  if (!document.getElementById('clubCss')) {
    var cs = document.createElement('style'); cs.id = 'clubCss';
    cs.textContent = '.club-card summary::-webkit-details-marker{display:none;}.club-card[open] .club-chev{transform:rotate(180deg);}';
    document.head.appendChild(cs);
  }
  var CL = window.CLUBS || [];
  if ($('clubsGrid')) {
    var cg = [], cby = {};
    CL.forEach(function (c) { if (!cby[c.group]) { cby[c.group] = []; cg.push(c.group); } cby[c.group].push(c); });
    $('clubsGrid').innerHTML = cg.map(function (g) {
      return '<div style="margin-bottom:26px;"><h3 style="font-size:18px;margin-bottom:12px;padding-bottom:6px;border-bottom:2px solid #b8862e;">' + esc(g) + '</h3>' +
        '<div style="display:grid;grid-template-columns:1fr;gap:12px;align-items:start;">' + cby[g].map(function (c) {
          var imgs = (c.images || []).map(function (im) {
            return '<figure style="margin:0 0 14px;"><a href="' + esc(im.src) + '" target="_blank" rel="noopener"><img src="' + esc(im.src) + '" alt="' + esc(im.alt || c.name) + '" loading="lazy" style="display:block;width:100%;height:auto;border:1px solid #ddd6c4;"></a>' +
              (im.caption ? '<figcaption style="color:#5b6472;font-size:14px;margin-top:6px;">' + esc(im.caption) + '</figcaption>' : '') + '</figure>';
          }).join('');
          var lk = (c.link && c.link.url) ? '<p style="margin:14px 0 0;width:100%;"><a href="' + esc(c.link.url) + '" target="_blank" rel="noopener" style="color:#2f5d58;font-weight:600;font-size:15px;text-decoration:none;">' + esc(c.link.label || 'See more') + ' \u203a</a></p>' : '';
          var body = (c.more || imgs || lk)
            ? '<div style="display:flex;flex-wrap:wrap;gap:20px 28px;align-items:flex-start;margin-top:14px;">' +
              (c.more ? '<div style="flex:1 1 320px;min-width:0;"><p style="color:#1c2430;font-size:15.5px;margin:0;">' + esc(c.more) + '</p></div>' : '') +
              (imgs ? '<div style="flex:1 1 320px;max-width:480px;min-width:0;">' + imgs + '</div>' : '') + lk + '</div>'
            : '<p style="color:#5f6877;font-size:14.5px;margin:12px 0 0;">More details coming soon.</p>';
          return '<details class="club-card" style="border:1px solid #ddd6c4;background:#fbf9f3;">' +
            '<summary style="cursor:pointer;list-style:none;padding:14px 16px;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;">' +
            (c.logo ? '<img src="' + esc(c.logo) + '" alt="' + esc(c.name) + ' club logo" loading="lazy" style="width:56px;height:56px;border-radius:50%;flex-shrink:0;display:block;">' : '') +
            '<span style="flex:1;min-width:0;"><span style="display:block;font-family:Fraunces,Georgia,serif;font-weight:600;font-size:16.5px;line-height:1.3;margin-bottom:4px;">' + esc(c.name) + '</span>' +
            '<span style="display:block;color:#5b6472;font-size:14.5px;">' + esc(c.text) + '</span></span>' +
            '<span class="club-chev" aria-hidden="true" style="color:#8a6016;font-size:14px;flex-shrink:0;padding-top:4px;transition:transform .2s ease;">\u25bc</span></summary>' +
            '<div style="padding:0 18px 4px;border-top:1px solid #ece6d6;">' + body + '</div></details>';
        }).join('') + '</div></div>';
    }).join('');
  }
  var CF = window.CLUBS_FORM || '';
  if ($('clubsRegister') && CF) {
    $('clubsRegister').innerHTML = '<a href="' + esc(CF) + '" target="_blank" rel="noopener" style="display:inline-block;background:#2f5d58;color:#fff;font-weight:600;font-size:15px;text-decoration:none;padding:12px 22px;">Register for a club \u203a</a>';
  }

  /* ---------- achievements: one expandable block per event (newest open, others closed) ---------- */
  var AC = window.ACHIEVEMENTS || [];
  if ($('achGroups')) {
    var LBL = ['Name', 'Category / Batch', 'Result', 'Date'];
    var TH = 'text-align:left;padding:8px 10px 8px 0;border-bottom:2px solid #1c2430;font-size:14px;color:#5b6472;';
    var BTN = 'font:inherit;font-size:14px;font-weight:600;cursor:pointer;padding:6px 16px;border-radius:999px;border:1.5px solid #c9c1ab;background:#fbf9f3;color:#1c2430;';
    var blocks = AC.map(function (g, gi) {
      var n = (g.rows || []).length;
      var imgs = (g.images && g.images.length) ? '<div style="display:flex;flex-wrap:wrap;gap:10px;margin:0 0 14px;">' + g.images.map(function (im) {
        var sz = im.portrait ? 'width:100px;height:140px;object-position:top;' : 'width:140px;height:100px;';
        return '<a href="' + esc(im.src) + '" target="_blank" rel="noopener"><img src="' + esc(im.src) + '" alt="' + esc(im.alt) + '" loading="lazy" style="' + sz + 'object-fit:cover;display:block;border:1px solid #ddd6c4;border-radius:4px;"></a>';
      }).join('') + '</div>' : '';
      var tbl = n ? '<div style="overflow-x:auto;"><table class="ach-table" style="width:100%;border-collapse:collapse;font-size:14.5px;min-width:560px;"><thead><tr>' +
        LBL.map(function (h) { return '<th style="' + TH + '">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
        g.rows.map(function (r) {
          return '<tr style="border-bottom:1px solid #ddd6c4;">' + r.map(function (c, i) {
            return '<td data-label="' + LBL[i] + '" style="padding:8px 10px 8px ' + (i ? '10px' : '0') + ';">' + (i === 0 ? '<strong>' + esc(c) + '</strong>' : esc(c)) + '</td>';
          }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>' : '';
      return '<details class="ach-block"' + (gi === 0 ? ' open' : '') + ' style="border:1px solid #ddd6c4;background:#fbf9f3;margin-bottom:12px;">' +
        '<summary style="cursor:pointer;padding:14px 18px;font-family:Fraunces,Georgia,serif;font-weight:600;font-size:17px;line-height:1.3;color:#1c2430;">' + esc(g.title) +
        (n ? ' <span style="font-family:\'Source Sans 3\',sans-serif;font-weight:600;font-size:14px;color:#5b6472;">(' + n + (n === 1 ? ' entry' : ' entries') + ')</span>' : '') + '</summary>' +
        '<div style="padding:0 18px 16px;">' + (g.note ? '<p style="color:#5b6472;font-size:14px;margin:0 0 12px;">' + esc(g.note) + '</p>' : '') + imgs + tbl + '</div></details>';
    }).join('');
    $('achGroups').innerHTML = (AC.length > 1 ? '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;"><button type="button" data-ach="open" style="' + BTN + '">Expand all</button><button type="button" data-ach="close" style="' + BTN + '">Collapse all</button></div>' : '') + blocks;
    $('achGroups').addEventListener('click', function (e) {
      var b = e.target.closest('button[data-ach]'); if (!b) return;
      var on = b.getAttribute('data-ach') === 'open';
      Array.prototype.forEach.call($('achGroups').querySelectorAll('details.ach-block'), function (d) { d.open = on; });
    });
  }
  if ($('achTable')) $('achTable').innerHTML = '';

  /* ---------- alumni visits (Alumni page) ---------- */
  var AV = window.ALUMNI_VISITS || [];
  if ($('alumniVisits') && AV.length) {
    if (!$('visitCss')) {
      var vs = document.createElement('style'); vs.id = 'visitCss';
      vs.textContent = '.visit-grid{display:grid;grid-template-columns:2fr 1fr;grid-template-rows:1fr 1fr;gap:10px;aspect-ratio:2/1;}' +
        '.visit-grid a:first-child{grid-row:1/3;}.visit-grid a{display:block;overflow:hidden;min-height:0;}' +
        '.visit-grid img{display:block;width:100%;height:100%;object-fit:cover;}' +
        '.visit-many{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;}.visit-many img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;}' +
        '@media (max-width:760px){.visit-grid{grid-template-columns:1fr;grid-template-rows:none;aspect-ratio:auto;}.visit-grid a:first-child{grid-row:auto;}.visit-grid img{height:auto;aspect-ratio:4/3;}}';
      document.head.appendChild(vs);
    }
    $('alumniVisits').innerHTML = AV.map(function (v) {
      var ims = (v.images || []).map(function (im) {
        return '<a href="' + esc(im.src) + '" target="_blank" rel="noopener"><img src="' + esc(im.src) + '" alt="' + esc(im.alt) + '" loading="lazy"></a>';
      }).join('');
      return '<div style="border:1px solid #ddd6c4;border-top:3px solid #b8862e;background:#fbf9f3;padding:22px;margin-bottom:24px;">' +
        '<div style="color:#8a6016;font-weight:600;font-size:14px;margin-bottom:6px;">Our Alumni</div>' +
        '<h3 style="font-size:20px;margin-bottom:4px;">' + esc(v.name) + (v.batch ? ' <span style="font-family:\'Source Sans 3\',sans-serif;font-weight:500;font-size:16px;color:#5b6472;">(' + esc(v.batch) + ')</span>' : '') + '</h3>' +
        '<p style="color:#5b6472;font-size:15px;margin:0 0 16px;">' + esc(v.text || '') + '</p>' +
        '<div class="' + ((v.images || []).length === 3 ? 'visit-grid' : 'visit-many') + '">' + ims + '</div>' +
        '<p style="color:#5f6877;font-size:14px;margin:8px 0 0;">Tap a photo to see it full size.</p></div>';
    }).join('');
  }

  /* ---------- home page: upcoming events (disappear after their date) ---------- */
  if ($('upcoming') && $('upcomingBody')) {
    var td = new Date(), pz = function (n) { return (n < 10 ? '0' : '') + n; };
    var today = td.getFullYear() + '-' + pz(td.getMonth() + 1) + '-' + pz(td.getDate());
    var EV = (window.EVENTS || []).filter(function (e) { return !e.date || e.date >= today; })
      .sort(function (a, b) { return (a.date || '').localeCompare(b.date || ''); });
    if (EV.length) {
      var MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
      $('upcomingBody').innerHTML = EV.map(function (e) {
        var dm = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e.date || '');
        var tile = dm ? '<div aria-hidden="true" style="flex:0 0 auto;width:84px;background:#141d33;color:#d9ab5c;text-align:center;padding:12px 6px 10px;border-bottom:4px solid #b8862e;">' +
          '<div style="font-size:14px;font-weight:700;letter-spacing:0.08em;">' + MON[+dm[2] - 1] + '</div>' +
          '<div style="font-family:Fraunces,Georgia,serif;font-size:38px;font-weight:600;line-height:1.05;color:#fff;">' + (+dm[3]) + '</div>' +
          '<div style="font-size:14px;color:#c7cede;">' + dm[1] + '</div></div>' : '';
        return '<div style="margin-bottom:28px;border:2px solid #b8862e;background:#fff7e3;box-shadow:0 4px 18px rgba(184,134,46,0.18);padding:24px;display:flex;gap:22px;flex-wrap:wrap;align-items:flex-start;">' + tile +
          '<div style="flex:1 1 300px;min-width:0;">' +
          '<span style="display:inline-block;background:#b8862e;color:#1c1404;font-weight:700;font-size:14px;padding:3px 12px;border-radius:2px;margin-bottom:10px;">Upcoming event</span>' +
          '<h2 style="font-size:clamp(26px,3.4vw,36px);margin-bottom:8px;">' + esc(e.title) + '</h2>' +
          (e.talk || e.speaker ? '<p style="font-size:17px;margin:0 0 4px;"><strong>' + esc(e.talk || '') + '</strong>' + (e.speaker ? ' &mdash; ' + esc(e.speaker) : '') + '</p>' : '') +
          (e.affiliation ? '<p style="color:#5b6472;font-size:15px;margin:0 0 4px;">' + esc(e.affiliation) + '</p>' : '') +
          (e.speakers && e.speakers.length ? '<div style="margin:12px 0 14px;"><div style="font-weight:700;font-size:15px;margin-bottom:6px;">Speakers' + (e.speakersNote ? ' <span style="font-weight:500;color:#5b6472;font-size:14px;">(' + esc(e.speakersNote.replace(/\.$/, '')) + ')</span>' : '') + '</div>' +
            '<div style="overflow-x:auto;"><table style="border-collapse:collapse;width:100%;font-size:15px;min-width:520px;background:#fffdf6;"><thead><tr>' +
            ['Speaker', 'Class', 'Roll no.', 'Topic'].map(function (h) { return '<th style="text-align:left;padding:7px 24px 7px 10px;border-bottom:2px solid #b8862e;font-size:14px;color:#5b6472;">' + h + '</th>'; }).join('') + '</tr></thead><tbody>' +
            e.speakers.map(function (k) {
              return '<tr style="border-bottom:1px solid #eadfc2;"><td style="padding:8px 24px 8px 10px;"><strong>' + esc(k.name) + '</strong></td><td style="padding:8px 24px 8px 10px;white-space:nowrap;">' + esc(k.level) + '</td><td style="padding:8px 28px 8px 10px;color:#5b6472;white-space:nowrap;">' + esc(k.roll) + '</td><td style="padding:8px 10px;">' + esc(k.topic) + '</td></tr>';
            }).join('') + '</tbody></table></div></div>' : '') +
          '<p style="color:#1c2430;font-weight:600;font-size:16px;margin:0 0 ' + (e.image ? '18' : '0') + 'px;">' + esc([e.when, e.venue].filter(Boolean).join(' \u00b7 ')) + '</p>' +
          (e.image ? '<a href="' + esc(e.image) + '" target="_blank" rel="noopener" style="display:block;max-width:900px;border:1px solid #ddd6c4;background:#fbf9f3;"><img src="' + esc(e.image) + '" alt="' + esc(e.alt || e.title) + '" style="display:block;width:100%;height:auto;"></a>' +
            '<p style="color:#5f6877;font-size:14px;margin:6px 0 0;">Tap the flyer to see it full size.</p>' : '') +
          '</div></div>';
      }).join('');
      $('upcoming').hidden = false;
    }
  }

  /* ---------- home page: latest achievement + seminar strip ---------- */
  if ($('homeHighlight') && AC.length) {
    var g0 = AC[0], r0 = g0.rows[0] || [], im0 = (g0.images || [])[0];
    $('homeHighlight').innerHTML =
      '<div style="display:flex;flex-wrap:wrap;gap:20px;align-items:center;border:1px solid #ddd6c4;background:#fbf9f3;padding:20px 22px;">' +
      (im0 ? '<a href="student-life.html#achievements"><img src="' + esc(im0.src) + '" alt="' + esc(im0.alt) + '" loading="lazy" style="width:140px;height:100px;object-fit:cover;display:block;border:1px solid #ddd6c4;border-radius:4px;"></a>' : '') +
      '<div style="flex:1;min-width:220px;"><div style="color:#8a6016;font-weight:600;font-size:14px;margin-bottom:4px;">Latest achievement</div>' +
      '<h3 style="font-size:18px;margin-bottom:4px;">' + esc(r0[0] || '') + ' &mdash; ' + esc(r0[2] || '') + '</h3>' +
      '<p style="color:#5b6472;font-size:14.5px;margin:0 0 8px;">' + esc(r0[1] || '') + ' &middot; ' + esc(g0.title) + (g0.rows.length > 1 ? ' (+' + (g0.rows.length - 1) + ' more)' : '') + '</p>' +
      '<a href="student-life.html#achievements" style="color:#2f5d58;font-weight:600;font-size:14.5px;text-decoration:none;">All achievements \u203a</a></div></div>';
  }
  var SF = window.SEMINAR_FORM || '';
  var SFBTN = function (mt) { return '<a href="' + esc(SF) + '" target="_blank" rel="noopener" style="display:inline-block;margin-top:' + mt + 'px;background:#2f5d58;color:#fff;font-weight:600;font-size:14.5px;text-decoration:none;padding:10px 18px;">Register to give a talk \u203a</a>'; };
  if ($('seminarForm') && SF) {
    $('seminarForm').innerHTML = SFBTN(14) + '<p style="color:#5b6472;font-size:14px;margin:8px 0 0;">Want to give a talk? Fill this short Google Form to register for the Friday seminar.</p>';
  }
  if ($('homeSeminar') && SF) {
    $('homeSeminar').innerHTML = '<div style="display:flex;flex-wrap:wrap;gap:12px 24px;align-items:center;justify-content:space-between;border:1px solid #ddd6c4;border-left:3px solid #b8862e;background:#fbf9f3;padding:18px 22px;">' +
      '<div><div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:18px;">Friday Seminar</div>' +
      '<div style="color:#5b6472;font-size:14.5px;">Weekly student seminar. Want to give a talk? Register with the short form.</div></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;">' + SFBTN(0) + '<a href="student-life.html#activities" style="color:#2f5d58;font-weight:600;font-size:14.5px;text-decoration:none;">About seminars \u203a</a></div></div>';
  }

  /* ---------- gallery slideshow ---------- */
  var SL = window.SLIDES || [], idx = 0;
  if ($('slideItems') && SL.length) {
    $('slideItems').innerHTML = SL.map(function (s) {
      return '<div style="flex:0 0 100%;"><img src="' + esc(s.img) + '" alt="' + esc(s.caption) + '" loading="lazy" style="width:100%;height:460px;object-fit:contain;' + (s.objectPosition ? 'object-position:' + esc(s.objectPosition) + ';' : '') + 'background:#fbf9f3;display:block;">' +
        '<div style="padding:12px 16px;font-size:14.5px;color:#5b6472;border-top:1px solid #ddd6c4;">' + esc(s.caption) + '</div></div>';
    }).join('');
    $('slideDots').innerHTML = SL.map(function (s, i) {
      return '<button data-slide="' + i + '" aria-label="Go to slide ' + (i + 1) + '" style="width:9px;height:9px;border-radius:50%;border:none;padding:0;cursor:pointer;"></button>';
    }).join('');
    var show = function (i) {
      idx = (i + SL.length) % SL.length;
      $('slideStrip').style.transform = 'translateX(-' + (idx * 100) + '%)';
      Array.prototype.forEach.call($('slideDots').children, function (d, n) { d.style.background = n === idx ? '#b8862e' : '#ddd6c4'; });
    };
    $('prevSlide').addEventListener('click', function () { show(idx - 1); });
    $('nextSlide').addEventListener('click', function () { show(idx + 1); });
    $('slideDots').addEventListener('click', function (e) { var b = e.target.closest('button[data-slide]'); if (b) show(+b.getAttribute('data-slide')); });
    show(0);
  }
})();

/* Previous year question papers (Resources page): one expandable row per semester, from QUESTION_PAPERS in data.js */
(function () {
  var box = document.getElementById('qpList');
  if (!box) return;
  var esc = function (v) { return String(v == null ? '' : v).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var fbox = document.getElementById('qpFolder');
  if (fbox && window.QUESTION_PAPERS_FOLDER) {
    fbox.innerHTML = '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px 24px;border:1px solid #ddd6c4;border-top:3px solid #b8862e;background:#fbf9f3;padding:20px 22px;">' +
      '<div style="max-width:62ch;"><div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:18px;margin-bottom:4px;">Previous year questions \u2014 Google Drive folder</div>' +
      '<div style="color:#5b6472;font-size:15px;">Question papers of earlier years, collected in one folder. More papers are added from time to time.</div></div>' +
      '<a href="' + esc(window.QUESTION_PAPERS_FOLDER) + '" target="_blank" rel="noopener" style="background:#2f5d58;color:#fff;font-weight:600;font-size:15px;text-decoration:none;padding:11px 20px;white-space:nowrap;">Open the folder \u203a</a></div>';
  }
  var tbox = document.getElementById('tplFolder');
  if (tbox && window.TEMPLATES_FOLDER) {
    tbox.innerHTML = '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px 24px;border:1px solid #ddd6c4;border-top:3px solid #b8862e;background:#fbf9f3;padding:20px 22px;">' +
      '<div style="max-width:62ch;"><div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:18px;margin-bottom:4px;">Templates and formats \u2014 Google Drive folder</div>' +
      '<div style="color:#5b6472;font-size:15px;">Department templates, such as the master\u2019s project or thesis format with title page and certificates.</div></div>' +
      '<a href="' + esc(window.TEMPLATES_FOLDER) + '" target="_blank" rel="noopener" style="background:#2f5d58;color:#fff;font-weight:600;font-size:15px;text-decoration:none;padding:11px 20px;white-space:nowrap;">Open the folder \u203a</a></div>';
  }
  if (!document.getElementById('qpCss')) {
    var st = document.createElement('style'); st.id = 'qpCss';
    st.textContent = '.qp-card summary::-webkit-details-marker{display:none;}.qp-card[open] .qp-chev{transform:rotate(180deg);}';
    document.head.appendChild(st);
  }
  var Q = window.QUESTION_PAPERS || [], order = [], by = {};
  Q.forEach(function (q) { var g = q.group || q.programme || 'Question papers'; if (!by[g]) { by[g] = []; order.push(g); } by[g].push(q); });
  box.innerHTML = order.map(function (g) {
    return '<h3 style="font-size:18px;margin:28px 0 12px;">' + esc(g) + '</h3><div style="display:grid;grid-template-columns:1fr;gap:10px;">' + by[g].map(function (q) {
      var yrs = q.years || [], files = 0;
      yrs.forEach(function (y) { (y.papers || []).forEach(function (p) { if (p.url) files++; }); });
      var body = yrs.map(function (y) {
        var ps = (y.papers || []).filter(function (p) { return p.url; });
        var inner = ps.length ? ps.map(function (p) {
          return '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;padding:8px 0;border-top:1px solid #ece6d6;"><span style="font-size:15px;">' + esc(p.title) + '</span>' +
            '<a href="' + esc(p.url) + '" target="_blank" rel="noopener" style="background:#2f5d58;color:#fff;font-weight:600;font-size:14px;text-decoration:none;padding:7px 16px;white-space:nowrap;">Download \u203a</a></div>';
        }).join('') : '<div style="color:#5f6877;font-size:14.5px;padding:6px 0 0;">Coming soon</div>';
        return '<div style="padding:12px 0 4px;"><div style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:16.5px;margin-bottom:2px;">' + esc(y.year) + '</div>' + inner + '</div>';
      }).join('');
      return '<details class="qp-card" style="border:1px solid #ddd6c4;background:#fbf9f3;"><summary style="cursor:pointer;list-style:none;padding:14px 18px;display:flex;justify-content:space-between;align-items:center;gap:12px;">' +
        '<span><span style="font-family:Fraunces,Georgia,serif;font-weight:600;font-size:17px;">' + esc(q.programme ? q.programme + ' \u2013 ' : '') + esc(q.semester) + '</span> ' +
        '<span style="font-size:14px;font-weight:600;color:#5b6472;">(' + yrs.length + (yrs.length === 1 ? ' year' : ' years') + (files ? ', ' + files + (files === 1 ? ' paper' : ' papers') : '') + ')</span></span>' +
        '<span class="qp-chev" aria-hidden="true" style="color:#8a6016;font-size:14px;flex-shrink:0;transition:transform .2s ease;">\u25bc</span></summary>' +
        '<div style="padding:0 18px 14px;border-top:1px solid #ece6d6;">' + body + '</div></details>';
    }).join('') + '</div>';
  }).join('');
})();
