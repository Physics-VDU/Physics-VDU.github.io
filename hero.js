/* Home page hero: an automatic slideshow of small physics animations drawn on a canvas.
   Scene 1: hydrogen electron probability clouds (1s, 2p, 3d).  Scene 2: photoelectric effect, then a solar cell.
   Add a scene by writing one more function and adding it to SCENES (name, seconds, caption, draw). No libraries needed. */
(function () {
  var cv = document.getElementById('heroCanvas');
  if (!cv || !cv.getContext) return;
  var W = 420, H = 340, ctx = cv.getContext('2d');
  var DPR = Math.min(window.devicePixelRatio || 1, 2);
  cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

  var GOLD = '#d9ab5c', PALE = '#f3dfa6', TEAL = '#6fc3b5', BLUE = '#6ab0ff', ELEC = '#8fd3ff', RED = '#ff7b6b', GREY = '#c7cede';
  function clamp(x, a, b) { return x < a ? a : x > b ? b : x; }
  function smooth(x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); }
  function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

  function text(s, x, y, size, color, alpha, italic) {
    ctx.globalAlpha = alpha; ctx.fillStyle = color;
    ctx.font = (italic ? 'italic ' : '') + size + 'px ' + (italic ? 'Georgia, "Times New Roman", serif' : '"Source Sans 3", Arial, sans-serif');
    ctx.fillText(s, x, y);
  }
  function dot(x, y, r, color, alpha) { ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); }
  function line(pts, color, w, alpha) {
    ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
  }

  /* ---------- Scene 1: hydrogen orbitals, sampled from |psi|^2 ---------- */
  var ORB = (function () {
    var rand = rng(7), N = 3000;
    function gamma(k, scale) { var s = 0; for (var i = 0; i < k; i++) s -= Math.log(1 - rand()); return s * scale; }
    var defs = [
      { label: '1s', k: 3, scale: 0.5, f: function () { return 1; }, fmax: 1, sign: function () { return 1; } },
      { label: '2p', k: 5, scale: 1.0, f: function (c) { return c * c; }, fmax: 1, sign: function (c) { return c >= 0 ? 1 : -1; } },
      { label: '3d', k: 7, scale: 1.5, f: function (c) { var q = 3 * c * c - 1; return q * q; }, fmax: 4, sign: function (c) { return 3 * c * c - 1 >= 0 ? 1 : -1; } }
    ];
    return defs.map(function (d) {
      var pts = [], radii = [];
      while (pts.length < N) {
        var c = 2 * rand() - 1;
        if (rand() * d.fmax > d.f(c)) continue;
        var r = gamma(d.k, d.scale), s = Math.sqrt(1 - c * c), ph = 6.2832 * rand();
        pts.push({ x: r * s * Math.cos(ph), y: r * s * Math.sin(ph), z: r * c, sg: d.sign(c) }); radii.push(r);
      }
      radii.sort(function (a, b) { return a - b; });
      return { label: d.label, pts: pts, scale: 118 / radii[Math.floor(N * 0.97)] };
    });
  })();

  function sceneAtom(t) {
    var spin = t * 0.55, tilt = 0.32, ct = Math.cos(tilt), st = Math.sin(tilt), ca = Math.cos(spin), sa = Math.sin(spin);
    var cx = W / 2, cy = H / 2 + 6, phase = (t / 3) % 3, i, j;
    for (i = 0; i < 3; i++) {
      var d = Math.abs(phase - (i + 0.5)); d = Math.min(d, 3 - d);
      var w = 1 - smooth((d - 0.3) / 0.6);
      if (w < 0.02) continue;
      var o = ORB[i], sc = o.scale;
      for (j = 0; j < o.pts.length; j++) {
        var p = o.pts[j], x1 = p.x * ca - p.y * sa, y1 = p.x * sa + p.y * ca;
        var sx = cx + x1 * sc, sy = cy - (p.z * ct + y1 * st) * sc, dep = (y1 * ct - p.z * st) * sc;
        ctx.globalAlpha = w * (0.3 + 0.55 * clamp((dep + 120) / 240, 0, 1));
        ctx.fillStyle = p.sg > 0 ? '#f0cf85' : '#6fb7e0';
        ctx.fillRect(sx - 1, sy - 1, 2, 2);
      }
      text(o.label, 24, H - 26, 20, PALE, w * 0.9, true);
    }
    dot(cx, cy, 6, GOLD, 0.25); dot(cx, cy, 3, PALE, 1);
    text('i\u0127 \u2202\u03C8/\u2202t = \u0124\u03C8', 24, 40, 22, PALE, 0.55, true);
  }

  /* ---------- Scene 2: photoelectric effect, then a solar cell ---------- */
  function packet(sx, sy, dx, dy, D, head, len, lam, amp, color, alpha) {
    var pts = [], n = 36, nx = -dy, ny = dx, k;
    for (k = 0; k <= n; k++) {
      var u = k / n, s = head - len + u * len;
      if (s < 0 || s > D) continue;
      var a = amp * Math.sin(3.1416 * u) * Math.sin(6.2832 * s / lam);
      pts.push([sx + dx * s + nx * a, sy + dy * s + ny * a]);
    }
    if (pts.length > 1) { line(pts, color, 7, alpha * 0.16); line(pts, color, 2, alpha); }
  }
  var SEA = (function () { var r = rng(3), a = []; for (var i = 0; i < 26; i++) a.push([60 + r() * 300, 262 + r() * 30, r() * 6.28]); return a; })();
  var NSEA = (function () { var r = rng(5), a = []; for (var i = 0; i < 16; i++) a.push([108 + r() * 184, 116 + r() * 38, r() * 6.28]); return a; })();
  var PSEA = (function () { var r = rng(9), a = []; for (var i = 0; i < 10; i++) a.push([108 + r() * 184, 188 + r() * 26, r() * 6.28]); return a; })();

  function photoelectric(tt, A) {
    var DX = 0.45, DY = Math.sqrt(1 - DX * DX), D = 175, SPEED = 210, TRAVEL = D / SPEED, k, e;
    ctx.globalAlpha = A; ctx.fillStyle = '#4a5878'; ctx.fillRect(40, 250, 340, 54);
    ctx.fillStyle = '#9aa7c4'; ctx.fillRect(40, 248, 340, 3);
    var ix, iy;
    for (ix = 56; ix < 380; ix += 32) for (iy = 266; iy < 300; iy += 26) dot(ix, iy, 6, '#8d9bbd', A * 0.5);
    for (k = 0; k < SEA.length; k++) dot(SEA[k][0] + 2 * Math.sin(tt * 3 + SEA[k][2]), SEA[k][1] + 2 * Math.cos(tt * 2.6 + SEA[k][2]), 2.2, ELEC, A * 0.8);
    text('E = h\u03BD \u2212 \u03C6', 24, 40, 22, PALE, A * 0.7, true);
    var blueX = [125, 195, 265], redX = [150, 225, 300];
    for (k = 0; k < 3; k++) {
      var hx = blueX[k], ts = 0.4 + 0.7 * k, ta = ts + TRAVEL, sx = hx - DX * D, sy = 250 - DY * D, h = (tt - ts) * SPEED;
      if (h >= 0 && tt < ta) packet(sx, sy, DX, DY, D, h, 48, 10, 5, BLUE, A);
      e = tt - ta;
      if (e >= 0 && e < 2.2) {
        var ex = hx + 62 * e, ey = 250 - 125 * e;
        line([[hx + 62 * Math.max(e - 0.25, 0), 250 - 125 * Math.max(e - 0.25, 0)], [ex, ey]], ELEC, 1.5, A * 0.5 * (1 - e / 2.2));
        var fa = A * (1 - smooth((e - 1.6) / 0.6)); dot(ex, ey, 8, ELEC, fa * 0.18); dot(ex, ey, 3.4, ELEC, fa);
      }
    }
    for (k = 0; k < 3; k++) {
      var rx = redX[k], rs = 2.7 + 0.6 * k, ra = rs + TRAVEL, rsx = rx - DX * D, rsy = 250 - DY * D, rh = (tt - rs) * SPEED;
      if (rh >= 0 && tt < ra) packet(rsx, rsy, DX, DY, D, rh, 70, 20, 5, RED, A);
      e = tt - ra;
      if (e >= 0 && e < 0.6) { ctx.globalAlpha = A * 0.5 * (1 - e / 0.6); ctx.strokeStyle = RED; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(rx, 250, 4 + 34 * e, 3.1416, 6.2832); ctx.stroke(); }
    }
    if (tt < 2.6) text('blue light: electrons leave the metal', 24, 66, 15, BLUE, A * clamp(1 - (tt - 2.2) / 0.4, 0, 1));
    else text('red light: no electrons, however bright', 24, 66, 15, RED, A * clamp((tt - 2.6) / 0.4, 0, 1));
  }

  var TOPY = 109, BOTY = 222, WX = 70;
  function pathLen(wp) { var s = [0], i; for (i = 1; i < wp.length; i++) s.push(s[i - 1] + Math.hypot(wp[i][0] - wp[i - 1][0], wp[i][1] - wp[i - 1][1])); return s; }
  function along(wp, cum, d) { var i = 1; if (d <= 0) return wp[0]; if (d >= cum[cum.length - 1]) return wp[wp.length - 1]; while (cum[i] < d) i++; var u = (d - cum[i - 1]) / (cum[i] - cum[i - 1]); return [wp[i - 1][0] + u * (wp[i][0] - wp[i - 1][0]), wp[i - 1][1] + u * (wp[i][1] - wp[i - 1][1])]; }

  function solarCell(tt, A) {
    var k, lampGlow = 0;
    ctx.globalAlpha = A; ctx.fillStyle = '#1d4468'; ctx.fillRect(100, 110, 200, 50);
    ctx.fillStyle = '#2d2f4a'; ctx.fillRect(100, 160, 200, 24);
    ctx.fillStyle = '#5a2f40'; ctx.fillRect(100, 184, 200, 36);
    ctx.fillStyle = GOLD; ctx.fillRect(100, 106, 200, 3); ctx.fillRect(100, 220, 200, 3);
    for (k = 0; k < NSEA.length; k++) dot(NSEA[k][0] + 2 * Math.sin(tt * 3 + NSEA[k][2]), NSEA[k][1] + 2 * Math.cos(tt * 2.4 + NSEA[k][2]), 2.2, ELEC, A * 0.75);
    for (k = 0; k < PSEA.length; k++) { ctx.globalAlpha = A * 0.75; ctx.strokeStyle = RED; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.arc(PSEA[k][0] + 1.5 * Math.sin(tt * 2 + PSEA[k][2]), PSEA[k][1], 2.8, 0, 6.2832); ctx.stroke(); }
    for (k = 0; k < 7; k++) {
      var fx = 112 + 29 * k;
      line([[fx - 3, 164], [fx + 3, 164]], GREY, 1.2, A * 0.65); line([[fx, 161], [fx, 167]], GREY, 1.2, A * 0.65);   /* fixed donor ions (+) */
      line([[fx - 3, 180], [fx + 3, 180]], GREY, 1.2, A * 0.65);                                                          /* fixed acceptor ions (-) */
    }
    for (k = 0; k < 3; k++) line([[150 + 50 * k, 168], [150 + 50 * k, 177], [147 + 50 * k, 174], [150 + 50 * k, 177], [153 + 50 * k, 174]], GREY, 1.2, A * 0.6);
    text('n', 108, 146, 16, GREY, A * 0.9); text('p', 108, 212, 16, GREY, A * 0.9); text('field', 306, 178, 14, GREY, A * 0.8);
    line([[100, TOPY], [WX, TOPY], [WX, 150]], '#8a94ad', 2, A); line([[WX, 174], [WX, BOTY], [100, BOTY]], '#8a94ad', 2, A);
    text('h\u03BD \u2265 Eg', 24, 40, 22, PALE, A * 0.7, true);
    var SP = 190, e;
    for (k = 0; k < 2; k++) {
      var px = 190 + 50 * k, py = 172, sx0 = 336, sy0 = 44, ddx = px - sx0, ddy = py - sy0, D = Math.hypot(ddx, ddy), ux = ddx / D, uy = ddy / D;
      var ts = 0.3 + 1.1 * k, ta = ts + D / 270, h = (tt - ts) * 270;
      if (h >= 0 && tt < ta) packet(sx0, sy0, ux, uy, D, h, 56, 14, 5, PALE, A);
      e = tt - ta;
      if (e < 0) continue;
      var wp = [[px, py], [px, TOPY - 1], [WX, TOPY - 1], [WX, BOTY], [px, BOTY], [px, 207]], cum = pathLen(wp), L = cum[cum.length - 1], dist = SP * e;
      var hole = [px, py + 35 * smooth(e / 0.9)], el = along(wp, cum, dist), done = dist >= L;
      if (!done) {
        dot(el[0], el[1], 8, ELEC, A * 0.18); dot(el[0], el[1], 3.6, ELEC, A); dot(hole[0], hole[1], 3.6, '#0f1830', A);
        ctx.globalAlpha = A; ctx.strokeStyle = RED; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.arc(hole[0], hole[1], 3.6, 0, 6.2832); ctx.stroke();
        if (Math.abs(el[0] - WX) < 1 && el[1] > 146 && el[1] < 178) lampGlow = 1;
      } else {
        var f = (dist - L) / SP;
        if (f < 0.5) { ctx.globalAlpha = A * (1 - f / 0.5); ctx.strokeStyle = PALE; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(px, 207, 4 + 22 * f, 0, 6.2832); ctx.stroke(); }
      }
    }
    dot(WX, 162, 20, PALE, A * lampGlow * 0.18); dot(WX, 162, 13, PALE, A * lampGlow * 0.5);
    ctx.globalAlpha = A; ctx.strokeStyle = GREY; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(WX, 162, 12, 0, 6.2832); ctx.stroke();
    line([[WX - 8, 154], [WX + 8, 170]], GREY, 1.5, A); line([[WX + 8, 154], [WX - 8, 170]], GREY, 1.5, A);
    text('light bulb', 22, 246, 14, GREY, A * 0.85);
  }

  function sceneLight(t) {
    var X = 0.5;
    if (t < 5) photoelectric(t, t > 5 - X ? clamp((5 - t) / X, 0, 1) : 1);
    else solarCell(t - 5, t - 5 < X ? clamp((t - 5) / X, 0, 1) : (t > 10 - X ? clamp((10 - t) / X, 0, 1) : 1));
  }

  /* ---------- Scene 3: optical fibre (Snell's law, total internal reflection). Index contrast exaggerated for clarity ---------- */
  var FX0 = 40, FX1 = 380, CT = 144, CB = 196;
  function trail(wp, head, len, color, alpha) {
    var cum = pathLen(wp), L = cum[cum.length - 1], i, n = 14, a, b;
    for (i = 0; i < n; i++) {
      var s0 = head - len * (1 - i / n), s1 = head - len * (1 - (i + 1) / n);
      if (s1 < 0 || s0 > L) continue;
      a = along(wp, cum, clamp(s0, 0, L)); b = along(wp, cum, clamp(s1, 0, L));
      line([a, b], color, 3.2, alpha * (i + 1) / n);
    }
    if (head >= 0 && head <= L) { var h = along(wp, cum, head); dot(h[0], h[1], 8, color, alpha * 0.2); dot(h[0], h[1], 3.2, '#ffffff', alpha); }
  }
  function fibre(tt, A) {
    var guided = tt >= 4.6, k;
    ctx.globalAlpha = A; ctx.fillStyle = '#1f3558'; ctx.fillRect(FX0, 104, FX1 - FX0, 132);
    ctx.fillStyle = '#2d6a96'; ctx.globalAlpha = A * 0.6; ctx.fillRect(FX0, CT, FX1 - FX0, CB - CT);
    line([[FX0, CT], [FX1, CT]], GOLD, 1.2, A * 0.6); line([[FX0, CB], [FX1, CB]], GOLD, 1.2, A * 0.6);
    line([[FX0, 104], [FX1, 104]], GREY, 1.2, A * 0.35); line([[FX0, 236], [FX1, 236]], GREY, 1.2, A * 0.35);
    text('n\u2081 sin \u03B8\u2081 = n\u2082 sin \u03B8\u2082', 24, 40, 22, PALE, A * 0.7, true);
    text('core  n\u2081 = 1.50', 46, 262, 14, GREY, A * 0.9); text('cladding  n\u2082 = 1.40', 46, 282, 14, GREY, A * 0.9);
    text('critical angle  \u03B8c = 69\u00B0', 230, 262, 14, GREY, A * 0.9); text('sin \u03B8c = n\u2082 / n\u2081', 230, 282, 14, GREY, A * 0.9);
    if (!guided) {
      var a1 = 35 * 0.017453, bx = FX0 + (CB - 150) / Math.tan(a1), by = CB;
      var rx = bx + 40 / Math.tan(28.6 * 0.017453), ry = 236;
      var inc = [[FX0, 150], [bx, by]], out = [[bx, by], [rx, ry]], refl = [[bx, by], [bx + (CB - CT) / Math.tan(a1), CT]];
      for (k = 0; k < 3; k++) {
        var ts = 0.2 + 1.3 * k, h = (tt - ts) * 120, L1 = Math.hypot(bx - FX0, by - 150);
        trail(inc, h, 46, '#bfe6ff', A);
        if (h > L1) { var f = clamp((h - L1) / 130, 0, 1); trail(out, h - L1, 46, '#bfe6ff', A * 0.75 * (1 - f)); trail(refl, h - L1, 30, '#bfe6ff', A * 0.22 * (1 - f)); }
      }
      line([[bx, by - 16], [bx, by + 16]], GREY, 1, A * 0.5);
      text('\u03B8 < \u03B8c: most of the light escapes', 24, 66, 15, RED, A * clamp(1 - (tt - 4.2) / 0.4, 0, 1));
    } else {
      var a2 = 16 * 0.017453, t2 = Math.tan(a2), x1 = FX0 + (CB - 158) / t2, x2 = x1 + (CB - CT) / t2, yEnd = CT + (FX1 - x2) * t2;
      var wp = [[FX0, 158], [x1, CB], [x2, CT], [FX1, yEnd]], tl = pathLen(wp)[3];
      for (k = 0; k < 3; k++) trail(wp, (tt - 4.6 - 0.15 - 1.0 * k) * 120, 46, '#bfe6ff', A);
      line([[x1, CB - 16], [x1, CB + 16]], GREY, 1, A * 0.5); line([[x2, CT - 16], [x2, CT + 16]], GREY, 1, A * 0.5);
      text('\u03B8 > \u03B8c: total internal reflection', 24, 66, 15, TEAL, A * clamp((tt - 4.6) / 0.4, 0, 1));
    }
  }
  function sceneFibre(t) { fibre(t, t > 4.2 && t < 4.6 ? clamp(Math.abs(t - 4.4) / 0.2, 0, 1) : 1); }

  /* ---------- Scene 4: an electromagnetic wave (Maxwell's equations) ---------- */
  function sceneEM(t) {
    var AX = 232, X0 = 40, X1 = 380, lam = 150, sp = 70, i;
    line([[X0, AX], [X1, AX]], GREY, 1, 0.35);
    var ef = [], bf = [];
    for (i = 0; i <= 68; i++) {
      var x = X0 + i * 5, ph = 6.2832 * ((x - X0) / lam - t * sp / lam), env = smooth((x - X0) / 40) * smooth((X1 - x) / 40), v = Math.sin(ph) * env;
      ef.push([x, AX - 52 * v]); bf.push([x - 22 * v, AX + 20 * v]);
      if (i % 2 === 0 && Math.abs(v) > 0.05) { line([[x, AX], [x, AX - 52 * v]], GOLD, 1.2, 0.45); line([[x, AX], [x - 22 * v, AX + 20 * v]], BLUE, 1.2, 0.45); }
    }
    line(ef, GOLD, 2.4, 1); line(bf, BLUE, 2.4, 1);
    text('E', 392, AX - 44, 18, GOLD, 1, true); text('B', 392, AX + 38, 18, BLUE, 1, true);
    var eq = ['\u2207\u00B7E = \u03C1 / \u03B5\u2080', '\u2207\u00B7B = 0', '\u2207\u00D7E = \u2212\u2202B/\u2202t', '\u2207\u00D7B = \u03BC\u2080J + \u03BC\u2080\u03B5\u2080 \u2202E/\u2202t'];
    for (i = 0; i < 4; i++) text(eq[i], 24, 36 + 24 * i, 18, PALE, 0.62, true);
    text('c = 1 / \u221A(\u03BC\u2080\u03B5\u2080)', 236, 304, 20, PALE, 0.7, true);
  }

  var SCENES = [
    { name: 'Atom', sec: 9, still: 1.5, draw: sceneAtom, caption: 'Hydrogen atom: probability clouds of the 1s, 2p and 3d electron states (sizes not to scale). Gold and blue mark the two signs of the wave function.' },
    { name: 'Light and matter', sec: 10, still: 3.2, draw: sceneLight, caption: 'Photoelectric effect: only light with enough energy per photon frees electrons. Inside a solar cell the same idea drives a current.' },
    { name: 'Optical fibre', sec: 10, still: 7.0, draw: sceneFibre, caption: 'Optical fibre: light that meets the core boundary at more than the critical angle is totally reflected and stays in the fibre. The index difference is exaggerated.' },
    { name: 'Light as a wave', sec: 9, still: 2.0, draw: sceneEM, caption: 'Light is an electromagnetic wave: Maxwell\u2019s equations show that changing electric and magnetic fields sustain each other as they travel at the speed of light.' }
  ];

  /* ---------- player ---------- */
  var cap = document.getElementById('heroCaption'), dots = document.getElementById('heroDots'), pauseBtn = document.getElementById('heroPause');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cur = 0, t0 = 0, paused = false, last = 0, FADE = 0.5, bs = [];
  function frame(sc, t) {
    var A = 1;
    if (t < FADE) A = t / FADE; else if (t > sc.sec - FADE) A = (sc.sec - t) / FADE;
    cv.style.opacity = A.toFixed(3);   /* scenes cross-fade by the canvas opacity */
    ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H);
    ctx.save(); sc.draw(t); ctx.restore();
  }
  function show(i) {
    cur = (i + SCENES.length) % SCENES.length; t0 = 0;
    if (cap) cap.textContent = SCENES[cur].caption;
    bs.forEach(function (b, j) { b.setAttribute('aria-current', j === cur ? 'true' : 'false'); b.style.background = j === cur ? GOLD : 'transparent'; });
    if (reduce) { ctx.clearRect(0, 0, W, H); ctx.save(); SCENES[cur].draw(SCENES[cur].still); ctx.restore(); }
  }
  if (dots) SCENES.forEach(function (s, i) {
    var b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Show animation ' + (i + 1) + ': ' + s.name);
    b.style.cssText = 'width:14px;height:14px;border-radius:50%;border:1.5px solid #d9ab5c;padding:0;cursor:pointer;background:transparent;';
    b.addEventListener('click', function () { show(i); }); dots.appendChild(b); bs.push(b);
  });
  if (pauseBtn) {
    if (reduce) pauseBtn.style.display = 'none';
    pauseBtn.addEventListener('click', function () { paused = !paused; pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false'); pauseBtn.textContent = paused ? 'Play' : 'Pause'; });
  }
  function tick(now) {
    var dt = last ? Math.min((now - last) / 1000, 0.05) : 0; last = now;
    if (!paused) { t0 += dt; if (t0 >= SCENES[cur].sec) show(cur + 1); }
    frame(SCENES[cur], t0);
    window.requestAnimationFrame(tick);
  }
  cv.setAttribute('role', 'img'); cv.setAttribute('aria-describedby', 'heroCaption'); cv.setAttribute('aria-label', 'Animated physics illustration');
  show(0);
  if (!reduce) window.requestAnimationFrame(tick);
  if (window.HERO_DEBUG) { window.HERO_DEBUG.frame = function (i, t) { ctx.clearRect(0, 0, W, H); frame(SCENES[i], t); }; window.HERO_DEBUG.scenes = SCENES; }
})();
