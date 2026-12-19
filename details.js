/* Faculty details page: reads ?id=... and shows that person from facultyData.js */
(function () {
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var FD = window.FACULTY_DATA, id = new URLSearchParams(location.search).get('id');
  var p = FD && FD.FACULTY[id];
  if (!p) { document.getElementById('notFound').hidden = false; return; }
  document.title = p.name + ' - Department of Physics, VDU';

  var ICON = 'width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" style="flex-shrink:0;"';
  var A = 'display:inline-flex;align-items:center;gap:6px;text-decoration:none;font-size:14px;';
  var phone = p.phone ? '<p style="font-size:14px;margin:2px 0 8px;"><a href="tel:+91' + esc(p.phone) + '" style="' + A + '"><svg viewBox="0 0 24 24" ' + ICON + '><path d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.5 2.3.8 3.6.8.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.7 21 3 13.3 3 4c0-.6.4-1 1-1h3c.6 0 1 .4 1 1 0 1.3.3 2.5.8 3.6.2.3.1.7-.2 1L6.6 10.8z"></path></svg><span>+91-' + esc(p.phone) + '</span></a></p>' : '';
  var emails = (p.emails || []).map(function (e) { return '<a href="mailto:' + esc(e) + '" style="' + A + '"><svg viewBox="0 0 24 24" ' + ICON + '><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="M4 7l8 6 8-6"></path></svg><span>' + esc(e) + '</span></a>'; }).join('');
  var links = (p.links || []).map(function (l) {
    var icon = /scholar/i.test(l.label) ? '<svg viewBox="0 0 24 24" ' + ICON + '><path d="M12 4L3 9l9 5 7.5-4.2V15"></path><path d="M7 11.5V16c0 1.4 2.2 3 5 3s5-1.6 5-3v-4.5"></path></svg>'
      : /researchgate/i.test(l.label) ? '<svg viewBox="0 0 24 24" ' + ICON + '><circle cx="6" cy="7" r="2.3"></circle><circle cx="18" cy="7" r="2.3"></circle><circle cx="12" cy="17" r="2.3"></circle><path d="M7.7 8.7L10.5 15M16.3 8.7L13.5 15M8.3 7h7.4"></path></svg>' : '';
    return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener" style="' + A + '">' + icon + '<span>' + esc(l.label.replace(' profile', '').replace(' (personal website)', '')) + '</span></a>';
  }).join('');
  var avatar = p.avatarSrc
    ? '<img src="' + esc(p.avatarSrc) + '" alt="' + esc(p.name) + '" style="width:100%;height:100%;object-fit:cover;object-position:top;">'
    : '<span>' + esc(p.initials) + '</span>';

  var head = '<div style="display:flex;gap:24px;align-items:flex-start;flex-wrap:wrap;background:#fbf9f3;border:1px solid #ddd6c4;border-top:3px solid #b8862e;padding:24px;margin-bottom:32px;">' +
    '<div style="width:96px;height:96px;border-radius:50%;flex:0 0 auto;background:#d9ab5c;color:#fff;display:flex;align-items:center;justify-content:center;font-family:Fraunces,Georgia,serif;font-size:32px;font-weight:600;overflow:hidden;">' + avatar + '</div>' +
    '<div><h1 style="font-size:26px;margin-bottom:4px;">' + esc(p.name) + '</h1>' +
    '<div style="color:#8a6016;font-weight:600;font-size:15px;margin-bottom:6px;">' + esc(p.role) + '</div>' +
    (p.spec ? '<p style="color:#5b6472;font-size:14.5px;margin:0 0 4px;">' + esc(p.spec) + '</p>' : '') +
    phone + '<div style="display:flex;flex-direction:column;gap:6px;">' + emails + links + '</div></div></div>';

  var secs = Object.assign({}, p.sections || {});
  var open = {};

  /* Teaching Materials: study resources in data.js that carry this person's id ("faculty": id) */
  var V = window.VDU, subOpen = {}, subs = [];
  if (V) {
    var mine = V.allResources().filter(function (r) { return r.faculty === id; });
    var PG = [['msc', 'M.Sc.', /^m\.?\s?sc/i], ['bsc', 'B.Sc. (Hons)', /^b\.?\s?sc/i]];
    var left = mine.slice();
    PG.forEach(function (g) {
      var part = left.filter(function (r) { return g[2].test(r.programme || ''); });
      left = left.filter(function (r) { return part.indexOf(r) < 0; });
      var m = V.groupsHtml(part);
      subs.push({ key: g[0], label: g[1], html: m.html, live: m.live });
    });
    if (left.length) { var mo = V.groupsHtml(left); if (mo.live) subs.push({ key: 'other', label: 'Other courses', html: mo.html, live: mo.live }); }
  } else {
    subs = [{ key: 'msc', label: 'M.Sc.', html: '', live: 0 }, { key: 'bsc', label: 'B.Sc. (Hons)', html: '', live: 0 }];
  }
  /* support staff teach nothing, so they get no notes section - except lab staff who run practicals (Paresh): "Laboratory Notes" */
  var LAB_NOTES = { 'paresh-samal': true };
  var isSupport = ((FD.ORDER && FD.ORDER.support) || []).indexOf(id) >= 0;
  var NOTES_LABEL = LAB_NOTES[id] ? 'Laboratory Notes' : 'Lecture Notes';
  if (!isSupport || LAB_NOTES[id]) secs.materials = '__MATERIALS__';   /* filled by materialsHtml() */
  function materialsHtml() {
    return subs.map(function (u) {
      var on = (u.key in subOpen) ? subOpen[u.key] : u.live > 0;
      return '<details data-sub="' + u.key + '"' + (on ? ' open' : '') + ' style="border:1px solid #ddd6c4;background:#fbf9f3;margin-bottom:10px;">' +
        '<summary style="cursor:pointer;padding:12px 16px;font-family:Fraunces,Georgia,serif;font-weight:600;font-size:16.5px;color:#1c2430;">' + esc(u.label) +
        ' <span style="font-family:\'Source Sans 3\',sans-serif;font-weight:600;font-size:14px;color:#5b6472;">(' + u.live + (u.live === 1 ? ' file' : ' files') + ')</span></summary>' +
        '<div style="padding:4px 16px 14px;">' + (u.live ? u.html : '<p style="color:#5f6877;margin:8px 0 0;">' + NOTES_LABEL + ' will be added soon.</p>') + '</div></details>';
    }).join('');
  }
  /* Project Students: one section with two expandable parts - M.Sc. project students (PROJECTS) and B.Sc. internship students (INTERNSHIPS), both in data.js */
  var TH = 'text-align:left;padding:6px 10px 6px 0;border-bottom:2px solid #1c2430;font-size:14px;color:#5b6472;';
  function studentGroups(list, titleHead) {
    var count = 0;
    var html = (list || []).map(function (g) {
      var st = (g.students || []).filter(function (s) { return s.guide === id; });
      if (!st.length) return '';
      count += st.length;
      return '<p style="margin:10px 0;color:#5b6472;font-size:14.5px;">' + esc(g.title) + (g.batch ? ' \u00b7 ' + esc(g.batch) : '') + ' \u2014 ' + st.length + (st.length === 1 ? ' student' : ' students') + '</p>' +
        '<table style="border-collapse:collapse;width:100%;font-size:15px;min-width:460px;"><thead><tr>' +
        '<th style="' + TH + '">Student</th><th style="' + TH + 'padding-right:32px;">Roll no.</th><th style="' + TH + '">' + titleHead + '</th></tr></thead><tbody>' +
        st.map(function (s) {
          return '<tr style="border-bottom:1px solid #ddd6c4;"><td style="padding:8px 10px 8px 0;"><strong>' + esc(s.name) + '</strong></td><td style="padding:8px 32px 8px 0;color:#5b6472;white-space:nowrap;">' + (s.roll ? esc(s.roll) : '\u2014') + '</td>' +
            '<td style="padding:8px 0;">' + (s.title ? esc(s.title) : '<span style="color:#5f6877;">To be announced</span>') + '</td></tr>';
        }).join('') + '</tbody></table>';
    }).join('');
    return { html: html, count: count };
  }
  var stuSubs = [
    { key: 'proj-msc', label: 'M.Sc. Project Students', empty: 'No M.Sc. project students assigned yet.', g: studentGroups(window.PROJECTS, 'Project title') },
    { key: 'proj-bsc', label: 'B.Sc. Internship Students', empty: 'No B.Sc. internship students assigned yet.', g: studentGroups(window.INTERNSHIPS, 'Internship title') }
  ];
  var isHss = ((FD.ORDER && FD.ORDER.hss) || []).indexOf(id) >= 0;   /* school teachers guide no project students */
  if ((!isSupport && !isHss) || stuSubs[0].g.count || stuSubs[1].g.count) secs.students = '__STUDENTS__';   /* faculty always get the section, so the space is ready */
  function studentsHtml() {
    return stuSubs.map(function (u) {
      var on = (u.key in subOpen) ? subOpen[u.key] : u.g.count > 0;
      return '<details data-sub="' + u.key + '"' + (on ? ' open' : '') + ' style="border:1px solid #ddd6c4;background:#fbf9f3;margin-bottom:10px;">' +
        '<summary style="cursor:pointer;padding:12px 16px;font-family:Fraunces,Georgia,serif;font-weight:600;font-size:16.5px;color:#1c2430;">' + esc(u.label) +
        ' <span style="font-family:\'Source Sans 3\',sans-serif;font-weight:600;font-size:14px;color:#5b6472;">(' + u.g.count + ')</span></summary>' +
        '<div style="padding:4px 16px 14px;">' + (u.g.count ? u.g.html : '<p style="color:#5f6877;margin:8px 0 0;">' + u.empty + '</p>') + '</div></details>';
    }).join('');
  }
  /* Undergraduate guidance (UG_GUIDANCE in data.js): internships, seminar preparation, mini projects guided by this person; hidden when there are none */
  var ugRows = (window.UG_GUIDANCE || []).filter(function (r) { return r.guide === id; });
  if (ugRows.length) {
    secs.ugGuidance = '<table style="border-collapse:collapse;width:100%;font-size:15px;min-width:520px;"><thead><tr>' +
      '<th style="' + TH + '">Student</th><th style="' + TH + '">Roll no.</th><th style="' + TH + '">Type</th><th style="' + TH + '">Topic</th><th style="' + TH + '">Year</th></tr></thead><tbody>' +
      ugRows.map(function (r) {
        return '<tr style="border-bottom:1px solid #ddd6c4;"><td style="padding:8px 10px 8px 0;"><strong>' + esc(r.student) + '</strong></td><td style="padding:8px 32px 8px 0;color:#5b6472;white-space:nowrap;">' + esc(r.roll) + '</td>' +
          '<td style="padding:8px 10px 8px 0;">' + esc(r.type) + '</td><td style="padding:8px 10px 8px 0;">' + esc(r.title) + '</td><td style="padding:8px 0;color:#5b6472;white-space:nowrap;">' + esc(r.year) + '</td></tr>';
      }).join('') + '</tbody></table>';
  }
   /* own key: 'projects' already holds the teacher's research projects */
  var ORDER = FD.SECTION_ORDER.slice();
  var ti = -1; ORDER.forEach(function (s, i) { if (s[0] === 'teaching') ti = i; });
  var ri = -1; ORDER.forEach(function (s, i) { if (s[0] === 'research') ri = i; });
  ORDER.splice(ri + 1, 0, ['ugGuidance', 'Undergraduate Guidance']);
  ORDER.splice(ri + 1, 0, ['students', 'Project Students']);   /* right after Area of Research, like a research group */
  ti = -1; ORDER.forEach(function (s, i) { if (s[0] === 'teaching') ti = i; });
  ORDER.splice(ti < 0 ? ORDER.length : ti + 1, 0, ['materials', NOTES_LABEL]);
  if (location.hash === '#materials') open.materials = true;
  function sections() {
    return ORDER.filter(function (s) { return secs[s[0]]; }).map(function (s) {
      var k = s[0], on = !!open[k];
      return '<div style="border-bottom:1px solid #ddd6c4;">' +
        '<button data-k="' + k + '" aria-expanded="' + on + '" style="width:100%;background:none;border:none;text-align:left;cursor:pointer;padding:16px 4px;display:flex;justify-content:space-between;align-items:center;font-family:Fraunces,Georgia,serif;font-size:18px;font-weight:600;color:#1c2430;">' +
        '<span>' + esc(s[1]) + '</span><span style="color:#8a6016;font-size:14px;transform:rotate(' + (on ? 180 : 0) + 'deg);transition:transform .2s ease;">\u25bc</span></button>' +
        '<div class="acc-body" style="max-height:' + (on ? '9000px' : '0') + ';padding:0 4px;font-size:15px;"><div style="padding-bottom:18px;">' + (k === 'materials' ? materialsHtml() : k === 'students' ? studentsHtml() : secs[k]) + '</div></div></div>';
    }).join('');
  }
  var box = document.getElementById('person');
  function draw() { box.innerHTML = head + sections(); }
  box.addEventListener('toggle', function (e) { var d = e.target, k = d.getAttribute && d.getAttribute('data-sub'); if (k) subOpen[k] = d.open; }, true);
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-k]'); if (!b) return;
    open[b.getAttribute('data-k')] = !open[b.getAttribute('data-k')]; draw();
  });
  draw();
  if (location.hash === '#materials') {
    var mb = box.querySelector('button[data-k="materials"]');
    if (mb) setTimeout(function () { mb.scrollIntoView({ block: 'start' }); }, 50);
  }
})();
