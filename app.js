(function () {
  'use strict';

  var KEY = 'dailytasks_v1';
  var MOTION_KEY = 'dailytasks_motion';
  var WEEK = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
  /* リコリス日課：原创氛围短句与通用日语寒暄，不使用任何作品台词/立绘 */
  var GREET = {
    dawn: ['おはよう、珈琲淹れてこ ☕', '朝だよ、まず一件だけ ✿'],
    day:  ['今日も一日、よろしくね', 'ゆっくりでいい、でも一歩ずつ'],
    dusk: ['夕暮れ、あと少しだけ ☕', 'おかえり、今日もよくやったよ'],
    night:['夜だよ、無理しないで 🌙', 'もう十分。あとは明日の自分へ']
  };
  var QUOTES = [
    '小さな一歩も、ちゃんと記録に残るよ。',
    '急がなくていい。でも、止まらないで。',
    '今日の自分に、あとでお礼を言おう。',
    '珈琲が冷めないうちに、ひとつ片付けよう。',
    '紅い花は、静かに積み重ねるもの。',
    'できた日も、できなかった日も、ここに残る。',
    '誰かの「おかえり」が、今日のごほうび。'
  ];
  var CLEAR_TOASTS = ['一件クリア ✓', 'ナイス、いい調子 ✿', 'おつかれさま ☕', 'また一歩、進んだね'];
  function dailyIndex(len) {
    var d = new Date(); var n = d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate();
    return n % len;
  }
  function pick(arr, i) { return arr[((i || 0) % arr.length + arr.length) % arr.length]; }

  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var dayKey = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var todayKey = function () { return dayKey(new Date()); };
  var shiftKey = function (delta) {
    var d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + delta); return dayKey(d);
  };
  var uid = function () { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* 打成 APK（Capacitor WebView）后：跳过 SW、默认开启重力、用加速度计兜底 */
  var isNative = !!(window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform());

  /* ================= 颜色 ================= */
  function parseColor(s) {
    s = String(s || '').trim();
    if (s.charAt(0) === '#') {
      if (s.length === 4) s = '#' + s[1] + s[1] + s[2] + s[2] + s[3] + s[3];
      return [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16)];
    }
    var m = s.match(/[\d.]+/g);
    if (m && m.length >= 3) return [+m[0], +m[1], +m[2]];
    return [255, 217, 138];
  }
  function mix(a, b, t) {
    return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  }
  function rgba(c, a) {
    return 'rgba(' + Math.round(c[0]) + ',' + Math.round(c[1]) + ',' + Math.round(c[2]) + ',' + a + ')';
  }
  function cssColor(name, fallback) {
    var v = getComputedStyle(document.documentElement).getPropertyValue(name);
    return parseColor(v || fallback);
  }

  /* ================= 物理水面 ================= */
  /* 一排弹簧质点 + 邻居耦合传播，形成会左右来回荡的真实驻波；
     倾斜(重力)改变目标水面斜率，甩动注入横向冲量，落水水花再次激起涟漪。 */
  function WaterSurface(canvas, shape) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.shape = shape;
    this.N = 64;
    this.y = new Float32Array(this.N);
    this.v = new Float32Array(this.N);
    this.level = 0;      // 目标水位 0..1
    this.shown = 0;      // 平滑后的水位
    this.tilt = 0;       // 目标倾斜 -1..1
    this.tiltNow = 0;
    this.bubbles = [];
    this.drops = [];
    this.rings = [];
    this.petals = [];
    this.t = 0;
    this.W = 1; this.H = 1; this.dpr = 1;
    this.colA = cssColor('--liquid-a', '#ffd98a');
    this.colB = cssColor('--liquid-b', '#ff9e63');
    this.resize();
  }

  WaterSurface.prototype.resize = function () {
    var r = this.canvas.getBoundingClientRect();
    var oldH = this.H;
    var nw = Math.max(1, r.width), nh = Math.max(1, r.height);
    if (this._sized && nw === this.W && nh === this.H) return;
    this._sized = true;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.W = nw; this.H = nh; this.dpr = dpr;
    this.canvas.width = Math.round(nw * dpr);
    this.canvas.height = Math.round(nh * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (oldH <= 2) {
      var b = nh * (1 - this.shown);
      for (var i = 0; i < this.N; i++) { this.y[i] = b; this.v[i] = 0; }
    } else {
      var k = nh / oldH;
      for (var j = 0; j < this.N; j++) { this.y[j] *= k; this.v[j] *= k; }
    }
  };

  WaterSurface.prototype.setLevel = function (p) {
    p = clamp(p, 0, 1);
    if (p > this.level + 0.004 && !reduced) this.jolt(rnd(-0.22, 0.22));
    this.level = p;
  };
  WaterSurface.prototype.setTilt = function (v) { this.tilt = clamp(v, -1, 1); };

  /* 横向甩动：左右两端获得相反冲量，波会在水面来回荡 */
  WaterSurface.prototype.jolt = function (amount) {
    var a = clamp(amount, -3, 3);
    if (reduced) a *= 0.3;
    for (var i = 0; i < this.N; i++) {
      var u = i / (this.N - 1);
      this.v[i] -= a * (u - 0.5) * 2.4;
    }
  };

  /* 在 ux 处落一颗水珠：压出凹坑 + 溅起粒子 + 涟漪环 */
  WaterSurface.prototype.splash = function (ux, power) {
    ux = clamp(ux, 0.04, 0.96);
    power = power || 1;
    if (reduced) power *= 0.45;
    var idx = Math.round(ux * (this.N - 1));
    for (var k = -4; k <= 4; k++) {
      var j = idx + k;
      if (j < 0 || j >= this.N) continue;
      this.v[j] += power * (1 - Math.abs(k) / 5) * 1.9;
    }
    var surf = Math.min(this.y[idx],
      this.H * (1 - Math.min(this.level, this.shown + 0.12)) + 5);
    var x = ux * this.W;
    var n = 8 + Math.round(power * 5);
    for (var q = 0; q < n; q++) {
      this.drops.push({
        x: x + rnd(-14, 14), y: surf - 1,
        vx: rnd(-2.5, 2.5) * power, vy: -rnd(1.5, 4.2) * power,
        r: rnd(1, 2.8), life: 1
      });
    }
    this.rings.push({ x: x, y: surf, r: 2, life: 1 });
  };

  WaterSurface.prototype.waterYAt = function (x) {
    var u = clamp(x / this.W, 0, 1) * (this.N - 1);
    var i = Math.floor(u), f = u - i;
    var a = this.y[i], b = this.y[Math.min(this.N - 1, i + 1)];
    return a + (b - a) * f;
  };

  WaterSurface.prototype.step = function (dt) {
    var f = dt / 16.67;
    this.t += dt;
    var W = this.W, H = this.H, N = this.N, y = this.y, v = this.v, i;

    this.shown += (this.level - this.shown) * Math.min(1, dt * 0.007);
    this.tiltNow += (this.tilt - this.tiltNow) * Math.min(1, dt * 0.007);
    var base = H * (1 - this.shown);
    var k = 0.021, damp = Math.pow(0.918, f), spread = 0.058;

    for (i = 0; i < N; i++) {
      var u = i / (N - 1);
      var wobble = reduced ? 0 :
      Math.sin(u * 9.4 + this.t * 0.0019) * H * 0.012 +
      Math.sin(u * 18.8 - this.t * 0.0031) * H * 0.006;
    var target = base - this.tiltNow * (u - 0.5) * H * 0.52 + wobble;
      v[i] += (target - y[i]) * k * f;
      v[i] *= damp;
    }
    for (var pass = 0; pass < 2; pass++) {
      for (i = 0; i < N; i++) {
        if (i > 0) v[i - 1] += (y[i] - y[i - 1]) * spread;
        if (i < N - 1) v[i + 1] += (y[i] - y[i + 1]) * spread;
      }
    }
    for (i = 0; i < N; i++) {
      y[i] += v[i] * f;
      y[i] = clamp(y[i], -H * 0.28, H * 1.12);
    }

    /* 漂浮花瓣：贴着水面随波浪起伏，缓缓横移 */
    if (!reduced && this.shown > 0.06 && this.petals.length < 7 && Math.random() < 0.014 * f) {
      this.petals.push({ x: rnd(6, W - 6), vx: rnd(-0.22, 0.22),
        rot: rnd(0, 6.28), vr: rnd(-0.012, 0.012), s: rnd(0.75, 1.3) });
    }
    for (i = this.petals.length - 1; i >= 0; i--) {
      var pt = this.petals[i];
      pt.x += pt.vx * f; pt.rot += pt.vr * f;
      if (pt.x < -12 || pt.x > W + 12) this.petals.splice(i, 1);
    }
    /* 气泡 */
    if (this.shown > 0.05 && Math.random() < 0.05 * f) {
      this.bubbles.push({ x: rnd(4, W - 4), y: H + 4, r: rnd(1, 3.2),
        vy: rnd(0.3, 1.0), w: rnd(0, 6.28) });
    }
    for (i = this.bubbles.length - 1; i >= 0; i--) {
      var b = this.bubbles[i];
      b.y -= b.vy * f;
      b.x += Math.sin(this.t * 0.0016 + b.w) * 0.35 * f;
      if (b.y < this.waterYAt(b.x) + b.r) {
        if (Math.random() < 0.5) this.rings.push({ x: b.x, y: b.y, r: 1, life: 0.7 });
        this.bubbles.splice(i, 1);
      }
    }
    /* 水花粒子：受重力，落回水面时再压出一个小涟漪 */
    for (i = this.drops.length - 1; i >= 0; i--) {
      var d = this.drops[i];
      d.vy += 0.16 * f;
      d.x += d.vx * f;
      d.y += d.vy * f;
      d.life -= dt / 1100;
      var wy = this.waterYAt(d.x);
      if (d.vy > 0 && d.y >= wy) {
        var di = Math.round(clamp(d.x / W, 0, 1) * (N - 1));
        v[di] += 0.55;
        this.drops.splice(i, 1);
      } else if (d.life <= 0 || d.x < -10 || d.x > W + 10) {
        this.drops.splice(i, 1);
      }
    }
    for (i = this.rings.length - 1; i >= 0; i--) {
      var ring = this.rings[i];
      ring.r += 1.1 * f;
      ring.life -= dt / 720;
      if (ring.life <= 0) this.rings.splice(i, 1);
    }
  };

  WaterSurface.prototype.surfacePath = function (c) {
    var W = this.W, N = this.N, y = this.y;
    c.beginPath();
    c.moveTo(0, y[0]);
    for (var i = 0; i < N - 1; i++) {
      var x1 = i / (N - 1) * W, x2 = (i + 1) / (N - 1) * W;
      var xm = (x1 + x2) / 2, ym = (y[i] + y[i + 1]) / 2;
      c.quadraticCurveTo(x1, y[i], xm, ym);
    }
    c.lineTo(W, y[N - 1]);
  };

  function roundRectPath(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y); c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r); c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h); c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r); c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  }

  WaterSurface.prototype.draw = function () {
    var c = this.ctx, W = this.W, H = this.H, y = this.y, i;
    if (W < 2 || H < 2) return;
    c.clearRect(0, 0, W, H);
    c.save();
    if (this.shape === 'circle') {
      c.beginPath(); c.arc(W / 2, H / 2, Math.min(W, H) / 2 - 1, 0, Math.PI * 2); c.clip();
    } else {
      roundRectPath(c, 0, 0, W, H, 19); c.clip();
    }

    var bg = c.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, 'rgba(255,255,255,0.42)');
    bg.addColorStop(1, 'rgba(255,240,220,0.18)');
    c.fillStyle = bg; c.fillRect(0, 0, W, H);

    /* 水体：亮底上用淡金→蜜橙→珊瑚，深处只轻轻压暖棕，不发黑 */
    var top = H;
    for (i = 0; i < this.N; i++) if (y[i] < top) top = y[i];
    this.surfacePath(c);
    c.lineTo(W, H); c.lineTo(0, H); c.closePath();
    var g = c.createLinearGradient(0, Math.max(0, top - 12), 0, H);
    g.addColorStop(0, rgba(this.colA, 0.96));
    g.addColorStop(0.22, rgba(mix(this.colA, this.colB, 0.42), 0.97));
    g.addColorStop(0.72, rgba(mix(this.colA, this.colB, 0.86), 0.99));
    g.addColorStop(1, rgba(mix(this.colB, [150, 40, 64], 0.30), 1));
    c.fillStyle = g; c.fill();

    /* 水体内部高光与深处柔影 */
    c.save(); c.clip();
    var hl = c.createLinearGradient(0, 0, W, H);
    hl.addColorStop(0, 'rgba(255,255,255,0.34)');
    hl.addColorStop(0.32, 'rgba(255,255,255,0.08)');
    hl.addColorStop(0.68, 'rgba(255,255,255,0)');
    c.fillStyle = hl; c.fillRect(0, 0, W, H);
    var sh = c.createLinearGradient(0, H * 0.5, 0, H);
    sh.addColorStop(0, 'rgba(160,78,52,0)');
    sh.addColorStop(1, 'rgba(160,40,70,0.16)');
    c.fillStyle = sh; c.fillRect(0, 0, W, H);
    c.restore();

    /* 水面亮线（空罐不画，避免罐底出现一条假水线） */
    if (this.shown > 0.012 || this.level > 0.012) {
      this.surfacePath(c);
      c.strokeStyle = 'rgba(255,255,255,0.45)'; c.lineWidth = 7; c.stroke();
      this.surfacePath(c);
      c.strokeStyle = 'rgba(255,253,244,0.95)'; c.lineWidth = 1.5; c.stroke();
    }

    /* 气泡 */
    for (i = 0; i < this.bubbles.length; i++) {
      var b = this.bubbles[i];
      c.beginPath(); c.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      c.fillStyle = 'rgba(255,255,255,0.62)'; c.fill();
    }
    /* 涟漪环 */
    for (i = 0; i < this.rings.length; i++) {
      var r = this.rings[i];
      c.beginPath(); c.ellipse(r.x, r.y, r.r, r.r * 0.3, 0, 0, Math.PI * 2);
      c.strokeStyle = 'rgba(255,255,255,' + (r.life * 0.75) + ')';
      c.lineWidth = 1.4; c.stroke();
    }
    /* 水花 */
    for (i = 0; i < this.drops.length; i++) {
      var d = this.drops[i];
      c.beginPath(); c.ellipse(d.x, d.y, d.r, d.r * 1.35, 0, 0, Math.PI * 2);
      c.fillStyle = 'rgba(255,253,246,' + clamp(d.life, 0, 1) * 0.95 + ')'; c.fill();
    }
    /* 绯红花瓣浮在水面 */
    for (i = 0; i < this.petals.length; i++) {
      var pt = this.petals[i];
      var py = this.waterYAt(pt.x);
      c.save(); c.translate(pt.x, py - 1.5); c.rotate(pt.rot); c.scale(pt.s, pt.s);
      c.beginPath(); c.moveTo(0, 0);
      c.quadraticCurveTo(3.5, -4.6, 8, -1.2);
      c.quadraticCurveTo(4, 3.2, 0, 0);
      c.fillStyle = 'rgba(226,59,87,0.78)'; c.fill();
      c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(4, -1.5, 8, -1.2);
      c.strokeStyle = 'rgba(255,225,220,0.7)'; c.lineWidth = 0.8; c.stroke();
      c.restore();
    }
    c.restore();
  };

  /* ================= 水面实例 & 帧循环 ================= */
  var orbWater = new WaterSurface($('#orbCanvas'), 'circle');
  var tankWater = new WaterSurface($('#tankCanvas'), 'rounded');
  var surfaces = [orbWater, tankWater];

  function resizeAll() { surfaces.forEach(function (s) { s.resize(); }); }
  if (window.ResizeObserver) {
    var ro = new ResizeObserver(resizeAll);
    surfaces.forEach(function (s) { ro.observe(s.canvas); });
  }
  window.addEventListener('resize', resizeAll);
  window.addEventListener('orientationchange', function () { setTimeout(resizeAll, 250); });

  var motion = { enabled: false, gamma: 0, lastGamma: 0, got: 0 };

  var lastFrame = performance.now();
  function loop(now) {
    var dt = Math.min(48, now - lastFrame); lastFrame = now;
    if (!document.hidden) {
      /* 没有重力数据时，水面自己极缓慢地左右晃，像静置的水 */
      if (now - motion.got > 1800 && !reduced) {
        var auto = Math.sin(now * 0.00058) * 0.13 + Math.sin(now * 0.00117) * 0.045;
        surfaces.forEach(function (s) { s.setTilt(auto); });
      }
      surfaces.forEach(function (s) { s.step(dt); s.draw(); });
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  /* ================= 重力 / 晃动 ================= */
  function onOrientation(e) {
    if (e.gamma == null) return;
    motion.got = performance.now();
    var g = clamp(e.gamma, -45, 45) / 45;
    var dg = g - motion.lastGamma; motion.lastGamma = g;
    surfaces.forEach(function (s) {
      s.setTilt(g);
      if (Math.abs(dg) > 0.03) s.jolt(clamp(dg * 1.8, -0.9, 0.9));
    });
  }
  function onDeviceMotion(e) {
    /* 部分安卓 WebView 不给 deviceorientation，用「含重力加速度」的 x 分量算倾斜 */
    var gx = e.accelerationIncludingGravity && e.accelerationIncludingGravity.x;
    if (typeof gx === 'number' && performance.now() - motion.got > 300) {
      motion.got = performance.now();
      surfaces.forEach(function (s) { s.setTilt(clamp(gx / 9.8, -1, 1)); });
    }
    var a = e.acceleration && e.acceleration.x;
    if (typeof a === 'number' && Math.abs(a) > 2.4) {
      motion.got = performance.now();
      surfaces.forEach(function (s) { s.jolt(clamp(a / 8, -1.6, 1.6) * 1.5); });
    }
  }
  function attachMotion() {
    if (motion.enabled) return;
    motion.enabled = true;
    window.addEventListener('deviceorientation', onOrientation, true);
    window.addEventListener('devicemotion', onDeviceMotion, true);
  }
  function motionHint(text) { var el = $('#motionHint'); if (el) el.textContent = text; }
  function enableMotion() {
    var DOE = window.DeviceOrientationEvent;
    if (typeof DOE === 'undefined') {
      attachMotion();
      motionHint('已开启 · 用加速度计感受倾斜，晃手机试试');
      try { localStorage.setItem(MOTION_KEY, '1'); } catch (err) { /* 忽略 */ }
      return;
    }
    if (typeof DOE.requestPermission === 'function') {
      DOE.requestPermission().then(function (res) {
        if (res === 'granted') { attachMotion(); motionHint('已开启 · 晃手机或用手指划水面'); }
        else motionHint('未授权；用手指划水面也能搅出水波');
      }).catch(function () { motionHint('未授权；用手指划水面也能搅出水波'); });
    } else {
      attachMotion();
      motionHint('已开启 · 晃手机或用手指划水面');
    }
    try { localStorage.setItem(MOTION_KEY, '1'); } catch (err) { /* 忽略 */ }
  }
  try {
    if (localStorage.getItem(MOTION_KEY) === '1' &&
        !(window.DeviceOrientationEvent && typeof window.DeviceOrientationEvent.requestPermission === 'function')) {
      attachMotion(); motionHint('已开启 · 晃手机或用手指划水面');
    }
  } catch (err) { /* 忽略 */ }

  /* APK 里原生容器天然可信，默认直接开启重力，省一次点击 */
  if (isNative) { attachMotion(); motionHint('已开启 · 晃手机或用手指划水面'); }

  /* 手指划过水面：手动搅动（也是无重力权限时的兜底） */
  surfaces.forEach(function (s) {
    var lastX = null;
    s.canvas.addEventListener('pointerdown', function (e) {
      var r = s.canvas.getBoundingClientRect();
      var ux = (e.clientX - r.left) / r.width;
      lastX = e.clientX;
      s.splash(ux, 1.1);
      s.jolt(rnd(-0.5, 0.5));
    });
    s.canvas.addEventListener('pointermove', function (e) {
      if (lastX === null || e.pointerType === 'mouse' && e.buttons === 0) return;
      var r = s.canvas.getBoundingClientRect();
      var ux = (e.clientX - r.left) / r.width;
      var dx = e.clientX - lastX; lastX = e.clientX;
      s.splash(ux, 0.28);
      s.jolt(clamp(dx * 0.018, -1.2, 1.2));
    });
    var end = function () { lastX = null; };
    s.canvas.addEventListener('pointerup', end);
    s.canvas.addEventListener('pointercancel', end);
    s.canvas.addEventListener('pointerleave', end);
  });

  /* ================= 数据 ================= */
  var TODAY = todayKey();
  var state = { tasks: [], tab: 'today', editing: null, repeat: true };
  var toastTimer = null;

  function seed() {
    return [
      { id: uid(), title: '珈琲を淹れる ☕', repeat: 'daily', createdAt: TODAY, done: {} },
      { id: uid(), title: '读 20 页书', repeat: 'daily', createdAt: TODAY, done: {} },
      { id: uid(), title: '列出今天最重要的 3 件事', repeat: 'daily', createdAt: TODAY, done: {} },
      { id: uid(), title: '誰かに「おかえり」を言う', repeat: 'once', createdAt: TODAY, done: {} }
    ];
  }
  function normalize(t) {
    return {
      id: String(t.id || uid()),
      title: String(t.title || '未命名任务'),
      repeat: t.repeat === 'daily' ? 'daily' : 'once',
      createdAt: t.createdAt || TODAY,
      done: (t.done && typeof t.done === 'object') ? t.done : {}
    };
  }
  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var data = JSON.parse(raw);
        if (data && Array.isArray(data.tasks)) return data.tasks.map(normalize);
      }
    } catch (e) { /* 数据损坏时回退到示例 */ }
    return seed();
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ version: 2, tasks: state.tasks })); }
    catch (e) { toast('存储空间不足，数据可能未保存'); }
  }

  function isDone(t, day) { return !!(t.done && t.done[day || TODAY]); }
  function everDone(t) { return Object.keys(t.done || {}).length > 0; }
  function isVisible(t) {
    if (t.createdAt > TODAY) return false;
    if (t.repeat === 'daily') return true;
    if (isDone(t)) return true;
    if (t.createdAt === TODAY) return true;
    return !everDone(t);
  }
  function tasksForDay(day) {
    return state.tasks.filter(function (t) {
      if (t.createdAt > day) return false;
      if (t.repeat === 'daily') return true;
      if (t.done && t.done[day]) return true;
      return !Object.keys(t.done || {}).some(function (d) { return d <= day; });
    });
  }
  function doneOn(day) { return state.tasks.filter(function (t) { return t.done && t.done[day]; }).length; }
  function totalDone() {
    return state.tasks.reduce(function (n, t) { return n + Object.keys(t.done || {}).length; }, 0);
  }
  function streakDays() {
    var n = 0, i = doneOn(TODAY) === 0 ? 1 : 0;
    for (; i < 400; i++) { if (doneOn(shiftKey(-i)) > 0) n++; else break; }
    return n;
  }
  function liquidLevel(total) {
    if (!total) return 0;
    return Math.max(18, Math.round((1 - 14 / (14 + total)) * 100));
  }
  function recentDone(limit) {
    var rows = [];
    state.tasks.forEach(function (t) {
      Object.keys(t.done || {}).forEach(function (d) { if (t.done[d]) rows.push({ title: t.title, day: d }); });
    });
    rows.sort(function (a, b) { return a.day < b.day ? 1 : a.day > b.day ? -1 : 0; });
    return rows.slice(0, limit || 6);
  }

  function toast(msg) {
    var el = $('#toast');
    el.textContent = msg;
    el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 1900);
  }
  function buzz(pattern) { if (navigator.vibrate) navigator.vibrate(pattern || 12); }

  /* 数字滚动 + 弹一下 */
  function setNum(el, value, suffix, animate) {
    var prev = Number(el.dataset.val || 0);
    el.dataset.val = value;
    if (!animate || reduced || prev === value) { el.textContent = value + (suffix || ''); return; }
    el.classList.remove('num-pop'); void el.offsetWidth; el.classList.add('num-pop');
    var start = performance.now(), dur = 520;
    function frame(now) {
      var p = clamp((now - start) / dur, 0, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(prev + (value - prev) * e) + (suffix || '');
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }
  function bump(el) {
    el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
  }

  /* ================= 渲染 ================= */
  function renderTop() {
    var d = new Date(), h = d.getHours();
    $('#dateText').textContent = (d.getMonth() + 1) + '月' + d.getDate() + '日 · ' + WEEK[d.getDay()] + ' · LycoReco';
    var slot = h < 5 ? 'night' : h < 11 ? 'dawn' : h < 18 ? 'day' : 'dusk';
    $('#greeting').textContent = pick(GREET[slot], dailyIndex(GREET[slot].length));
    $('#dailyQuote').textContent = pick(QUOTES, dailyIndex(QUOTES.length));
  }

  function renderProgress(animate) {
    var all = state.tasks.filter(isVisible);
    var done = all.filter(function (t) { return isDone(t); }).length;
    var pct = all.length ? Math.round(done / all.length * 100) : 0;
    orbWater.setLevel(pct / 100);
    $('#orb').classList.toggle('full', pct === 100 && all.length > 0);
    setNum($('#orbPct'), pct, '%', animate);
    $('#progressSub').textContent = '本日の任務 ' + done + ' / ' + all.length + ' 件';
    $('#progressTitle').textContent = all.length === 0 ? 'まだ任務がないね ✿'
      : pct === 0 ? 'さあ、一件目から ✿' : pct < 50 ? '水面が上がってきた ✿'
      : pct < 100 ? 'いい調子、そのまま ✿' : 'ALL CLEAR ✿';
    $('#missionNo').textContent = String(Math.max(1, all.length)).padStart(2, '0');
    $('#streakPill').textContent = '✿ 連続 ' + streakDays() + ' 日';
  }

  function renderTasks() {
    var list = state.tasks.filter(isVisible);
    $('#taskCount').textContent = list.length + ' 项';
    $('#taskList').innerHTML = list.map(function (t, ti) {
      var done = isDone(t);
      return '<article class="task' + (done ? ' done' : '') + '" data-id="' + t.id + '">' +
        '<span class="check"><svg viewBox="0 0 24 24"><polyline points="5,13 10,18 19,7"/></svg></span>' +
        '<div class="task-body"><div class="task-title">' + esc(t.title) + '</div>' +
        '<div class="task-meta">' +
        '<span class="mission-no">No.' + String(ti + 1).padStart(2, '0') + '</span>' +
        (t.repeat === 'daily' ? '<span class="repeat-badge">毎日くり返す</span>' : '<span class="repeat-badge">一度きり</span>') +
        '</div></div>' +
        '<button class="more-btn" aria-label="更多操作">···</button></article>';
    }).join('');
    var empty = $('#emptyState');
    empty.hidden = list.length > 0;
    if (list.length === 0) {
      $('.empty-title', empty).textContent = 'おかえりなさい';
      $('.empty-sub', empty).textContent = '今日の任務はまだ届いてないよ。＋ で追加してね';
    }
  }

  function renderStats(animate) {
    $('#statStreak').textContent = streakDays();
    var doneSum = 0, planSum = 0;
    for (var i = 6; i >= 0; i--) { var k = shiftKey(-i); doneSum += doneOn(k); planSum += tasksForDay(k).length; }
    $('#statRate').textContent = planSum ? Math.min(100, Math.round(doneSum / planSum * 100)) : 0;

    var total = totalDone();
    tankWater.setLevel(liquidLevel(total) / 100);
    setNum($('#tankNum'), total, '', animate);
    $('#tankHint').textContent = total === 0 ? '項の累計 · ひとつ勾いて、水が湧くよ'
      : '項の累計 · 積み重ねるほど、静かに満ちていく';

    var counts = [], labels = [];
    for (var j = 6; j >= 0; j--) {
      var key = shiftKey(-j);
      counts.push(doneOn(key));
      labels.push(j === 0 ? '今日' : WEEK[new Date(key + 'T12:00:00').getDay()]);
    }
    var max = Math.max.apply(null, counts.concat([1]));
    $('#weekBars').innerHTML = counts.map(function (c, i) {
      var h = c ? Math.max(8, Math.round(c / max * 88)) : 4;
      return '<div class="bar-col"><span class="bar-num">' + (c || '') + '</span>' +
        '<div class="bar' + (c ? '' : ' blank') + (i === 6 ? ' today' : '') + '" style="height:' + h + 'px"></div>' +
        '<span class="bar-label' + (i === 6 ? ' today' : '') + '">' + labels[i] + '</span></div>';
    }).join('');

    var rows = recentDone(6);
    $('#recentList').innerHTML = rows.length ? rows.map(function (r) {
      var p = r.day.split('-');
      return '<div class="recent-row"><i></i><span class="r-title">' + esc(r.title) + '</span>' +
        '<span class="r-date">' + p[1] + '.' + p[2] + '</span></div>';
    }).join('') : '<p class="recent-empty">まだ足あとはないよ。ひとつ勾いてみて ☕</p>';
  }

  function renderAll(animate) {
    renderTop(); renderProgress(animate); renderTasks(); renderStats(animate);
  }

  /* ================= 交互 ================= */
  function celebrate() {
    showClear();
    $('#orb').classList.remove('celebrate'); void $('#orb').offsetWidth; $('#orb').classList.add('celebrate');
    for (var i = 0; i < 4; i++) {
      (function (n) {
        setTimeout(function () {
          orbWater.splash(rnd(0.2, 0.8), 1.1);
          tankWater.splash(rnd(0.2, 0.8), 0.9);
        }, n * 130);
      })(i);
    }
    orbWater.jolt(1.1); tankWater.jolt(0.9);
    buzz([14, 45, 22]);
  }

  /* ALL CLEAR 印章 + 飘落花瓣 */
  var clearTimer = null;
  function showClear() {
    var layer = $('#clearLayer'), fall = $('#petalFall');
    if (!layer || !fall) return;
    layer.hidden = false;
    layer.style.display = '';
    fall.innerHTML = '';
    if (!reduced) {
      for (var i = 0; i < 20; i++) {
        var p = document.createElement('i');
        p.className = 'petal';
        p.style.left = rnd(2, 96) + 'vw';
        p.style.setProperty('--dx', rnd(-90, 90) + 'px');
        p.style.setProperty('--rot', rnd(220, 700) + 'deg');
        p.style.animationDuration = rnd(1.5, 2.8).toFixed(2) + 's';
        p.style.animationDelay = rnd(0, 0.9).toFixed(2) + 's';
        fall.appendChild(p);
      }
    }
    clearTimeout(clearTimer);
    clearTimer = setTimeout(function () { layer.hidden = true; fall.innerHTML = ''; }, 1650);
  }

  function toggleTask(id) {
    var t = state.tasks.find(function (x) { return x.id === id; });
    if (!t) return;
    t.done = t.done || {};
    var wasDone = !!t.done[TODAY];
    if (wasDone) delete t.done[TODAY];
    else t.done[TODAY] = true;

    save();
    renderProgress(true); renderTasks(); renderStats(true);

    var row = $('.task[data-id="' + id + '"]');
    if (row) {
      row.classList.add('just-done');
      setTimeout(function () { row.classList.remove('just-done'); }, 620);
    }
    bump($('#streakPill'));

    var all = state.tasks.filter(isVisible);
    var done = all.filter(function (x) { return isDone(x); }).length;
    var ux = rnd(0.3, 0.7);
    if (!wasDone) {
      orbWater.splash(ux, 1.25);
      tankWater.splash(rnd(0.25, 0.75), 0.85);
      orbWater.jolt(rnd(-0.32, 0.32));
      toast(all.length && done === all.length ? 'ALL CLEAR ✿ おつかれさま' : pick(CLEAR_TOASTS, done));
      buzz();
      if (all.length && done === all.length) setTimeout(celebrate, 220);
    } else {
      orbWater.splash(ux, 0.5);
      toast('取り消したよ、またね');
    }
  }

  function removeTask(id) {
    state.tasks = state.tasks.filter(function (t) { return t.id !== id; });
    save(); renderAll(); toast('任務をひとつ削除したよ');
  }

  function openItemMenu(id) {
    var mask = document.createElement('div'); mask.className = 'mask';
    var sh = document.createElement('section'); sh.className = 'sheet sheet-small open';
    sh.innerHTML = '<div class="sheet-handle"></div><h2 class="sheet-title">任务操作</h2>' +
      '<button class="menu-row" data-act="edit"><span>✏️</span><div><p>编辑任务</p><small>改标题或重复方式</small></div></button>' +
      '<button class="menu-row danger" data-act="del"><span>🗑️</span><div><p>删除任务</p><small>打卡记录也会一起移除</small></div></button>' +
      '<div class="sheet-actions"><button class="btn-ghost full" data-act="close">取消</button></div>';
    document.body.appendChild(mask); document.body.appendChild(sh);
    var close = function () {
      sh.classList.remove('open');
      setTimeout(function () { mask.remove(); sh.remove(); }, 300);
    };
    mask.addEventListener('click', close);
    sh.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (!b) return;
      var act = b.getAttribute('data-act');
      if (act === 'edit') { close(); setTimeout(function () { openSheet(id); }, 200); }
      else if (act === 'del') { close(); removeTask(id); }
      else close();
    });
  }

  function openSheet(id) {
    var t = id ? state.tasks.find(function (x) { return x.id === id; }) : null;
    state.editing = t ? t.id : null;
    state.repeat = t ? t.repeat === 'daily' : true;
    $('#sheetTitle').textContent = t ? '编辑任务' : '新建任务';
    $('#saveBtn').textContent = t ? '保存修改' : '添加任务';
    $('#titleInput').value = t ? t.title : '';
    $('#repeatSwitch').setAttribute('aria-checked', state.repeat ? 'true' : 'false');
    $('#mask').hidden = false; $('#sheet').classList.add('open');
    $('#sheet').setAttribute('aria-hidden', 'false');
    setTimeout(function () { $('#titleInput').focus(); }, 320);
  }
  function closeSheet() {
    $('#sheet').classList.remove('open');
    $('#sheet').setAttribute('aria-hidden', 'true');
    $('#mask').hidden = true;
    state.editing = null;
    if (document.activeElement) document.activeElement.blur();
  }
  function saveSheet() {
    var title = $('#titleInput').value.trim();
    if (!title) { toast('先写点什么吧'); $('#titleInput').focus(); return; }
    var isNew = !state.editing;
    if (state.editing) {
      var t = state.tasks.find(function (x) { return x.id === state.editing; });
      if (t) { t.title = title; t.repeat = state.repeat ? 'daily' : 'once'; }
      toast('保存したよ ✓');
    } else {
      state.tasks.push({ id: uid(), title: title, repeat: state.repeat ? 'daily' : 'once',
        createdAt: TODAY, done: {} });
      toast('任務を追加したよ、さあ勾いて ✿');
    }
    save(); closeSheet(); renderAll();
    if (isNew) {
      var last = $('#taskList .task:last-child');
      if (last) last.classList.add('enter');
    }
  }

  /* ================= 设置 ================= */
  function openSettings() {
    $('#settingsMask').hidden = false; $('#settingsSheet').classList.add('open');
    $('#settingsSheet').setAttribute('aria-hidden', 'false');
  }
  function closeSettings() {
    $('#settingsSheet').classList.remove('open');
    $('#settingsSheet').setAttribute('aria-hidden', 'true');
    $('#settingsMask').hidden = true;
  }
  function exportData() {
    var blob = new Blob([JSON.stringify({ version: 2, tasks: state.tasks }, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a'); a.href = url; a.download = '每日任务备份_' + TODAY + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    toast('バックアップを持ち出したよ ☕');
  }
  function importData(file) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var d = JSON.parse(reader.result);
        if (!d || !Array.isArray(d.tasks)) throw new Error('bad');
        state.tasks = d.tasks.map(normalize);
        save(); renderAll(); closeSettings(); toast(d.tasks.length + ' 件の任務、おかえりなさい ✿');
      } catch (e) { toast('文件格式不对，导入失败'); }
    };
    reader.readAsText(file);
  }

  /* ================= 绑定 ================= */
  function bind() {
    $$('.tab').forEach(function (b) {
      b.addEventListener('click', function () {
        state.tab = b.getAttribute('data-tab');
        $$('.tab').forEach(function (x) { x.classList.toggle('active', x === b); });
        $('#viewToday').classList.toggle('active', state.tab === 'today');
        $('#viewStats').classList.toggle('active', state.tab === 'stats');
        requestAnimationFrame(function () { resizeAll(); });
      });
    });
    $('#taskList').addEventListener('click', function (e) {
      var row = e.target.closest('.task'); if (!row) return;
      var id = row.getAttribute('data-id');
      if (e.target.closest('.more-btn')) { openItemMenu(id); return; }
      toggleTask(id);
    });
    $('#addBtn').addEventListener('click', function () { openSheet(); });
    $('#cancelBtn').addEventListener('click', closeSheet);
    $('#mask').addEventListener('click', closeSheet);
    $('#saveBtn').addEventListener('click', saveSheet);
    $('#titleInput').addEventListener('keydown', function (e) { if (e.key === 'Enter') saveSheet(); });
    $('#repeatSwitch').addEventListener('click', function () {
      state.repeat = !state.repeat;
      this.setAttribute('aria-checked', state.repeat ? 'true' : 'false');
    });
    $('#settingsBtn').addEventListener('click', openSettings);
    $('#closeSettingsBtn').addEventListener('click', closeSettings);
    $('#settingsMask').addEventListener('click', closeSettings);
    $('#motionBtn').addEventListener('click', enableMotion);
    $('#exportBtn').addEventListener('click', exportData);
    $('#importBtn').addEventListener('click', function () { $('#importFile').click(); });
    $('#importFile').addEventListener('change', function () {
      if (this.files && this.files[0]) importData(this.files[0]);
      this.value = '';
    });
    $('#clearBtn').addEventListener('click', function () {
      if (window.confirm('确定清空全部任务和打卡记录吗？此操作无法撤销。')) {
        state.tasks = []; save(); renderAll(); closeSettings(); toast('まっさらにしたよ');
      }
    });
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) {
        var k = todayKey(); if (k !== TODAY) { TODAY = k; renderAll(); }
        lastFrame = performance.now();
      }
    });
  }

  state.tasks = load();
  save();
  renderAll();
  bind();
  /* 原生容器自带离线资源，注册 SW 反而会和缓存打架 */
  if (!isNative && 'serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
    navigator.serviceWorker.register('sw.js').catch(function () {});
  }
})();
