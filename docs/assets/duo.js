/* 첫 화면의 두 세계. 종이 50장은 슬라이드 템플릿, 점 50개는 차트를 하나씩 가리킨다.
   마우스가 있는 쪽이 넓어지고, 5초마다 종이와 점의 대형이 함께 바뀐다.
   startDuo({ sheets: [{src, name}], dots: [{name, group}], onSheet(i), onDot(i) }) */
(function () {
  var COLORS = ['#CF331F', '#1F1B1C', '#F8BF41', '#F08A5D', '#8C8580', '#7A1F12'];
  var INK = '#1F1B1C', TAU = Math.PI * 2;
  var GROUPS = [['distribution-trend', '분포·추이'], ['comparison-proportion', '비교·비율'], ['relationship-flow', '관계·흐름'], ['kpi', 'KPI'], ['map', '지도'], ['hierarchy', '계층']];

  window.startDuo = function (o) {
    var duo = document.getElementById('duo');
    var slideW = duo.querySelector('.world-slide'), chartW = duo.querySelector('.world-chart');
    var holder = duo.querySelector('.sheets-in'), canvas = duo.querySelector('.dots'), tip = duo.querySelector('.world-tip');
    var ctx = canvas.getContext('2d');
    var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    var narrow = matchMedia('(max-width: 820px)');
    var rest = duo.dataset.home === 'chart' ? 24 : 50;
    var seam = rest, want = rest, W = 0, H = 0, form = 0, clock = 0, last = 0, turn = 0, hot = -1, hotDot = -1;
    var ptr = { x: -999, y: -999, in: false }, tilt = { x: 0, y: 0 };
    var slideBox, chartBox;

    var sheets = o.sheets.map(function (s, i) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'sheet'; b.style.width = '260px'; b.tabIndex = -1; b.setAttribute('aria-hidden', 'true');
      b.innerHTML = '<img alt="" draggable="false" src="' + s.src + '">';
      holder.appendChild(b);
      b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hot = i; });
      b.addEventListener('pointerleave', function () { if (hot === i) hot = -1; });
      b.addEventListener('click', function (e) { e.stopPropagation(); o.onSheet(i); });
      return { el: b, x: 0, y: 0, r: 0, s: 260, k: .06 + (i % 7) * .008 };
    });
    var order = o.dots.map(function (d, i) { return i; }).sort(function (a, b) { return gi(a) - gi(b) || a - b; });
    var dots = order.map(function (src, i) { return { src: src, g: gi(src), x: 0, y: 0, r: 0, k: .05 + (i % 9) * .008 }; });
    function gi(i) { return GROUPS.findIndex(function (g) { return g[0] === o.dots[i].group; }); }
    function rnd(i) { var v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); }

    // 화면이 느리게 갱신되어도 같은 시간에 도착하도록 다가가는 비율을 지난 시간에 맞춘다
    var span = 1;
    function ease(k) { return still ? 1 : 1 - Math.pow(1 - k, span); }

    function measure() {
      stale = true;
      W = duo.clientWidth; H = duo.clientHeight;
      var cw = chartW.clientWidth, ch = chartW.clientHeight, dpr = Math.min(2, devicePixelRatio || 1);
      canvas.width = cw * dpr; canvas.height = ch * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    // 각 세계에서 글 아래에 남는 자리
    function boxes() {
      function under(w) { var c = w.querySelector('.world-copy').getBoundingClientRect(), r = w.getBoundingClientRect(); return c.bottom - r.top; }
      if (narrow.matches) {
        slideBox = { x: 0, w: slideW.clientWidth, y: under(slideW), h: slideW.clientHeight - under(slideW) };
        chartBox = { x: 18, w: chartW.clientWidth - 36, y: under(chartW) + 16, h: chartW.clientHeight - under(chartW) - 32 };
      } else {
        var s = W * seam / 100, a = under(slideW) + 10, b = under(chartW) + 26;
        slideBox = { x: 0, w: s, y: a, h: H - a };
        chartBox = { x: s + W * .035, w: W - s - W * .035 - 48, y: b, h: H - b - 40 };
      }
    }

    var SHELVES = 3, boards = [0, 1, 2].map(function () { var d = document.createElement('div'); d.className = 'shelf'; holder.parentNode.insertBefore(d, holder); return d; });
    function shelfY(q) { return slideBox.y + slideBox.h * (.96 / SHELVES) * (q + 1); }

    /* ----- 종이 대형 ----- */
    function sheetAt(i, n) {
      var b = slideBox, t = clock, sw = Math.max(narrow.matches ? 104 : 120, Math.min(250, b.w * .3)), sh = sw * 9 / 16;
      var mode = (form + 3) % 4, p, q;
      if (mode === 0) { // 부채
        var spread = 1.5, a = -spread / 2 + spread * (i / (n - 1)) + Math.sin(t * .5) * .05;
        // 세 겹으로 펼친다. 안쪽 겹이 앞에 온다.
        var ring = i % 3, R0 = Math.max(b.w * .95, b.h * 1.4), R = R0 - ring * Math.max(sh * 1.15, b.h * .27), cx = b.w * .46, cy = b.y + sh * .7 + R0;
        return { x: cx + Math.sin(a) * R, y: cy - Math.cos(a) * R, r: a * 57.3, s: sw * 1.12, z: ring * n + i };
      }
      if (mode === 1) { // 벽
        var cols = Math.max(3, Math.ceil(b.w / (sw * .92)) + 1), rows = Math.ceil(n / cols), gx = sw * .98, gy = sh * 1.14, tall = rows * gy;
        p = i % cols; q = Math.floor(i / cols);
        var y = ((q * gy + (p % 2 ? -1 : 1) * t * 16) % tall + tall) % tall;
        return { x: p * gx + sw * .3, y: b.y + y - gy * .4, r: -5, s: sw * .9, z: i, cut: y < gy * .3 || y > tall - gy * .3 };
      }
      if (mode === 2) { // 소용돌이
        var an = i * 2.39996 + t * .16, rr = Math.sqrt((i + .5) / n);
        return { x: b.w * .47 + Math.cos(an) * rr * b.w * .52, y: b.y + b.h * .52 + Math.sin(an) * rr * b.h * .55, r: Math.sin(an) * 14, s: sw * (.42 + rr * .5), z: n - i };
      }
      // 책장: 종이를 책처럼 세워 선반에 꽂는다. 다섯 권마다 하나는 옆 책에 기댄다.
      var per = Math.ceil(n / SHELVES); p = i % per; q = Math.floor(i / per);
      var step = b.w * 1.02 / per, bw = Math.min(b.h / SHELVES * .8, step * 2.6) * (.86 + rnd(i) * .14), lean = p % 5 === 4 ? -76 : -90;
      return { x: step * (p + .5), y: shelfY(q) - bw / 2, r: lean, s: bw, z: q * per + p };
    }

    /* ----- 점 대형 ----- */
    var counts = GROUPS.map(function (g, k) { return dots.filter(function (d) { return d.g === k; }).length; });
    var firsts = counts.map(function (c, k) { return counts.slice(0, k).reduce(function (a, b) { return a + b; }, 0); });
    function bars() {
      var b = chartBox, top = Math.ceil(Math.max.apply(null, counts) / 2), st = Math.min(b.w / 15.4, (b.h - 66) / top), gap = Math.min(b.w / 6, Math.max(st * 2.6, 62));
      return { st: st, gap: gap, x0: b.x + (b.w - gap * 5) / 2 };
    }
    function dotAt(i, n) {
      var b = chartBox, d = dots[i], mode = form % 4;
      if (mode === 0) { // 카테고리별 막대
        var m = bars(), st = m.st, j = i - firsts[d.g];
        return { x: m.x0 + d.g * m.gap + (j % 2 - .5) * st, y: b.y + b.h - 34 - (Math.floor(j / 2) + .5) * st, r: st * .43 };
      }
      if (mode === 1) { // 고리
        var R = Math.min(b.w, b.h) * .46, inner = i % 2, a = (i / n) * TAU - TAU / 4 + clock * .08;
        return { x: b.x + b.w / 2 + Math.cos(a) * R * (inner ? .72 : 1), y: b.y + b.h / 2 + Math.sin(a) * R * (inner ? .72 : 1), r: R * (inner ? .068 : .088) };
      }
      if (mode === 2) { // 버블
        var u = (i * 0.618 + .13) % 1, v = u * .62 + rnd(i) * .38;
        return { x: b.x + 14 + u * (b.w - 36), y: b.y + b.h - 26 - v * (b.h - 52) + Math.sin(clock + i) * 3, r: 5 + rnd(i + 90) * rnd(i + 40) * Math.min(b.w, b.h) * .075 };
      }
      var f = i / (n - 1); // 꺾은선
      return { x: b.x + 10 + f * (b.w - 24), y: lineY(f, i), r: i % 7 === 0 || i === n - 1 ? 9 : 5 };
    }
    function lineY(f, i) { var b = chartBox; return b.y + b.h - 26 - (.06 + .72 * f * f + .1 * Math.sin(f * 15 + clock * .8) + .05 * rnd(i)) * (b.h - 40); }

    var fade = [1, 0, 0, 0];
    function drawDots() {
      var b = chartBox, n = dots.length, mode = form % 4, px = ptr.x, py = ptr.y, over = ptr.in && !narrow.matches && ptr.x > W * seam / 100;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var k = 0; k < 4; k++) fade[k] += ((k === mode ? 1 : 0) - fade[k]) * ease(.07);
      ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.globalAlpha = Math.max(fade[2], fade[3]);
      if (ctx.globalAlpha > .02) { ctx.beginPath(); ctx.moveTo(b.x, b.y); ctx.lineTo(b.x, b.y + b.h - 10); ctx.lineTo(b.x + b.w, b.y + b.h - 10); ctx.stroke(); }
      if (fade[3] > .02) {
        ctx.beginPath(); dots.forEach(function (d, i) { i ? ctx.lineTo(d.x, d.y) : ctx.moveTo(d.x, d.y); });
        ctx.globalAlpha = fade[3]; ctx.lineWidth = 4; ctx.strokeStyle = COLORS[0]; ctx.stroke();
        ctx.lineTo(b.x + b.w - 14, b.y + b.h - 11); ctx.lineTo(b.x + 10, b.y + b.h - 11); ctx.closePath(); ctx.globalAlpha = fade[3] * .14; ctx.fillStyle = COLORS[0]; ctx.fill();
      }
      var best = -1, bd = 34;
      dots.forEach(function (d, i) {
        var g = dotAt(i, n), kk = ease(d.k);
        d.x += (g.x - d.x) * kk; d.y += (g.y - d.y) * kk;
        var dist = over ? Math.hypot(d.x - px, d.y - py) : 999, swell = 1 + Math.max(0, 1 - dist / 120) * .55;
        d.r += (g.r * swell - d.r) * ease(.18);
        if (dist < bd) { bd = dist; best = i; }
      });
      hotDot = best;
      ctx.globalAlpha = 1;
      dots.forEach(function (d, i) {
        ctx.beginPath(); ctx.arc(d.x, d.y, Math.max(0, d.r), 0, TAU); ctx.fillStyle = COLORS[d.g]; ctx.fill();
        if (i === best) { ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); }
      });
      ctx.fillStyle = INK; ctx.textAlign = 'center';
      if (fade[0] > .05) {
        ctx.globalAlpha = fade[0]; ctx.textBaseline = 'alphabetic';
        var m = bars(), st = m.st;
        var fs = Math.max(12, Math.min(16, st * .52));
        GROUPS.forEach(function (gr, g) {
          var x = m.x0 + g * m.gap;
          ctx.font = '700 ' + fs + 'px "Pretendard Variable", Pretendard, sans-serif'; ctx.fillText(gr[1], x, b.y + b.h - 12);
          ctx.font = '900 ' + Math.max(15, st * .7) + 'px "Pretendard Variable", Pretendard, sans-serif'; ctx.fillText(counts[g], x, b.y + b.h - 34 - Math.ceil(counts[g] / 2) * st - 8);
        });
      }
      if (fade[1] > .05) {
        ctx.globalAlpha = fade[1]; ctx.textBaseline = 'middle'; ctx.fillStyle = COLORS[0];
        ctx.font = '900 ' + Math.min(b.w, b.h) * .24 + 'px "Pretendard Variable", Pretendard, sans-serif'; ctx.fillText('50', b.x + b.w / 2, b.y + b.h / 2);
      }
      ctx.globalAlpha = 1;
      canvas.style.cursor = best >= 0 ? 'pointer' : '';
    }

    function drawSheets() {
      var n = sheets.length;
      holder.parentNode.classList.toggle('is-shelf', form % 4 === 0);
      boards.forEach(function (d, q) { d.style.top = shelfY(q) + 'px'; });
      sheets.forEach(function (s, i) {
        var g = sheetAt(i, n), k = ease(s.k), big = i === hot;
        if (g.cut) { s.x = g.x; s.y = g.y; } // 벽이 한 바퀴 돌 때 화면을 가로지르지 않게 한다
        s.x += (g.x - s.x) * k; s.y += (g.y - s.y) * k; s.r += ((big ? 0 : g.r) - s.r) * (big ? ease(.2) : k); s.s += (g.s * (big ? 1.35 : 1) - s.s) * (big ? ease(.2) : k);
        s.el.style.transform = 'translate(' + (s.x - 130).toFixed(1) + 'px,' + (s.y - 73).toFixed(1) + 'px) rotate(' + s.r.toFixed(2) + 'deg) scale(' + (s.s / 260).toFixed(4) + ')';
        s.el.style.zIndex = big ? 190 : g.z;
      });
      if (!narrow.matches && !still) {
        tilt.x += ((ptr.in ? (ptr.y / H - .5) * -6 : 0) - tilt.x) * ease(.06); tilt.y += ((ptr.in ? (ptr.x / W - .5) * 9 : 0) - tilt.y) * ease(.06);
        holder.style.transform = 'rotateX(' + tilt.x.toFixed(2) + 'deg) rotateY(' + tilt.y.toFixed(2) + 'deg)';
      }
    }

    function showTip() {
      var name = hot >= 0 ? o.sheets[hot].name : hotDot >= 0 ? o.dots[dots[hotDot].src].name : '';
      tip.classList.toggle('is-on', !!name);
      if (!name) return;
      if (tip.textContent !== name) tip.textContent = name;
      tip.dataset.w = hot >= 0 ? 'slide' : 'chart';
      var x = Math.min(W - tip.offsetWidth - 8, Math.max(8, ptr.x + 16)), y = Math.max(8, ptr.y - 48);
      tip.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    }

    function frame(now) {
      raf = 0;
      var gap = Math.max(0, (now - last) / 1000 || 0), dt = Math.min(.05, gap); last = now; span = Math.min(60, gap * 60);
      if (hot < 0 && hotDot < 0) { clock += dt; turn += dt; }
      if (turn > 5 && !still) { turn = 0; form++; }
      // 경계가 움직일 때만 배치를 다시 잰다
      if (!narrow.matches && Math.abs(want - seam) > .02) {
        seam += (want - seam) * ease(.07);
        duo.style.setProperty('--seam', seam.toFixed(2) + '%'); stale = true;
      }
      if (stale) { boxes(); stale = false; }
      drawSheets(); drawDots(); showTip();
      if (seen && !document.hidden && !still) raf = requestAnimationFrame(frame);
    }
    var raf = 0, seen = true;
    var stale = true;
    function wake() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }

    duo.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var r = duo.getBoundingClientRect(); ptr.x = e.clientX - r.left; ptr.y = e.clientY - r.top; ptr.in = true;
      var onSlide = ptr.x < W * seam / 100;
      want = rest === 50 ? (onSlide ? 60 : 40) : (onSlide ? 38 : 24);
      if (still) wake();
    });
    duo.addEventListener('pointerleave', function () { ptr.in = false; hot = -1; hotDot = -1; want = rest; wake(); });
    duo.addEventListener('focusin', function (e) { if (e.target.matches('.world-go')) { want = e.target.closest('.world-slide') ? Math.max(rest, 38) + (rest === 50 ? 10 : 0) : rest === 50 ? 40 : 24; wake(); } });
    canvas.addEventListener('click', function (e) {
      if (hotDot >= 0) { o.onDot(dots[hotDot].src); return; }
      form++; turn = 0; wake();
    });
    holder.addEventListener('click', function () { form++; turn = 0; wake(); });
    new ResizeObserver(function () { measure(); wake(); }).observe(duo);
    new IntersectionObserver(function (es) { seen = es[0].isIntersecting; if (seen) wake(); }).observe(duo);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) wake(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); wake(); });

    measure(); boxes();
    sheets.forEach(function (s) { s.x = slideBox.w * .5; s.y = H + 120; });
    dots.forEach(function (d, i) { d.x = chartBox.x + chartBox.w * rnd(i); d.y = -40 - rnd(i + 9) * 200; });
    wake();
  };
})();
