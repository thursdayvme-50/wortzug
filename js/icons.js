/* All pictures are drawn in code: one ink line, one small palette. */
(function () {
  var K = '#16302e', R = '#d0413a', B = '#2f6db5', G = '#2e9a5b', Y = '#f7b500', W = '#ffffff', S = '#9fc9d6', N = '#8d6748', P = '#f3a6a0', D = '#4a5b63', L = '#d9e3e4';
  function p(d, f, w) { return '<path d="' + d + '" fill="' + (f || 'none') + '" stroke="' + K + '" stroke-width="' + (w === undefined ? 2.4 : w) + '" stroke-linejoin="round" stroke-linecap="round"/>'; }
  function c(x, y, r, f, w) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (f || 'none') + '" stroke="' + K + '" stroke-width="' + (w === undefined ? 2.4 : w) + '"/>'; }
  function e(x, y, a, b, f, w) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + a + '" ry="' + b + '" fill="' + (f || 'none') + '" stroke="' + K + '" stroke-width="' + (w === undefined ? 2.4 : w) + '"/>'; }
  function r(x, y, w, h, q, f, s) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + q + '" fill="' + (f || 'none') + '" stroke="' + K + '" stroke-width="' + (s === undefined ? 2.4 : s) + '"/>'; }
  function eye(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="1.9" fill="' + K + '"/>'; }
  function rot(a, x, y, s) { return '<g transform="rotate(' + a + ' ' + x + ' ' + y + ')">' + s + '</g>'; }
  function ring(n, f) { var o = '', i; for (i = 0; i < n; i++) o += f(i * 360 / n); return o; }
  var amb = r(6, 20, 36, 26, 3, W) + p('M42 27h9l8 10v9H42z', W) + p('M45 30h5l5 7H45z', S) + p('M24 26v13M17.500 32.500h13', 'none', 5).replace(new RegExp(K, 'g'), R) + r(26, 14, 9, 6, 2, B) + c(18, 47, 6, D) + c(47, 47, 6, D);
  var fridge = r(17, 6, 30, 52, 4, S) + p('M17 25h30') + p('M23 13v6M23 31v10', 'none', 3);
  var I = {
    handschuh: p('M22 46V32c-7 1-13-6-12-12 1-5 7-5 9 0l3 4V16c0-9 24-9 24 0v30z', R) + r(19, 45, 30, 12, 4, W) + p('M27 48v6M34 48v6M41 48v6', 'none', 2),
    eisbaer: e(34, 38, 21, 13, W) + p('M20 48v9h7v-7M42 49v8h7V44', W) + c(15, 27, 10, W) + c(9, 18, 3.500, W) + c(20, 17, 3.500, W) + eye(12, 25) + eye(18, 25) + e(13, 31, 3, 2, K),
    erdbeere: p('M32 58C16 50 9 36 13 25c4-8 14-6 19-3 5-3 15-5 19 3 4 11-3 25-19 33z', R) + p('M32 23c-7 2-13-1-14-6 5-2 9-1 11 1l3-10 3 10c2-2 6-3 11-1-1 5-7 8-14 6z', G) + '<g fill="' + Y + '"><circle cx="23" cy="33" r="1.800"/><circle cx="33" cy="32" r="1.800"/><circle cx="42" cy="34" r="1.800"/><circle cx="28" cy="42" r="1.800"/><circle cx="37" cy="43" r="1.800"/><circle cx="32" cy="50" r="1.800"/></g>',
    flugzeug: rot(-18, 32, 32, p('M6 22l8-2 6 8h-9z', B) + p('M8 30c10-5 34-6 45-2 6 2 6 7 0 9-11 4-34 3-45-2z', W) + p('M26 34l-6 17h7l13-16z', B) + p('M27 27l-4-11h6l10 10z', B) + p('M44 28h6', 'none', 3)),
    stinktier: p('M40 44c16 2 20-14 13-24-5-8-16-6-15 1 1 5 6 5 5 12z', D) + p('M44 40c8-1 9-11 5-17', 'none', 4).replace(new RegExp(K, 'g'), W) + e(28, 42, 17, 11, D) + p('M14 38c8-7 20-7 28 0', 'none', 5).replace(new RegExp(K, 'g'), W) + p('M18 51v6h6v-5M34 51v6h6v-8', D) + c(13, 35, 9, D) + p('M13 26v8', 'none', 4).replace(new RegExp(K, 'g'), W) + '<circle cx="9.500" cy="35" r="1.900" fill="#fff"/><circle cx="4.500" cy="38" r="2.200" fill="' + P + '"/>',
    kuehlschrank: fridge,
    schildkroete: p('M12 47l-5 7h9M44 47l4 7h-9', G) + c(54, 34, 7, G) + eye(56, 32) + p('M8 45c0-34 42-34 42 0z', N) + p('M20 45l4-12h12l4 12M24 33l-7-7M36 33l5-8', 'none', 2) + p('M5 45h47'),
    waschbaer: p('M14 20l-3-11 11 5M50 20l3-11-11 5', D) + e(32, 33, 22, 20, '#a9b5b8') + p('M10 32c6-8 16-6 20 0-2 8-14 10-20 0zM54 32c-6-8-16-6-20 0 2 8 14 10 20 0z', D) + '<circle cx="21" cy="33" r="2.600" fill="#fff"/><circle cx="43" cy="33" r="2.600" fill="#fff"/>' + e(32, 44, 8, 7, W) + e(32, 41, 3, 2.200, K),
    spielzeug: r(8, 34, 20, 20, 2, R) + r(32, 34, 20, 20, 2, B) + r(20, 12, 20, 20, 2, Y) + p('M25 27l5-10 5 10zM14 44h8M18 40v8', 'none', 2.200) + c(42, 44, 5, W),
    handtuch: p('M6 14h52', 'none', 4) + p('M15 14h34v40H15z', S) + p('M15 42h34M15 47h34', 'none', 2) + p('M19 54v4M26 54v4M32 54v4M38 54v4M45 54v4', 'none', 2),
    gluehbirne: p('M24 44c0-8-10-12-10-23a18 18 0 0 1 36 0c0 11-10 15-10 23z', Y) + p('M27 43l-3-17 8 5 8-5-3 17', 'none', 2) + r(24, 44, 16, 10, 3, L) + p('M24 49h16M29 58h6'),
    seehund: p('M8 50c8-2 12-6 14-16C24 20 30 10 41 10c10 0 14 8 12 16-3 14-6 26-22 28-8 1-16 0-23-4z', '#a9b5b8') + p('M8 50l-4-8M8 50l-4 6M30 44c4 2 5 8 1 13', 'none') + eye(42, 20) + eye(50, 21) + e(47, 26, 2.800, 2, K) + p('M40 28l-8 1M40 30l-7 3', 'none', 1.500),
    seeigel: ring(18, function (a) { return rot(a, 32, 34, p('M32 18V7', 'none', 2.800)); }) + c(32, 34, 17, '#6d4b86') + ring(6, function (a) { return rot(a, 32, 34, '<circle cx="32" cy="25" r="1.800" fill="#fff"/>'); }) + '<circle cx="32" cy="34" r="2.500" fill="#fff"/>',
    seestern: p('M32 6c4 0 6 14 9 17s17 1 18 5-11 10-12 14 6 15 2 17-12-7-17-7-13 9-17 7 3-13 2-17S4 32 5 28s15-2 18-5 5-17 9-17z', '#ef7f45') + '<g fill="#fff"><circle cx="32" cy="16" r="1.700"/><circle cx="32" cy="24" r="1.700"/><circle cx="22" cy="30" r="1.700"/><circle cx="42" cy="30" r="1.700"/><circle cx="25" cy="43" r="1.700"/><circle cx="39" cy="43" r="1.700"/></g>' + eye(28, 33) + eye(36, 33),
    feuerzeug: r(20, 30, 24, 28, 4, R) + r(20, 23, 24, 9, 1, L) + c(39, 23, 4, D) + p('M28 21c-6-6 1-9 1-17 7 5 9 13 4 17z', Y) + p('M27 38v12', 'none', 2.200),
    schlagzeug: p('M10 24l-3 32M54 24l3 32', 'none', 2.200) + e(10, 20, 9, 3, Y) + e(54, 20, 9, 3, Y) + r(16, 22, 14, 11, 2, R) + r(34, 22, 14, 11, 2, R) + c(32, 44, 14, R) + c(32, 44, 10, W) + p('M20 8l10 12M44 8L34 20', 'none', 2.600),
    werkzeug: rot(45, 32, 32, r(28, 24, 8, 34, 3, N) + p('M20 10h22c4 0 7 4 7 9H36v6h-8v-6h-8z', L)) + rot(-45, 32, 32, r(29, 6, 6, 30, 2, L) + r(27, 34, 10, 24, 4, B)),
    waschmaschine: r(11, 7, 42, 50, 4, W) + p('M11 19h42') + c(32, 38, 13, S) + p('M21 40c4-4 7 4 11 0s7 3 11 0', B, 2) + c(46, 13, 2.600, R, 2) + r(16, 10.500, 13, 5, 1, L, 2),
    staubsauger: p('M36 38C30 10 14 8 12 28l-3 22', 'none', 4) + p('M3 57l2-8h9l3 8z', D) + p('M28 50c0-16 30-18 30 0z', R) + c(35, 52, 6, D) + c(52, 52, 5, D) + p('M42 40h8', 'none', 3),
    sonnenblume: p('M32 34v26M32 50c-6-6-12-4-14-2 4 6 9 6 14 4', G) + ring(12, function (a) { return rot(a, 32, 23, e(32, 9, 4, 7, Y, 2)); }) + c(32, 23, 9.500, N),
    sonnenbrille: p('M4 24h56', 'none', 3.400) + p('M6 24h22v8c0 14-22 14-22 0zM36 24h22v8c0 14-22 14-22 0z', D) + '<path d="M11 28l7 9M41 28l7 9" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>',
    loewenzahn: p('M32 34c-1 10 1 16-1 26', 'none', 3) + p('M31 60C16 60 12 50 8 48c10-3 18 2 23 12z', G) + ring(14, function (a) { return rot(a, 32, 22, p('M32 20V8', 'none', 1.500) + '<circle cx="32" cy="6.500" r="2.800" fill="#fff" stroke="' + K + '" stroke-width="1.400"/>'); }) + c(32, 22, 4, N),
    taschenlampe: rot(-35, 32, 32, '<path d="M46 22l18-9v38l-18-9z" fill="' + Y + '" opacity=".75"/>' + r(4, 26, 28, 12, 3, D) + p('M32 25l12-6v26l-12-6z', R) + r(14, 23, 8, 4, 2, Y, 2)),
    krankenwagen: amb,
    ameisenbaer: p('M44 36c10-10 18-4 17 14-6-6-12-6-16-4z', D) + e(34, 38, 15, 10, N) + p('M24 46v11h6v-8M40 46v11h6V44', N) + p('M26 32c-8-4-14 2-23 13 10-1 18-1 22-3z', N) + p('M28 30l12 14', 'none', 5) + eye(18, 37) + p('M21 31l1-6 4 5', N, 2) + p('M3 45l-1 8', 'none', 1.800).replace(new RegExp(K, 'g'), R),
    riesenrad: p('M32 30L18 59M32 30l14 29M12 59h40', 'none', 3) + c(32, 28, 20) + ring(8, function (a) { return p('M32 28l' + (20 * Math.sin(a * Math.PI / 180)).toFixed(1) + ' ' + (-20 * Math.cos(a * Math.PI / 180)).toFixed(1), 'none', 1.500); }) + ring(8, function (a) { var x = 32 + 20 * Math.sin(a * Math.PI / 180), y = 28 - 20 * Math.cos(a * Math.PI / 180); return r(x - 4, y - 3, 8, 7, 2, [R, Y, B, G][(a / 45) % 4], 1.800); }) + c(32, 28, 3.500, W),
    brillenschlange: p('M26 44c-14 0-16 14 4 14h18c10 0 8-10 0-10H30', G) + p('M32 50c4-8 14-10 14-24C46 14 40 6 32 6s-14 8-14 20c0 12 8 14 14 24z', G) + '<path d="M22 27h20" stroke="' + K + '" stroke-width="2"/>' + c(26, 28, 4.500, W, 2) + c(38, 28, 4.500, W, 2) + eye(29, 14) + eye(35, 14) + '<path d="M32 19v4l-2 2m2-2l2 2" stroke="' + R + '" stroke-width="1.600" fill="none"/>',
    handschuhfach: p('M4 24c10-8 46-8 56 0v10H4z', D) + r(12, 32, 40, 22, 4, N) + r(27, 35, 10, 4, 2, L, 2) + p('M27 50v-5c-3 0-4-4-1-4l2 1c0-3 8-3 8 0v8z', R, 2),
    werkzeugkasten: p('M22 24v-9h20v9', 'none', 4) + r(6, 24, 52, 30, 4, R) + p('M6 36h52') + r(27, 32, 10, 9, 2, Y),
    kuehlschranktuer: r(8, 6, 26, 52, 3, W) + p('M8 24h26M12 33h18M12 44h18', 'none', 2) + p('M34 6l22 7v52l-22-7z', S) + p('M50 30v10', 'none', 3.200),
    regenschirmstaender: rot(14, 40, 40, p('M40 50V8c0-6 8-6 8 0', 'none', 3) + p('M36 46l4-32 4 32z', B)) + rot(-12, 24, 40, p('M24 50V10c0-6-8-6-8 0', 'none', 3) + p('M20 46l4-30 4 30z', R)) + p('M14 34h36l-4 25H18z', L) + p('M16 42h32M17 50h30', 'none', 2),
    krankenwagenfahrer: p('M10 60c0-16 44-16 44 0z', R) + p('M27 48h10l-5 8z', W) + c(32, 30, 13, '#f1c7a5') + p('M17 24c0-18 30-18 30 0z', W) + p('M15 24h34') + p('M32 11v9M27.500 15.500h9', 'none', 3).replace(new RegExp(K, 'g'), R) + eye(27, 30) + eye(37, 30) + p('M28 36c2 2 6 2 8 0', 'none', 2),
    spielzeugladen: r(9, 24, 46, 34, 1, W) + p('M5 24l5-13h44l5 13z', R) + p('M5 24c0 7 9 7 9 0 0 7 9 7 9 0 0 7 9 7 9 0 0 7 9 7 9 0 0 7 9 7 9 0 0 7 9 7 9 0', W, 2) + r(37, 36, 12, 22, 1, B) + r(14, 36, 18, 14, 1, S) + c(20, 45, 4, Y, 1.800) + r(25, 41, 5, 8, 1, R, 1.800),
    boss: p('M8 60c0-18 48-18 48 0z', B) + p('M27 47h10l-5 9z', W) + c(32, 31, 13, '#f1c7a5') + p('M20 36c2 14 22 14 24 0-6 4-18 4-24 0z', W) + p('M16 24c-2-16 34-16 32 0z', W) + p('M15 22h34v6H15z', K) + c(32, 17, 3, Y, 1.600) + eye(27, 32) + eye(37, 32) + '<circle cx="16" cy="55" r="1.800" fill="' + Y + '"/><circle cx="48" cy="55" r="1.800" fill="' + Y + '"/>'
  };
  window.icon = function (id) { return '<svg viewBox="0 0 64 66" aria-hidden="true">' + (I[id] || '') + '</svg>'; };
  var coats = [B, R, G, '#6d4b86', '#ef7f45', D], skins = ['#f1c7a5', '#d9a07a', '#a8714f', '#f5d6bb'];
  window.person = function (seed) {
    var h = seed % 4, o = r(19, 34, 10, 12, 2, skins[(seed * 3 + 1) % 4]) + p('M8 60c0-20 32-20 32 0z', coats[seed % 6]) + c(24, 27, 11, skins[(seed * 3 + 1) % 4]);
    if (h === 0) o += p('M10 22h28M14 22c0-14 20-14 20 0z', Y);
    if (h === 1) o += p('M13 27c-3-20 25-20 22 0-4-8-16-9-22 0z', K);
    if (h === 2) o += p('M14 21c0-13 20-13 20 0z', R) + c(24, 9, 3, W);
    if (h === 3) o += p('M12 34c-4-26 28-26 24 0l-3-10c-6 1-12-1-15-3z', N);
    return '<svg viewBox="0 0 48 60" aria-hidden="true">' + o + eye(20, 28) + eye(28, 28) + p('M21 33c2 1.500 4 1.500 6 0', 'none', 1.800) + '</svg>';
  };
  /* City silhouettes, viewBox 0 0 400 120, base line at 120. */
  var CITY = [
    'M0 120V84h26v-14h22v14h18V62h8V40h-22v-6h60v6H80v22h8v22h30V70l14-14 14 14v14h30V58h8V30l5-18 5 18v28h8v26h26V74h36v-8h24v18h20V60h8V38h-24v-6h62v6h-30v22h8v24h26v-12h20v48z',
    'M0 120V78h30V66h26v12h20V60h34v24h26V74h22V52c-9-3-9-17 0-20V4h4v28c9 3 9 17 0 20v32h28V68h40v10h16V58h30v18h20V64h14v-6h40v6h14v56z',
    'M0 120V80l16-14 16 14V72l18-16 18 16v10l14-12 14 12V60h6l10-22 10 22h6v18l16-14 16 14V66l20-18 20 18v14l14-12 14 12V62h8c0-16 28-16 28 0h8v18l16-14 16 14V72l18-16 18 16v10l16-14 14 12v40z',
    'M0 120V92l40-8 50-22V38h-4v-8h6v4h6v-4h6v4h6v-4h6v8h-4v20h34V48l16-16 16 16v10h40V22h-4v-8h6v4h6v-4h6v4h6v-4h6v8h-4v40l50 14 70 14 40 4v24z',
    'M0 120V88h40V74l14-12 14 12v14h30V52h4c-6-12 4-16 8-24 4 8 14 12 8 24h4v14h40V52h4c-6-12 4-16 8-24 4 8 14 12 8 24h4v36h36V72l16-14 16 14v16h40V70h24v18h34v32z'
  ];
  window.city = function (i) { return '<svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="' + CITY[i % 5] + ' M0 120V94h400v26z"/></svg>'; };
}());
