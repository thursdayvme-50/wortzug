(function () {
  'use strict';
  var CFG = window.WZ_CONFIG || {}, P = window.PARTS, T = window.TARGETS, H = window.HIDDEN, LV = window.LEVELS;
  var app = document.getElementById('app'), lang = CFG.lang || 'zh', sound = true;
  if (CFG.switchLang && /[?&]lang=en/.test(location.search)) lang = 'en';
  var ART = { m: 'der', f: 'die', n: 'das', '-': '' }, COL = { m: '#2f6db5', f: '#d0413a', n: '#2e9a5b' };

  var STR = {
    title: ['德语拼词列车', 'Word Train'],
    pitch: ['德国人管手套叫“手的鞋”，管灯泡叫“发光的梨”。把车厢接起来，送乘客上路！', 'Germans call a glove a “hand shoe” and a light bulb a “glow pear”. Couple the cars and get everyone moving!'],
    endless: ['无尽模式', 'Endless'], book: ['单词本', 'Word book'], best: ['最高分', 'Best'],
    score: ['分', 'points'], combo: ['连击', 'combo'], drop: ['点下面的车厢，从左往右接', 'Tap cars below to couple them'],
    ready: ['点车厢拼词，再点车头发车', 'Couple cars, then tap an engine'],
    h1: ['手套是“手 + 鞋”。先点“手”这节车厢。', 'A glove is “hand + shoe”. Tap “hand” first.'], h2: ['再点“鞋”。', 'Now tap “shoe”.'], h3: ['“鞋”是蓝色的，所以点蓝色车头 der 发车。', '“Schuh” is blue, so tap the blue engine, der.'],
    few: ['至少要接两节车厢。', 'Couple at least two cars first.'],
    order: ['顺序反了。德语里最后一节才是“本体”，前面的只是修饰。', 'Wrong order. The last car is the thing itself; the others describe it.'],
    unknown: ['这趟车的词典里没有这个词，换一节试试。', 'That is not in this train’s dictionary. Try another car.'],
    loco: ['最后一节是 {a} {w}，要挂{c}车头。', 'The last car is {a} {w}, so it needs the {c} engine.'],
    m: ['蓝色', 'blue'], f: ['红色', 'red'], n: ['绿色', 'green'],
    secret: ['隐藏词！', 'Secret word!'], again2: ['这个隐藏词本局已经拼过了。', 'You already found that secret word this round.'],
    missed: ['乘客等不及，走了。', 'A passenger gave up waiting.'],
    win: ['到站！', 'Arrived!'], lose: ['晚点太久了', 'Too many delays'], loseP: ['三位乘客没等到车。多用几次就熟了，再试一次吧。', 'Three passengers left without their train. Try again, the words will stick.'],
    over: ['收车！', 'End of the line'], next: ['下一站', 'Next stop'], retry: ['再来一局', 'Play again'], home: ['回到线路图', 'Route map'],
    pause: ['暂停', 'Paused'], go: ['继续游戏', 'Resume'], learned: ['这一局拼出的词', 'Words you built'],
    finish: ['全线通车！你拼出了德语里著名的超长词。', 'You reached the end and built one of the most famous long words in German.'],
    found: ['已收集', 'Collected'], hiddenQ: ['还没拼出来', 'Not built yet'], hiddenS: ['隐藏词，拼出来才会显示', 'Secret word: build it to reveal it'],
    endlessName: ['无尽', 'Endless'], endTip: ['乘客会越来越急，看你能送走多少位。', 'Passengers get less patient. How many can you serve?'],
    mute: ['声音开关', 'Sound on or off'], close: ['关闭', 'Close'], say: ['听发音', 'Hear it']
  };
  function t(k) { return STR[k][lang === 'en' ? 1 : 0]; }
  function gl(id) { return P[id][lang === 'en' ? 4 : 3]; }
  function mean(w) { return w[lang === 'en' ? 2 : 1]; }

  /* ---------- words ---------- */
  var DICT = {};
  Object.keys(T).forEach(function (k) { DICT[T[k][0].join('+')] = { id: k, w: T[k], hidden: false }; });
  Object.keys(H).forEach(function (k) { DICT[H[k][0].join('+')] = { id: k, w: H[k], hidden: true }; });
  /* soft hyphens at the joints, so a very long word breaks where a German would break it */
  function soft(ids) { return ids.map(function (id, i) { var x = (i < ids.length - 1 ? P[id][1] : P[id][0]).replace('-', ''); return i ? x.toLowerCase() : x; }).join('\u00ad'); }
  function spell(ids) {
    var s = ids.map(function (id, i) { return (i < ids.length - 1 ? P[id][1] : P[id][0]).toLowerCase().replace('-', ''); }).join('');
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  function gender(ids) { return P[ids[ids.length - 1]][2]; }
  function literal(ids) { return ids.map(gl).join(' + '); }

  /* ---------- saved progress (memory first, storage is a bonus) ---------- */
  var save = { stars: [0, 0, 0, 0, 0], best: 0, seen: {} };
  try { var raw = localStorage.getItem('wortzug'); if (raw) { var o = JSON.parse(raw); if (o && o.stars && o.seen) save = o; } } catch (e) { /* first visit */ }
  function store() { try { localStorage.setItem('wortzug', JSON.stringify(save)); } catch (e) { /* memory only */ } }

  /* ---------- sound: everything is synthesised ---------- */
  var ac = null;
  function tone(f, d, type, vol, when, to) {
    if (!sound) return;
    try {
      if (!ac) { var A = window.AudioContext || window.webkitAudioContext; if (!A) return; ac = new A(); }
      if (ac.state === 'suspended') ac.resume();
      var at = ac.currentTime + (when || 0), o = ac.createOscillator(), g = ac.createGain();
      o.type = type || 'sine'; o.frequency.setValueAtTime(f, at); if (to) o.frequency.exponentialRampToValueAtTime(to, at + d);
      g.gain.setValueAtTime(vol || 0.12, at); g.gain.exponentialRampToValueAtTime(0.0001, at + d);
      o.connect(g); g.connect(ac.destination); o.start(at); o.stop(at + d + 0.02);
    } catch (e) { /* silent */ }
  }
  var sfx = {
    couple: function () { tone(190, 0.07, 'square', 0.05); tone(95, 0.12, 'triangle', 0.16, 0.03); },
    off: function () { tone(150, 0.08, 'triangle', 0.1); },
    bad: function () { tone(180, 0.22, 'sawtooth', 0.05, 0, 110); },
    go: function (n) { [587, 740, 880].forEach(function (f) { tone(f * (1 + Math.min(n, 6) * 0.03), 0.42, 'triangle', 0.07); }); var i; for (i = 0; i < 6; i++) tone(90, 0.07, 'square', 0.04, 0.25 + i * 0.11); },
    secret: function () { [660, 880, 1100, 1320].forEach(function (f, i) { tone(f, 0.2, 'triangle', 0.09, i * 0.08); }); },
    miss: function () { tone(330, 0.3, 'triangle', 0.1, 0, 165); },
    win: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.35, 'triangle', 0.1, i * 0.13); }); }
  };

  /* ---------- small helpers ---------- */
  function el(tag, cls, html) { var n = document.createElement(tag); if (cls) n.className = cls; if (html !== undefined) n.innerHTML = html; return n; }
  function btn(cls, html, fn, label) { var b = el('button', cls, html); b.type = 'button'; if (label) b.setAttribute('aria-label', label); b.addEventListener('click', fn); return b; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
  function stars(n) { return '★★★'.slice(0, n) + '<i>' + '★★★'.slice(n) + '</i>'; }
  function locoSvg(g) {
    var c = COL[g] || '#6b5f55', k = '#16302e';
    return '<svg viewBox="0 0 64 60" aria-hidden="true"><g stroke="' + k + '" stroke-width="3" stroke-linejoin="round"><path d="M14 22V8h9v14" fill="#4a5b63"/><rect x="6" y="20" width="36" height="24" rx="8" fill="' + c + '"/><path d="M36 44V8h24v36z" fill="' + c + '"/><path d="M33 8h30" stroke-width="5" stroke-linecap="round"/><rect x="43" y="15" width="11" height="12" rx="2" fill="#fff"/><path d="M4 44h58v5H4z" fill="#f7b500"/><path d="M4 49l-3 6h9" fill="#4a5b63"/><circle cx="17" cy="51" r="7" fill="#d9e3e4"/><circle cx="34" cy="51" r="7" fill="#d9e3e4"/><circle cx="52" cy="51" r="7" fill="#d9e3e4"/><circle cx="9" cy="31" r="3" fill="#fff"/></g></svg>';
  }
  var SPEAK = '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l6 5V4L8 9z" fill="currentColor"/><path d="M17 8c2 2 2 6 0 8M19.500 5.500c4 4 4 9 0 13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var MUTE = '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l6 5V4L8 9z" fill="currentColor"/><path d="M17 9l5 6M22 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var PAUSE = '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z" fill="currentColor"/></svg>';
  function carHtml(id, form, link) {
    var g = P[id][2], txt = form || P[id][0];
    return (link || '') + (ART[g] ? '<span class="art de">' + ART[g] + '</span>' : '') + '<span class="de">' + txt + '</span><small>' + gl(id) + '</small>';
  }
  function carCls(id) { var g = P[id][2], n = P[id][0].length; return 'car ' + (g === '-' ? 'x' : g) + (n > 10 ? ' xlong' : n > 7 ? ' long' : ''); }

  /* speech: optional, only where the browser already has a German voice */
  function voice() { try { return CFG.switchLang && window.speechSynthesis ? speechSynthesis.getVoices().filter(function (v) { return /^de/i.test(v.lang); })[0] : null; } catch (e) { return null; } }
  function say(word) { var v = voice(); if (!v) return; var u = new SpeechSynthesisUtterance(word); u.voice = v; u.lang = 'de-DE'; u.rate = 0.85; speechSynthesis.cancel(); speechSynthesis.speak(u); }

  /* ---------- home ---------- */
  function home() {
    S = null; app.innerHTML = '';
    document.title = t('title');
    var v = el('div', 'view home'), top = el('div', 'top');
    top.appendChild(el('div', 'city', window.city(0)));
    var inner = el('div'); inner.style.position = 'relative';
    inner.innerHTML = '<div class="sign"><h1>' + t('title') + '</h1><div class="de">Wortzug</div></div><p class="pitch">' + t('pitch') + '</p>';
    top.appendChild(inner); v.appendChild(top);
    var bot = el('div', 'bottom'), li = el('div', 'lines');
    LV.forEach(function (L, i) {
      var open = i === 0 || save.stars[i - 1] > 0 || save.stars[i] > 0;
      var b = btn('stop' + (open ? '' : ' lock') + (open && !save.stars[i] ? ' now' : '') + (i === LV.length - 1 ? ' end' : ''),
        '<b>' + (lang === 'en' ? L.de : L.zh) + '</b><span class="de">' + (lang === 'en' ? '' : L.de) + '</span><span class="stars">' + (open ? stars(save.stars[i]) : '') + '</span>', function () { start(i); });
      if (!open) b.disabled = true;
      li.appendChild(b);
    });
    bot.appendChild(li);
    var row = el('div', 'row');
    row.appendChild(btn('btn', t('endless') + (save.best ? ' ' + save.best : ''), function () { start(-1); }));
    row.appendChild(btn('btn alt', t('book'), book));
    bot.appendChild(row); v.appendChild(bot);
    var demo = el('div', 'demo track'); demo.style.background = 'none';
    demo.innerHTML = '<div class="train" style="justify-content:center"><div class="loco">' + locoSvg('m') + '</div><div class="' + carCls('hand') + '"><i></i>' + carHtml('hand') + '</div><div class="' + carCls('schuh') + '"><i></i>' + carHtml('schuh') + '</div></div>';
    v.appendChild(demo);
    if (CFG.switchLang) v.appendChild(btn('corner', lang === 'en' ? '中文' : 'EN', function () { lang = lang === 'en' ? 'zh' : 'en'; document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN'; home(); }));
    app.appendChild(v);
  }

  /* ---------- word book ---------- */
  function book() {
    app.innerHTML = '';
    var all = Object.keys(T).map(function (k) { return [k, T[k], false]; }).concat(Object.keys(H).map(function (k) { return [k, H[k], true]; }));
    var got = all.filter(function (a) { return save.seen[a[0]]; }).length;
    var v = el('div', 'view book'), hd = el('header', '', '<h2>' + t('book') + '</h2><p>' + t('found') + ' ' + got + ' / ' + all.length + '</p>'), g = el('div', 'grid');
    hd.appendChild(btn('corner', '✕', home, t('close'))); v.appendChild(hd);
    var hasVoice = !!voice();
    all.sort(function (a, b) { return (save.seen[b[0]] ? 1 : 0) - (save.seen[a[0]] ? 1 : 0); }).forEach(function (a) {
      var w = a[1], ids = w[0], seen = save.seen[a[0]], ge = gender(ids), n = el('div', 'entry');
      if (seen) {
        n.innerHTML = '<div class="pic' + (a[2] ? ' q' : '') + '">' + (a[2] ? '★' : window.icon(a[0])) + '</div><div><span class="de t' + ge + '">' + ART[ge] + ' ' + soft(ids) + '</span><small>' + mean(w) + (lang === 'en' ? ' = ' : '：') + literal(ids) + '</small></div>';
        if (hasVoice) n.appendChild(btn('say', SPEAK, function () { say(ART[ge] + ' ' + spell(ids)); }, t('say')));
      } else n.innerHTML = '<div class="pic q">?</div><div><small>' + (a[2] ? t('hiddenS') : mean(w) + (lang === 'en' ? ': ' : '，') + t('hiddenQ')) + '</small></div>';
      g.appendChild(n);
    });
    v.appendChild(g); app.appendChild(v);
  }

  /* ---------- play ---------- */
  var S = null, D = {}, uid = 0;
  function start(i) {
    var end = i < 0, L = end ? { zh: STR.endlessName[0], de: STR.endlessName[1], active: 2, patience: 52, slots: 8, tipZh: STR.endTip[0], tipEn: STR.endTip[1] } : LV[i];
    var keys = Object.keys(T).filter(function (k) { return k !== 'boss'; });
    S = { i: i, end: end, L: L, queue: end ? shuffle(keys) : L.orders.slice(), keys: keys, orders: [], yard: [], train: [], score: 0, combo: 0, hearts: 3, errs: 0, served: 0, words: [], secrets: {}, busy: 0, paused: false, over: false, step: i === 0 && !save.stars[0] ? 1 : 0, last: 0, msg: 0 };
    build(); fill(); render(); say2(t('ready'), ''); tip(lang === 'en' ? L.tipEn : L.tipZh); hint();
    requestAnimationFrame(tick);
  }
  function build() {
    app.innerHTML = '';
    var v = el('div', 'view'), L = S.L, hud = el('div', 'hud');
    D = { v: v };
    hud.appendChild(el('div', 'sign', lang === 'en' ? L.de : L.zh));
    D.sc = el('div', 'sc de'); hud.appendChild(D.sc); D.he = el('div', 'hearts'); hud.appendChild(D.he);
    var m = btn('ib', sound ? SPEAK : MUTE, function () { sound = !sound; m.innerHTML = sound ? SPEAK : MUTE; }, t('mute')); hud.appendChild(m);
    hud.appendChild(btn('ib', PAUSE, pause, t('pause')));
    v.appendChild(hud);
    var sc = el('div', 'scene s' + (S.end ? 5 : S.i)); sc.appendChild(el('div', 'city', window.city(S.end ? 1 : S.i))); sc.appendChild(el('div', 'platform'));
    D.tip = el('div', 'tip', '<span>' + (lang === 'en' ? L.tipEn : L.tipZh) + '</span>'); sc.appendChild(D.tip);
    D.or = el('div', 'orders'); sc.appendChild(D.or); v.appendChild(sc);
    D.wo = el('div', 'word'); D.wo.setAttribute('role', 'status'); v.appendChild(D.wo);
    D.tr = el('div', 'track'); v.appendChild(D.tr);
    D.ya = el('div', 'yard' + (L.slots === 6 ? ' three' : '')); v.appendChild(D.ya);
    var de = el('div', 'depot'); D.lo = {};
    ['m', 'f', 'n'].forEach(function (g) { D.lo[g] = btn('', locoSvg(g) + '<span class="de">' + ART[g] + '</span>', function () { depart(g); }, ART[g]); de.appendChild(D.lo[g]); });
    v.appendChild(de); app.appendChild(v);
  }
  function active() { return S.orders.filter(function (o) { return !o.done; }); }
  function fill() {
    var L = S.L, cap = L.active;
    if (S.queue[0] === 'boss' || active().some(function (o) { return o.id === 'boss'; })) cap = 1;
    while (active().length < cap) {
      if (!S.queue.length) { if (S.end) S.queue = shuffle(S.keys); else break; }
      if (S.queue[0] === 'boss' && active().length) break;
      var id = S.queue.shift(), pt = L.patience;
      if (S.end) pt = Math.max(24, 54 - S.served * 1.2) + (T[id][0].length > 2 ? 10 : 0);
      if (id === 'boss') pt = 150;
      var o = { id: id, max: pt, left: pt, n: uid++, done: false }; S.orders.push(o); addOrder(o);
    }
    stock();
  }
  /* The yard always holds every car the waiting passengers need; the rest are decoys. */
  function stock() {
    var need = {}, slots = S.L.slots, have = {};
    active().forEach(function (o) { var c = {}; T[o.id][0].forEach(function (p) { c[p] = (c[p] || 0) + 1; }); Object.keys(c).forEach(function (p) { need[p] = (need[p] || 0) + c[p]; }); });
    S.yard.forEach(function (c) { have[c.p] = (have[c.p] || 0) + 1; });
    var miss = []; Object.keys(need).forEach(function (p) { for (var k = have[p] || 0; k < need[p]; k++) miss.push(p); });
    var spare = {}; Object.keys(have).forEach(function (p) { spare[p] = have[p] - (need[p] || 0); });
    while (S.yard.length + miss.length > slots) {
      var at = -1, j; for (j = 0; j < S.yard.length; j++) if (spare[S.yard[j].p] > 0 && S.train.indexOf(S.yard[j]) < 0) { at = j; break; }
      if (at < 0) break;
      spare[S.yard[at].p]--; S.yard.splice(at, 1);
    }
    miss.forEach(function (p) { put(p); });
    var pool = [], lv = S.end ? S.keys : S.L.orders.filter(function (k) { return k !== 'boss'; });
    lv.forEach(function (k) { pool = pool.concat(T[k][0]); });
    if (S.end || S.i > 1) Object.keys(H).forEach(function (k) { var ids = H[k][0]; if (ids.some(function (p) { return pool.indexOf(p) >= 0; })) pool = pool.concat(ids); });
    pool = shuffle(pool);
    while (S.yard.length < slots && pool.length) { var q = pool.pop(); if (!S.yard.some(function (c) { return c.p === q; })) put(q); }
  }
  function put(p) { var c = { p: p, n: uid++ }; S.yard.splice(Math.floor(Math.random() * (S.yard.length + 1)), 0, c); }

  function addOrder(o) {
    var w = T[o.id], n = el('div', 'order', '<div class="p">' + window.person(o.n) + '</div><div class="t">' + window.icon(o.id) + '<b>' + mean(w) + '</b>' + (o.max ? '<div class="bar"><i></i></div>' : '') + '</div>');
    o.el = n; o.bar = n.querySelector('.bar i'); D.or.appendChild(n);
  }
  function render() {
    D.sc.innerHTML = S.score + ' <small>' + (S.combo > 1 ? t('combo') + ' ×' + S.combo : t('score')) + '</small>';
    D.he.innerHTML = '♥♥♥'.slice(0, S.hearts) + '<i>' + '♥♥♥'.slice(S.hearts) + '</i>';
    D.ya.innerHTML = '';
    S.yard.forEach(function (c) {
      var b = btn(carCls(c.p) + (S.train.indexOf(c) >= 0 ? ' out' : ''), carHtml(c.p), function () { couple(c); }); c.el = b; D.ya.appendChild(b);
    });
    var tr = el('div', 'train'), ids = S.train.map(function (c) { return c.p; });
    tr.innerHTML = '<div class="loco">' + locoSvg('') + '</div>';
    if (!ids.length) tr.appendChild(el('div', 'ghost', t('drop')));
    S.train.forEach(function (c, k) {
      var last = k === ids.length - 1, base = P[c.p][0].replace('-', ''), f = P[c.p][1], txt = last ? P[c.p][0] : (f.length > base.length && f.indexOf(base) === 0 ? base + '<em>' + f.slice(base.length) + '</em>' : f.charAt(0).toUpperCase() + f.slice(1));
      var b = btn(carCls(c.p), carHtml(c.p, txt, '<i></i>'), function () { uncouple(c); }); if (!last || !S.fresh) b.style.animation = 'none'; tr.appendChild(b);
    });
    if (active().some(function (o) { return o.id === 'boss'; })) D.tip.classList.add('gone'); /* the long name needs the room */
    S.fresh = false; D.tr.innerHTML = ''; D.tr.appendChild(tr); D.train = tr; D.tr.scrollLeft = 9999;
    if (ids.length) say2(soft(ids), literal(ids));
  }
  function say2(a, b, cls) { D.wo.className = 'word ' + (cls || ''); D.wo.innerHTML = '<span class="de"></span><small></small>'; D.wo.firstChild.textContent = a; D.wo.lastChild.textContent = b; if (!b) D.wo.removeChild(D.wo.lastChild); }
  function tip(x) { D.tip.classList.remove('gone'); clearTimeout(S.tipT); if (!S.step) { var d = D.tip; S.tipT = setTimeout(function () { d.classList.add('gone'); }, 9000); } D.tip.innerHTML = '<span></span>'; D.tip.firstChild.textContent = x; }

  function hint() {
    Object.keys(D.lo).forEach(function (g) { D.lo[g].classList.remove('hint'); });
    if (!S.step) return;
    var ids = S.train.map(function (c) { return c.p; }), want = ids.length === 0 ? 'hand' : ids.length === 1 && ids[0] === 'hand' ? 'schuh' : '';
    if (want) { tip(t(want === 'hand' ? 'h1' : 'h2')); S.yard.forEach(function (c) { if (c.p === want && c.el) c.el.classList.add('hint'); }); } else if (ids.join('+') === 'hand+schuh') { tip(t('h3')); D.lo.m.classList.add('hint'); }
  }
  function couple(c) { if (S.busy || S.paused || S.over || S.train.indexOf(c) >= 0 || S.train.length > 6) return; S.train.push(c); S.fresh = true; sfx.couple(); render(); hint(); }
  function uncouple(c) { if (S.busy || S.paused || S.over) return; S.train = S.train.filter(function (x) { return x !== c; }); sfx.off(); render(); if (!S.train.length) say2(t('ready'), ''); hint(); }

  function wrong(msg, head) { S.errs++; S.combo = 0; sfx.bad(); active().forEach(function (o) { if (o.max) o.left -= 2; }); render(); say2(head, msg, 'bad'); }
  function depart(g) {
    if (S.busy || S.paused || S.over) return;
    var ids = S.train.map(function (c) { return c.p; });
    if (ids.length < 2) { sfx.bad(); if (ids.length) say2(spell(ids), t('few'), 'bad'); else say2(t('few'), '', 'bad'); return; }
    var hit = DICT[ids.join('+')], word = spell(ids);
    if (!hit) {
      var key = ids.slice().sort().join(), rev = Object.keys(DICT).some(function (k) { return k.split('+').sort().join() === key; });
      wrong(t(rev ? 'order' : 'unknown'), word); if (!rev) { S.train = []; var m = D.wo.innerHTML; render(); D.wo.className = 'word bad'; D.wo.innerHTML = m; } hint(); return;
    }
    var ge = gender(ids);
    if (g !== ge) { wrong(t('loco').replace('{a}', ART[ge]).replace('{w}', P[ids[ids.length - 1]][0]).replace('{c}', t(ge)), word); if (S.L.hintLoco) D.lo[ge].classList.add('hint'); return; }
    var o = active().filter(function (x) { return x.id === hit.id; })[0];
    if (!o && S.secrets[hit.id]) { sfx.bad(); say2(word, t('again2'), 'bad'); return; }
    S.combo++; save.seen[hit.id] = 1;
    var pts = 50 * ids.length;
    if (o) { pts += o.max ? Math.round(50 * o.left / o.max) : 25; o.done = true; o.el.classList.add('done'); S.served++; } else { pts += 100; S.secrets[hit.id] = 1; }
    pts = Math.round(pts * (1 + Math.min(S.combo - 1, 5) * 0.2)); S.score += pts; S.words.push(ART[ge] + ' ' + soft(ids)); store();
    if (o) sfx.go(S.combo); else sfx.secret();
    D.sc.innerHTML = S.score + ' <small>+' + pts + '</small>';
    D.train.firstChild.innerHTML = locoSvg(ge);
    say2(ART[ge] + ' ' + soft(ids), (o ? '' : t('secret') + ' ') + mean(hit.w) + ' = ' + literal(ids), o ? 'good' : 'secret');
    S.busy = 1; Object.keys(D.lo).forEach(function (k) { D.lo[k].classList.remove('hint'); });
    var me = S, long = hit.id === 'boss';
    setTimeout(function () { D.train.classList.add('go'); }, long ? 1300 : 450);
    setTimeout(function () {
      if (S !== me) return;
      if (o) { if (o.el.parentNode) o.el.parentNode.removeChild(o.el); S.orders = S.orders.filter(function (x) { return x !== o; }); if (S.step) { S.step = 0; tip(lang === 'en' ? S.L.tipEn : S.L.tipZh); } }
      S.yard = S.yard.filter(function (c) { return S.train.indexOf(c) < 0; }); S.train = []; S.busy = 0; S.last = 0;
      fill(); render(); check(); hint();
    }, long ? 2700 : 1450);
  }
  function check() { if (!S.over && !S.end && !active().length && !S.queue.length && S.hearts > 0) finish(true); }

  function tick(now) {
    if (!S || S.over) return;
    var me = S, dt = S.last ? Math.min(0.1, (now - S.last) / 1000) : 0; S.last = now;
    if (!S.busy && !S.paused) {
      active().forEach(function (o) {
        if (!o.max || S.over) return;
        o.left -= dt; var q = Math.max(0, o.left / o.max); o.bar.style.transform = 'scaleX(' + q + ')';
        o.el.classList.toggle('hot', q < 0.25);
        if (o.left <= 0) {
          o.done = true; S.orders = S.orders.filter(function (x) { return x !== o; }); o.el.parentNode.removeChild(o.el);
          S.hearts--; S.combo = 0; sfx.miss(); if (S.hearts <= 0) { render(); finish(false); return; }
          fill(); render(); say2(spell(T[o.id][0]), t('missed'), 'bad'); check();
        }
      });
    }
    if (S === me && !S.over) requestAnimationFrame(tick);
  }

  function sheet(html, buttons) {
    var m = el('div', 'mask'), s = el('div', 'sheet', html), r = el('div', 'row');
    buttons.forEach(function (b) { r.appendChild(btn('btn' + (b[2] ? ' alt' : ''), b[0], function () { app.contains(m) && m.parentNode.removeChild(m); b[1](); })); });
    s.appendChild(r); m.appendChild(s); app.appendChild(m); r.firstChild.focus();
  }
  function pause() {
    if (!S || S.paused || S.over) return; S.paused = true;
    sheet('<h2>' + t('pause') + '</h2><p>' + (lang === 'en' ? S.L.tipEn : S.L.tipZh) + '</p>', [[t('go'), function () { S.paused = false; S.last = 0; }], [t('home'), home, 1]]);
  }
  function finish(ok) {
    S.over = true; var i = S.i, n = 0, best = false;
    if (S.end) { ok = true; if (S.score > save.best) { save.best = S.score; best = true; } } else if (ok) { n = S.hearts === 3 && S.errs <= 1 ? 3 : S.hearts >= 2 && S.errs <= 5 ? 2 : 1; save.stars[i] = Math.max(save.stars[i], n); }
    store(); if (ok && !S.end) sfx.win();
    var uniq = S.words.filter(function (w, k, a) { return a.indexOf(w) === k; });
    var h = '<h2>' + (S.end ? t('over') : ok ? t('win') : t('lose')) + '</h2>' + (!S.end && ok ? '<div class="stars">' + stars(n) + '</div>' : '') + '<div class="pts de">' + S.score + '</div>' +
      (S.end ? '<p>' + t('best') + (lang === 'en' ? ': ' : '：') + save.best + (best ? ' ★' : '') + '</p>' : ok ? (i === LV.length - 1 ? '<p>' + t('finish') + '</p>' : '') : '<p>' + t('loseP') + '</p>') +
      (uniq.length ? '<p>' + t('learned') + '</p><div class="learn">' + uniq.map(function (w) { return '<span class="de">' + w + '</span>'; }).join('') + '</div>' : '');
    var b = []; if (ok && !S.end && i < LV.length - 1) b.push([t('next'), function () { start(i + 1); }]); else b.push([t('retry'), function () { start(i); }]);
    b.push([t('home'), home, 1]);
    setTimeout(function () { sheet(h, b); }, 350);
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) pause(); });
  home();
  if (/[?&]test=1/.test(location.search) && CFG.switchLang) window.__wz = { state: function () { return S; }, start: start, dict: DICT, spell: spell, save: save };
}());
