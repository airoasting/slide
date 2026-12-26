/** 분포와 추이 차트. 함수마다 c(크기, 자료, 필드 이름, 설정)를 받아 SVG 조각을 돌려준다. */
import { K, num, gap, textWidth, wrap, text, plate, tip, box, line, points, shape, trail, flag, ruler, scale, ticks, tickText, crosses, ruled, spread, shade, shadeKey, quantile, places, josa, uniq, total, hot, tones, day, axisNames, parts, minus, filled, blank, shortDate, timeAxis, runs, skipped, apart } from './kit.mjs';

/** 라인의 배경에 제도 시행이나 사건 전후 같은 기간을 칠한다. from이나 to를 빼면 처음부터, 끝까지다. */
export function periods(c, xs, x, left, end) {
  return (c.o.bands ?? []).map((b, n) => {
    const i = b.from == null ? 0 : xs.indexOf(b.from), j = b.to == null ? xs.length - 1 : xs.indexOf(b.to);
    if (i < 0 || j < 0) throw new Error(`bands에 적은 시점이 data에 없습니다: ${i < 0 ? b.from : b.to}`);
    const a = x(i), z = x(j), tw = textWidth(b.label, 13, 700);
    return `<rect x="${a.toFixed(1)}" y="22" width="${Math.max(2, z - a).toFixed(1)}" height="${(c.h - 52).toFixed(1)}" fill="${K.sand}" opacity="${n % 2 ? .9 : .45}"/>` + (b.from == null ? '' : line(a, 22, a, c.h - 30, K.ink, 1.5, '5 4')) + (b.to == null ? '' : line(z, 22, z, c.h - 30, K.ink, 1.5, '5 4')) + text(Math.max(0, Math.min(a, end - tw)), 10, b.label, { weight: 700 });
  }).join('');
}

/** 두 선 사이에 시점마다 버팀목을 세운다. 버팀목의 길이가 차이이고, 순위가 뒤집힌 뒤에는 빨갛다. */
export function ladder(c, xs, find, x, y) {
  const [a, b] = c.o.between, d = xs.map(q => minus(find(q, a), find(q, b))), room = Math.abs(x(1) - x(0)), wide = Math.min(24, room * .5), last = xs.length - 1, most = Math.max(...d.map(v => textWidth(v == null ? '' : gap(v), 13, 800))) + 6, fs = most < room ? 13 : 12, turn = d.findIndex((v, i) => i && v != null && d[i - 1] != null && v * d[i - 1] < 0), held = [];
  // 자리가 모자라면 마지막과 순위가 뒤집힌 앞뒤를 먼저 적고, 남는 자리에 나머지를 적는다
  uniq([last, turn, turn - 1, 0, ...d.map((_, i) => i)]).forEach(i => { if (d[i] == null) return; const q = textWidth(gap(d[i]), fs, 800) / 2; if (held.every(p => Math.abs(p.x - x(i)) > p.q + q + 1)) held.push({ i, x: x(i), q }); });
  c.key(d.some(v => v < 0) && ['hatch', `${b}에 뒤진 폭`], d.some(v => v > 0) && ['red', `앞선 폭`], ['note', `맨 아래 숫자는 ${a}에서 ${josa(b, '을', '를')} 뺀 값`]);
  return d.map((v, i) => {
    if (v == null) return '';
    const p = y(find(xs[i], a)), q = y(find(xs[i], b)), top = Math.min(p, q), tall = Math.abs(p - q), on = held.some(p => p.i === i), X = x(i);
    return (v ? box(X - wide / 2, top, wide, tall, v > 0 ? 'red' : 'hatch', `${shortDate(xs[i])} ${a}과 ${b}의 차이|${gap(v, c.u)}`) : '') + (!on ? '' : text(X, c.h + 11, gap(v), { size: fs, weight: 800, at: 'middle', fill: v > 0 ? K.red : K.ink }));
  }).join('');
}

/** 라인의 두 계열 사이를 칠한다. 앞 계열이 높으면 옅은 빨강, 낮으면 빗금이고 만나는 곳에서 나눈다. */
export function between(c, xs, find, x, y) {
  if (!c.o.between) return '';
  const [a, b] = c.o.between, seen = new Set(), lost = [a, b].find(s => !c.rows.some(r => r[c.e.series] === s));
  if (lost) throw new Error(`between에 적은 계열이 data에 없습니다: ${lost}`);
  const out = xs.slice(1).map((q, k) => {
    const [a0, b0, a1, b1] = [find(xs[k], a), find(xs[k], b), find(q, a), find(q, b)];
    if ([a0, b0, a1, b1].some(v => v == null)) return '';
    const d0 = a0 - b0, d1 = a1 - b1, t = d0 * d1 < 0 ? d0 / (d0 - d1) : null, X = [x(k), x(k + 1)], note = `${shortDate(q)} ${a}과 ${b}의 차이|${gap(d1, c.u)}`, fill = (list, d) => { if (!d) return ''; const tone = d > 0 ? 'rose' : 'hatch'; seen.add(tone); return `<path d="${points(list, true)}" fill="${K[tone]}"${tip(note)}/>`; };
    if (t == null) return fill([[X[0], y(a0)], [X[1], y(a1)], [X[1], y(b1)], [X[0], y(b0)]], d0 || d1);
    const meet = [X[0] + (X[1] - X[0]) * t, y(a0 + (a1 - a0) * t)];
    return fill([[X[0], y(a0)], meet, [X[0], y(b0)]], d0) + fill([meet, [X[1], y(a1)], [X[1], y(b1)]], d1);
  }).join('');
  c.key(seen.has('rose') && ['rose', `${a} 쪽이 높음`], seen.has('hatch') && ['hatch', `${b} 쪽이 높음`]);
  return out;
}

/** 라인. 결론 계열만 굵은 빨강이고 나머지는 선 끝에 이름을 단다. 값이 일찍 끝난 계열은 끝난 자리에 이름을 단다. */
export function lineChart(c) { return zipper(c) ?? lines(c); }

/** 선 여러 개. 따라잡는 이야기가 아니면 이 그림을 쓴다. */
export function lines(c) {
  const { rows, e, u } = c, axis = timeAxis(rows.map(r => r[e.x])), xs = axis.xs, rungs = c.o.between && !c.o.bands && xs.length > 2 && xs.length <= 16 && c.o.between.every(s => rows.some(r => r[e.series] === s)), band = !rungs && c.o.between && c.h > 230 && xs.length <= 24 ? 62 : 0, w = c.w, h = c.h - band - (rungs ? 22 : 0); c = { ...c, h }; const ss = e.series ? uniq(rows.map(r => r[e.series])) : [''], find = (x, s) => rows.find(r => r[e.x] === x && (!e.series || r[e.series] === s))?.[e.y] ?? null;
  const vals = rows.map(r => r[e.y]).filter(v => v != null);
  const marks = [].concat(c.o.mark ?? []);
  if (w < 480 && marks.length > 1) c.room(320);
  if (!vals.length) throw new Error('자료 없음: 그릴 값이 하나도 없습니다.');
  c.key((axis.gone.length || rows.some(r => r[e.y] == null)) && ['none', (l => `선이 끊긴 곳은 자료 없음(${l.slice(0, 3).join(', ')}${l.length > 3 ? ` 외 ${l.length - 3}곳` : ''})`)(axis.gone.map(s => shortDate(s, true)).concat(rows.filter(r => r[e.y] == null).map(r => `${shortDate(r[e.x], true)}${e.series ? ` ${r[e.series]}` : ''}`)))]);
  const lo = Math.min(...vals), hi = Math.max(...vals), pad = (hi - lo) * .08 || Math.abs(hi) * .1 || 1, yt = ticks(lo < 0 ? lo - pad : Math.max(0, lo - pad), hi + pad, 4);
  const left = Math.max(...yt.map(t => textWidth(num(t), 12, 500))) + (rungs ? 26 : 12), lastOf = s => xs.map(q => find(q, s)).findLast(v => v != null) ?? null, right = Math.max(...ss.map(s => textWidth(`${s} ${num(lastOf(s))}`.trim(), 14, 800)), 30) + 20;
  const x = i => left + (w - left - right) * axis.at(i), y = scale(Math.min(yt[0], lo - pad), Math.max(yt.at(-1), hi + pad), h - 30, c.o.bands || marks.length > 1 ? 72 : 44);
  if (lo > 0 && y(0) > h - 24 && (c.o.between || (hi - lo) / hi < .25)) c.key(['note', '세로축은 0부터가 아님']);
  // 좁으면 달을 숫자만 적어 빠지는 달이 없게 한다
  const tight = rungs && axis.names.every(s => /^\d+월$/.test(s)) && x(1) - x(0) < 34 && x(1) - x(0) > 15;
  let out = periods(c, xs, x, left, w - right) + (rungs ? ladder(c, xs, find, x, y) : between(c, xs, find, x, y)) + crosses(xs.map((_, i) => x(i)), yt.map(y)) + yt.map(t => text(left - (rungs ? 24 : 10), y(t), num(t), { size: 12, at: 'end', fill: K.sub })).join('') + (tight ? axis.names.map((s, i) => text(x(i), h - 11, i ? s.replace('월', '') : s, { size: 12, at: 'middle', fill: K.sub })).join('') : axisNames(axis.names, xs.map((_, i) => x(i)), h - 11));
  if (lo < 0) out += line(left, y(0), w - right, y(0), K.ink, 1.5);
  const ends = [], others = ss.filter(s => !hot(c, s));
  [...ss].sort((a, b) => hot(c, a) - hot(c, b)).forEach(s => {
    const on = hot(c, s) || ss.length === 1, p = xs.map((q, i) => { const v = find(q, s); return [x(i), v == null ? null : y(v)]; }), end = p.findLastIndex(q => q[1] != null);
    if (end < 0) { c.key(['none', `자료 없음: ${s}`]); return; }
    ends.push({ s, end, y: p[end][1] });
    out += trail(p, on ? K.red : K.edge, on ? 4 : 2.5, on ? '' : ['', '8 5', '2 5', '14 5 2 5'][others.indexOf(s) % 4]) + p.map(([px, py], i) => py == null ? '' : `<rect x="${(px - 5).toFixed(1)}" y="${(py - 5).toFixed(1)}" width="10" height="10" fill="${on ? K.red : K.edge}" opacity="${i === end ? 1 : 0}"${tip(`${shortDate(xs[i])} ${s}|${num(find(xs[i], s), u)}`)}/>`).join('');
  });
  if (e.series) uniq(ends.map(p => p.end)).forEach(k => { out += spread(ends.filter(p => p.end === k), 20, 12, h - 34).map(p => text(x(k) + (rungs ? 18 : 14), p.y, `${p.s} ${num(lastOf(p.s))}`, { size: 14, weight: hot(c, p.s) ? 800 : 600, halo: true })).join(''); });
  // 강조한 선은 처음 값도 적어, 얼마에서 얼마로 갔는지 축을 보지 않고 읽게 한다
  const main = ss.length === 1 ? ss[0] : ss.find(s => hot(c, s)), b0 = main == null ? -1 : xs.findIndex(q => find(q, main) != null), e0 = main == null ? -1 : xs.findLastIndex(q => find(q, main) != null);
  const first = [];
  if (rungs && b0 >= 0 && b0 < e0) { const v0 = find(xs[b0], main), tw = textWidth(num(v0), 14, 800), side = Math.min(24, (x(1) - x(0)) * .5) / 2 + 5, high = main !== c.o.between[0]; if (!high && x(1) - x(0) > tw + side * 2 && y(v0) - y(find(xs[1], main) ?? v0) < 14) { out += text(x(b0) + side, y(v0) - 19, num(v0), { size: 14, weight: 800, fill: K.red, halo: true }); first.push([x(b0) + side, y(v0) - 28, x(b0) + side + tw, y(v0) - 10]); } else c.key(['note', `${main} 첫 값 ${num(v0, u)}`]); }
  else if (b0 >= 0 && b0 < e0) { const v0 = find(xs[b0], main), next = xs.slice(b0 + 1).map(q => find(q, main)).find(v => v != null), near = d => ss.some(s => { const v = s === main ? null : find(xs[b0], s); return v != null && (y(v0) - y(v)) * d > 0 && Math.abs(y(v0) - y(v)) < 34; }), rise = y(v0) - y(next) > 6, up = rise ? near(-1) && !near(1) : !near(1), Y0 = y(v0) + (up ? -16 : 17); first.push([x(b0) + 5, Y0 - 9, x(b0) + 5 + textWidth(num(v0), 14, 800), Y0 + 9]); out += text(x(b0) + 5, y(v0) + (up ? -16 : 17), num(v0), { size: 14, weight: 800, fill: K.red, halo: true }); }
  if (ss.length === 1 && e0 >= 0 && !e.series) out += text(x(e0) + 12, y(find(xs[e0], main)), num(find(xs[e0], main)), { size: 14, weight: 800, fill: K.red, halo: true });
  if (band) {
    const [a, b] = c.o.between, d = xs.map(q => minus(find(q, a), find(q, b))), room = xs.length > 1 ? x(1) - x(0) : 60, most = Math.max(...d.map(v => Math.abs(v ?? 0))) || 1, full = room > Math.max(...d.map(v => textWidth(v == null ? '' : gap(v), 12, 800))) + 5, mid = h + 30, amp = 14;
    // 차이의 크기를 달마다 위아래로 세워, 언제 뒤집혔고 얼마나 벌어졌는지 읽는다
    out += line(left - 4, mid, w - right + 6, mid, K.ink, 1.4) + d.map((v, i) => v == null ? '' : box(x(i) - Math.min(16, room * .3), v > 0 ? mid - amp * v / most : mid, Math.min(32, room * .6), amp * Math.abs(v) / most, v > 0 ? 'red' : 'hatch', `${shortDate(xs[i])} 차이|${gap(v, u)}`) + (full || i === 0 || i === xs.length - 1 ? text(x(i), v > 0 ? mid - amp * v / most - 9 : mid + amp * Math.abs(v) / most + 9, gap(v), { size: 12, weight: 800, at: 'middle', fill: v > 0 ? K.red : K.ink }) : '')).join('');
    c.key(['note', `맨 아래는 ${a}에서 ${josa(b, '을', '를')} 뺀 값`]);
  }
  // 깃발이 여럿이면 앞의 깃발과 겹치지 않는 높이와 방향을 찾고, 자리가 없으면 범례에 적는다
  const spots = marks.map(m => ({ m, i: xs.indexOf(m.x), v: find(m.x, m.series ?? ss.find(s => hot(c, s)) ?? ss[0]) })), miss = spots.filter(p => p.i < 0 || p.v == null), put = [], W = w - right;
  if (miss.length) c.key(['note', `값이 없어 깃발을 못 꽂은 시점: ${miss.map(p => `${p.m.x} ${p.m.label ?? ''}`.trim()).join(', ')}`]);
  // 깃발이 선을 덮지 않도록 위아래와 좌우를 바꿔 가며 가장 빈 자리를 고른다
  const way = ss.flatMap(s => { const p = xs.map((q, i) => [x(i), find(q, s)]); return p.flatMap(([a, v], i) => { const [b, z] = p[i + 1] ?? []; return v == null || z == null ? [] : Array.from({ length: 13 }, (_, k) => [a + (b - a) * k / 12, y(v) + (y(z) - y(v)) * k / 12]); }); });
  return out + spots.filter(p => !miss.includes(p)).sort((a, b) => a.i - b.i).map(({ m, i, v }) => {
    const X = x(i), Y = y(v), tw = textWidth(m.label, 13, 800) + 24, hit = (a, b) => a[0] < b[2] + 3 && a[2] > b[0] - 3 && a[1] < b[3] + 3 && a[3] > b[1] - 3;
    const area = ({ left, pole, down }) => { const l = left ? X >= tw : X + tw > W && X >= tw, a = l ? X - tw : Math.min(X, W - tw), t = down ? Y + pole : Y - pole - 25; return [a, t, a + tw, t + 25]; };
    const all = [16, 7, 30, 46, 62, 80].flatMap(pole => [false, true].flatMap(down => [true, false].map(left => ({ left, pole, down })))).filter(s => { const b = area(s); return b[0] >= 0 && b[1] >= (c.o.bands ? 26 : 0) && b[3] < h - 32 && put.every(q => !hit(b, q) && !hit([X, Math.min(Y, b[1]), X, Math.max(Y, b[3])], q)); });
    const cost = s => { const b = area(s); return way.filter(([a, t]) => a > b[0] - 2 && a < b[2] + 2 && t > b[1] - 4 && t < b[3] + 4).length * 10 + (first.some(q => hit(b, q)) ? 400 : 0) + (s.down ? 8 : 0) + (s.left ? 0 : 3) + s.pole * .3; }, seat = all.sort((a, b) => cost(a) - cost(b))[0];
    if (!seat) { c.key(['note', `${shortDate(m.x)}: ${m.label}`]); return ''; }
    put.push(area(seat), [X - 1, Math.min(Y, area(seat)[1]), X + 1, Math.max(Y, area(seat)[3])]);
    return flag(X, Y, m.label, W, seat);
  }).join('');
}

/** 영역. 한 계열의 비중이 커지는 이야기면 쐐기로, 아니면 쌓은 면으로 그린다. */
export function area(c) { return wedge(c) ?? layers(c); }

/** 쐐기. 시점마다 100%짜리 널 하나를 가로로 뉘고 아래로 쌓는다. 결론 계열이 널 사이에 박혀 나머지를 양쪽으로 밀어내며, 벌어진 폭이 비중이다. */
export function wedge(c) {
  const { w, h, rows, e, u } = c, axis = timeAxis(rows.map(r => r[e.x])), xs = axis.xs, n = xs.length, names = uniq(rows.map(r => r[e.series])), star = names.filter(s => hot(c, s)), find = (x, s) => rows.find(r => r[e.x] === x && r[e.series] === s)?.[e.y] ?? null, small = w < 480;
  if (star.length !== 1 || names.length < 2 || names.length > 5 || n < 4 || n > 16 || axis.gone.length || rows.some(r => !(r[e.y] >= 0) || r[e.y] == null) || xs.some(x => names.some(s => find(x, s) == null))) return null;
  const sums = xs.map(x => total(names.map(s => find(x, s)))); if (sums.some(v => !v)) return null;
  const rate = (i, s) => find(xs[i], s) / sums[i], others = names.filter(s => s !== star[0]).sort((a, b) => rate(n - 1, b) - rate(n - 1, a)), order = [others[0], star[0], ...others.slice(1)], first = rate(0, star[0]), last = rate(n - 1, star[0]), top = small ? 38 : 34, rh = (h - top) / n;
  if (small) c.room(top + n * 24);
  if (last < first * 1.3 || last < .12 || last > .8 || rh < (small ? 15 : 17)) return null;
  const lw = Math.max(...axis.names.map(s => textWidth(s, 13, 700))) + 10, sumsText = sums.map(v => num(v)), head = small ? '전체' : `전체(${u.trim() || e.y})`, rw = Math.max(textWidth(head, 12, 700), ...sumsText.map(s => textWidth(s, 13, 600))) + 12, X = v => lw + (w - lw - rw) * v, air = Math.min(4, rh * .14), tone = Object.fromEntries([[star[0], 'red'], ...others.map((s, i) => [s, ['sand', 'hatch', 'ink', 'paper'][i]])]);
  const edge = (i, j) => total(order.slice(0, j).map(s => rate(i, s))), mid = (i, k, j) => (edge(i, j) + edge(Math.max(0, Math.min(n - 1, k)), j)) / 2, pct = v => num(v * 100, '%', 0);
  if ([0, n - 1].some(i => total(order.map(s => Math.round(rate(i, s) * 100))) !== 100)) c.key(['note', '비중은 반올림해 합이 100%가 아닐 수 있음']);
  c.key(['note', '널 한 줄이 한 시점의 100%']);
  let out = text(w, top - 12, head, { size: 12, weight: 700, at: 'end', fill: K.sub }) + apart(order.map((s, j) => { const l = wrap(s, small ? 58 : 130, small ? 12 : 14, 800, 2); return { s, l, x: X((edge(0, j) + edge(0, j + 1)) / 2), w: Math.max(...l.map(q => textWidth(q, small ? 12 : 14, 800))) }; }), lw, w - rw + 4, 6).map(p => text(p.x, top - 12 - (p.l.length - 1) * 7.5, p.l, { size: small ? 12 : 14, weight: 800, at: 'middle', fill: p.s === star[0] ? K.red : K.ink })).join('');
  xs.forEach((x, i) => {
    const y = top + rh * i, y1 = y + rh - air, m = (y + y1) / 2, ends = i === 0 || i === n - 1;
    order.forEach((s, j) => {
      const v = rate(i, s); if (!v) return;
      const side = k => [[X(mid(i, i - 1, k)), y], [X(edge(i, k)), m], [X(mid(i, i + 1, k)), y1]], on = s === star[0], cx = X((edge(i, j) + edge(i, j + 1)) / 2), t = tone[s], say = pct(v), fs = (on ? ends ? [Math.min(20, rh - 4), 14, 13] : [13] : [12]).find(q => textWidth(say, q, 800) + (small ? 1 : 3) < v * (w - lw - rw)) ?? 12;
      out += shape([...side(j), ...side(j + 1).reverse()], t, `${axis.names[i]} ${s}|${num(find(x, s), u)} (${say})`) + ((on || ends) && textWidth(say, fs, 800) + (small ? 0 : 3) < v * (w - lw - rw) ? text(cx, m, say, { size: fs, weight: on ? 800 : 600, at: 'middle', fill: on ? 'var(--sc-on-red)' : t === 'ink' ? K.paper : K.ink, halo: t === 'hatch' }) : '');
    });
    out += text(0, m, axis.names[i], { weight: ends ? 800 : 500, fill: ends ? K.ink : K.sub }) + text(w, m, sumsText[i], { weight: ends ? 800 : 500, at: 'end', fill: ends ? K.ink : K.sub });
  });
  return out;
}

/** 쌓은 면. 결론 계열을 바닥에 깔고, 첫 시점과 마지막 시점의 비중을 적는다. 한 계열이라도 빈 때는 쌓지 않고 비워 둔다. */
export function layers(c) {
  parts(c, c.e.y, c.e.x, '. 그때는 비워 둠');
  const { w, h, rows, e, u } = c, axis = timeAxis(rows.map(r => r[e.x])), xs = axis.xs, ss = uniq(rows.map(r => r[e.series])).sort((a, b) => hot(c, b) - hot(c, a)), tone = Object.assign(tones(c, ss), Object.fromEntries(ss.filter(s => hot(c, s)).slice(1).map(s => [s, 'rose']))), find = (x, s) => rows.find(r => r[e.x] === x && r[e.series] === s)?.[e.y] ?? null;
  const whole = xs.map(x => ss.every(s => find(x, s) != null)), spans = runs(xs, (_, i) => whole[i]), sums = xs.map((x, i) => whole[i] ? total(ss.map(s => find(x, s))) : 0);
  if (!spans.length) throw new Error('모든 계열의 값이 함께 있는 시점이 없어 쌓을 수 없습니다. 라인 차트를 쓰세요.');
  if (xs.length < 2) throw new Error('시점이 하나뿐입니다. 구성만 견줄 때는 비율 막대나 누적 막대 차트를 쓰세요.');
  if (axis.gone.length) c.key(['none', `빠진 때 ${axis.gone.length}곳은 비워 둠`]);
  const yt = ticks(0, Math.max(...sums), 4), post = w < 480 ? 34 : 46, axisW = textWidth(num(yt.at(-1)), 12, 500) + 12, left = axisW, right = Math.max(...ss.map(s => textWidth(s, 14, 800))) + 18 + post, x = i => left + post + 10 + (w - left - post - 10 - right) * axis.at(i), y = scale(0, Math.max(...sums), h - 30, 24), first = spans[0][0], end = spans.at(-1).at(-1);
  let base = xs.map(() => 0), names = [], out = yt.map(t => text(left + post + 4, y(t), num(t), { size: 12, at: 'end', fill: K.sub }) + line(left + post + 6, y(t), left + post + 10, y(t), K.edge)).join('') + axisNames(axis.names, xs.map((_, i) => x(i)), h - 11);
  ss.forEach((s, k) => {
    const top = base.map((b, i) => b + (whole[i] ? find(xs[i], s) : 0));
    out += spans.map(p => { const q = p.length > 1 ? p.map(i => [x(i), i]) : [[x(p[0]) - 4, p[0]], [x(p[0]) + 4, p[0]]]; return shape([...q.map(([X, i]) => [X, y(top[i])]), ...q.map(([X, i]) => [X, y(base[i])]).reverse()], tone[s], `${s}|${shortDate(xs[p.at(-1)])} ${num(find(xs[p.at(-1)], s), u)}`); }).join('');
    base = top;
  });
  if ([first, end].some(i => total(ss.map(s => Math.round(find(xs[i], s) / sums[i] * 100))) !== 100)) c.key(['note', '비중은 반올림해 합이 100%가 아닐 수 있음']);
  // 양 끝에 100%짜리 자를 세워, 가운데의 양과 따로 비중을 잰다
  [[first, 0], [end, x(end) + 10]].forEach(([i, X], side) => {
    let run = 0;
    out += text(X + post / 2, 11, [`${shortDate(xs[i])} 비중`, shortDate(xs[i])].find(s => textWidth(s, 12, 700) <= post + 10) ?? '비중', { size: 12, weight: 700, at: 'middle', fill: K.sub });
    ss.forEach((s, k) => {
      const v = find(xs[i], s) / sums[i], t = v * (h - 54), Y = h - 30 - run - t, on = hot(c, s) || !k; run += t;
      out += box(X, Y, post, t, tone[s], `${shortDate(xs[i])} ${s}|${num(v * 100, '%')}`) + (on ? '' : t > 15 ? text(X + post / 2, Y + t / 2, num(v * 100, '%', 0), { size: 12, at: 'middle', fill: tone[s] === 'ink' ? K.paper : K.ink, halo: tone[s] === 'hatch' }) : '');
      if (on) out += t > 15 ? text(X + post / 2, Y + t / 2, num(v * 100, '%', 0), { size: Math.min(t - 3, post > 40 ? 18 : 14), weight: 800, at: 'middle', fill: tone[s] === 'red' ? 'var(--sc-on-red)' : K.ink }) : plate(X + post / 2, Y - 11, num(v * 100, '%', 0), { size: 14, weight: 800, at: 'middle', fill: K.red });
      if (side) names.push({ s, y: Y + t / 2 });
    });
    out += `<path pointer-events="none" d="${Array.from({ length: 9 }, (_, k) => `M${side ? X : X + post} ${(h - 30 - (h - 54) * (k + 1) / 10).toFixed(1)}h${(side ? 1 : -1) * (k === 4 ? 9 : 5)}`).join('')}" stroke="${K.ink}"/>`;
  });
  return out + spread(names, 20, 30, h - 36).map(p => text(x(end) + post + 16, p.y, p.s, { size: 14, weight: hot(c, p.s) ? 800 : 600, halo: true })).join('') + line(0, h - 30, post, h - 30, K.ink, 2) + line(x(first), h - 30, x(end) + post + 10, h - 30, K.ink, 2);
}
export function sparkline(c) { return locks(c) ?? pegs(c); }

/** 막대를 깐 추세선. 크게 드나든 날이 없거나 최소선이 없을 때 쓴다. */
export function pegs(c) {
  const { w, h, rows, e, u } = c, axis = timeAxis(rows.map(r => r[e.x])), xs = axis.xs, v = xs.map(q => rows.find(r => r[e.x] === q)?.[e.y] ?? null), known = v.filter(q => q != null);
  if (!known.length) throw new Error('자료 없음: 그릴 값이 하나도 없습니다.');
  if (known.length < v.length) c.key(['none', `선이 끊긴 ${v.length - known.length}곳은 자료 없음`]);
  const end = v.findLastIndex(q => q != null), last = v[end], min = Math.min(...known), max = Math.max(...known), when = shortDate(xs[end]), right = Math.max(textWidth(num(last), 24, 800), textWidth(when, 12, 600)) + 28;
  const x = i => 6 + (w - right - 12) * axis.at(i), floor = c.o.floor, y = scale(Math.min(min, floor?.value ?? min), Math.max(max, floor?.value ?? max), h - 84, 54), lo = v.indexOf(min), hi = v.indexOf(max), a = c.o.highlight === 'max' ? hi : lo, b = a === lo ? hi : lo, ty = Math.max(24, y(last));
  const more = known.filter(q => q === v[a]).length - 1, from = hi < lo === (a === lo) ? b : -1, fall = from < 0 ? 0 : v[a] - v[b], ruleX = Math.min(w - right - 8, x(a) + 0), pct = fall && v[b] > 0 && v[a] > 0 ? `(${fall > 0 ? '+' : ''}${num(fall / v[b] * 100, '%', 0)})` : '', gauge = `${gap(fall, u)} ${pct}`.trim();
  c.key(min > 0 && ['note', `세로축은 0부터가 아님`], more > 0 && ['note', `${a === lo ? '최저' : '최고'}가 같은 날이 ${more + 1}일`]);
  if (floor) c.key(['line-gold', `${floor.label ?? '최소선'} ${num(floor.value, u)}`], ['note', min < floor.value ? `최소선 아래로 ${num(floor.value - min, u)}` : `최저 때도 ${num(min - floor.value, u)} 여유`]);
  const beat = Math.max(1, Math.ceil((Math.max(...axis.names.map(n => textWidth(n, 12, 500))) + 10) / (Math.abs(x(v.length - 1) - x(0)) / (v.length - 1 || 1) || 1)));
  const say = i => `${shortDate(xs[i])} ${num(v[i], u)}`, bw = textWidth(say(b), 13, 700) / 2;
  // 기준선(없으면 최저점)에서 값까지 하루에 하나씩 막대를 세운다. 짧은 막대가 여유가 적은 날이다.
  const ground = floor?.value ?? min, gapX = xs.length > 1 ? x(1) - x(0) : 20, sw = Math.max(1.5, Math.min(12, gapX * .56)), stakes = hole => v.map((q, i) => { if (q == null || q === ground) return ''; const l = x(i) - sw / 2, t = Math.min(y(q), y(ground)), b = Math.max(y(q), y(ground)), cut = hole && l + sw > hole[0] && l < hole[2] && t < hole[3] && b > hole[1], kind = i === a || q < ground ? 'red' : 'sand'; return (cut ? [[t, hole[1]], [hole[3], b]].filter(([m, n]) => n - m > 2) : [[t, b]]).map(([m, n]) => box(l, m, sw, n - m, kind)).join(''); }).join('');
  c.key(['sand', floor ? `막대 길이는 ${floor.label ?? '최소선'}까지의 여유` : '막대 길이는 최저보다 많은 만큼']);
  // 떨어진 폭은 선이 지나지 않는 자리에만 적고, 없으면 범례로 보낸다
  const seen = runs(v, q => q != null).flatMap(p => p.flatMap((i, k) => k ? Array.from({ length: 13 }, (_, t) => [x(i - 1) + (x(i) - x(i - 1)) * t / 12, y(v[i - 1]) + (y(v[i]) - y(v[i - 1])) * t / 12]) : [[x(i), y(v[i])]]));
  const spot = !fall || Math.abs(y(v[a]) - y(v[b])) < 40 ? null : [1, -1].flatMap(d => [[gauge], [gap(fall, u), pct].filter(Boolean)].flatMap(list => [.5, .62, .38, .74, .26].map(t => { const Y = y(v[b]) + (y(v[a]) - y(v[b])) * t, tw = Math.max(...list.map(q => textWidth(q, 14, 800))), X = d > 0 ? ruleX + 14 : ruleX - 10 - tw, hh = list.length * 9 + 4; return { list, d, X, Y, ok: X > 0 && X + tw < (Y + hh < ty - 24 || Y - hh > ty + 32 ? w : w - right) && !seen.some(([p, q]) => p > X - 5 && p < X + tw + 5 && Math.abs(q - Y) < hh) }; }))).find(p => p.ok);
  if (fall && !spot) c.key(['line-red', `${say(b)}에서 ${gauge}`]);
  const wash = !spot ? 0 : Math.max(...spot.list.map(q => textWidth(q, 14, 800))), label = spot ? `<rect x="${(spot.X - 5).toFixed(1)}" y="${(spot.Y - spot.list.length * 9 - 3).toFixed(1)}" width="${(wash + 10).toFixed(1)}" height="${spot.list.length * 18 + 6}" fill="${K.paper}" pointer-events="none"/>` + text(spot.X, spot.Y, spot.list, { size: 14, weight: 800, fill: K.red }) : '';
  const notes = ticks(Math.min(v[a], v[b]), Math.max(v[a], v[b]), 8), rule = !fall || Math.abs(y(v[a]) - y(v[b])) < 40 ? '' : line(x(b) + 6, y(v[b]), ruleX + 10, y(v[b]), K.red, 1.5, '4 3') + line(ruleX, y(v[b]), ruleX, y(v[a]), K.red, 2) + notes.map((t, k) => line(ruleX, y(t), ruleX + (k % 2 ? 5 : 9), y(t), K.red, 1.5)).join('') + label;
  return stakes(spot && [spot.X - 5, spot.Y - spot.list.length * 9 - 3, spot.X + wash + 5, spot.Y + spot.list.length * 9 + 3]) + (floor ? ruler(6, y(floor.value), w - right - 6, y(floor.value), '') : '') + line(6, h - 30, w - right - 6, h - 30, K.edge, 1) + v.map((_, i) => line(x(i), h - 30, x(i), h - ((v.length - 1 - i) % beat ? 36 : 42), K.edge)).join('') + axisNames(axis.names, xs.map((_, i) => x(i)), h - 12)
    + trail(v.map((q, i) => [x(i), q == null ? null : y(q)]), K.ink, 3) + xs.map((q, i) => `<rect x="${(x(i) - 4).toFixed(1)}" y="0" width="8" height="${(h - 30).toFixed(1)}" fill="transparent"${tip(`${shortDate(q)}|${num(v[i], u)}`)}/>`).join('')
    + rule + (b === a ? '' : `<rect x="${(x(b) - 5).toFixed(1)}" y="${(y(v[b]) - 5).toFixed(1)}" width="10" height="10" fill="${K.paper}" stroke="${K.ink}" stroke-width="2"/>` + text(Math.max(bw, Math.min(w - right - bw, x(b))), y(v[b]) + (b === hi ? -20 : 20), say(b), { weight: 700, at: 'middle', halo: true }))
    + flag(x(a), a === lo ? Math.max(y(v[a]), y(ground)) : y(v[a]), say(a), w - right, { down: a === lo, left: true }) + `<rect x="${(x(end) - 4).toFixed(1)}" y="${(y(last) - 4).toFixed(1)}" width="8" height="8" fill="${K.ink}"/>` + text(w - right + 14, ty - 17, when, { size: 12, weight: 600, fill: K.sub }) + text(w - right + 14, ty + 2, num(last), { size: 24, weight: 800 }) + text(w - right + 14, ty + 22, u.trim(), { size: 12, fill: K.sub });
}

/** 간트. 오늘과 목표일에 노란 자를 대고, 남은 여유를 잰다. */
export function gantt(c) {
  const { w, h, rows, e } = c, dated = filled(c, [e.start, e.end], e.label, '(일정 미정)'), from = Math.min(...dated.map(r => day(r[e.start]))), to = Math.max(...dated.map(r => day(r[e.end])), ...(c.o.lines ?? []).map(l => day(l.x)));
  const wrong = dated.find(r => !(day(r[e.end]) >= day(r[e.start])));
  if (wrong) throw new Error(`날짜를 확인하세요: ${wrong[e.label]}의 종료(${wrong[e.end]})가 시작(${wrong[e.start]})보다 빠르거나 날짜 모양이 아닙니다.`);
  const top = (c.o.lines ?? []).length && c.o.now ? 74 : 28, step = (h - top - 26) / rows.length, cap = Math.min(w * .3, Math.max(...rows.map(r => textWidth(r[e.label], 14, 700))) + 14), above = w < 480 && step > 21 && rows.some(r => wrap(r[e.label], cap - 12, 14, 700, 9).length > 1), left = above ? (c.room(top + 26 + rows.length * 38), 4) : cap, today = c.o.now ? day(c.o.now) : null, past = today == null ? 0 : (today - from) / (to - from), folded = past > .34 && past < .95 && to - today > 20, wide = w - 8 - left, flat = scale(from, to, left, w - 8), x = !folded ? flat : d => d <= today ? left + (d - from) / (today - from) * wide * .24 : left + wide * .24 + (d - today) / (to - today) * wide * .76, bh = above ? Math.min(14, step * .34) : Math.min(30, step * .62), now = c.o.now ? day(c.o.now) : null;
  const months = [], shut = folded ? `앞 ${today - from}일 접음` : '';
  for (let d = new Date(from * 864e5); d.getTime() / 864e5 <= to; d = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1))) if (d.getUTCDate() === 1 && !(folded && d.getTime() / 864e5 <= today)) months.push(d);
  c.key(now != null && ['hatch', '지나간 기간'], e.due && ['ink', '당초보다 밀린 기간'], ['sand', now == null ? '업무 기간' : '남은 기간'], c.o.highlight != null && [].concat(c.o.highlight).length > 1 && ['red', [].concat(c.o.highlight).join(', ')]);
  let out = crosses(months.map(d => x(d.getTime() / 864e5)), rows.map((_, i) => top + step * i)) + (months.length ? axisNames(months.map(d => `${d.getUTCMonth() ? '' : `'${String(d.getUTCFullYear()).slice(2)}.`}${d.getUTCMonth() + 1}월`), months.map(d => Math.min(w - 16, x(d.getTime() / 864e5) + 18)), h - 9) + months.map(d => line(x(d.getTime() / 864e5), h - 22, x(d.getTime() / 864e5), h - 3, K.edge, 1.2)).join('') : '');
  // 지나간 날은 아코디언처럼 접어 남은 날에 자리를 준다
  if (folded) { const p = x(today) - left, n = Math.max(6, Math.round(p / 9)), y0 = top - 2, y1 = h - 24; out += Array.from({ length: n }, (_, k) => `<path d="${points([[left + p * k / n, y0], [left + p * (k + 1) / n, y0 + 4], [left + p * (k + 1) / n, y1 + 4], [left + p * k / n, y1]], true)}" fill="${K.sand}" opacity="${k % 2 ? .28 : .6}"/>`).join('') + (textWidth(shut, 12, 700) < p + 6 ? text(left + p / 2, h - 8, shut, { size: 12, weight: 700, at: 'middle', fill: K.sub }) : (c.key(['note', shut]), '')); }
  // 막대를 한 주씩 잘라, 길이를 달력에 대지 않고 칸으로 센다
  const week = to - from > 420 ? 30 : 7, fine = x(to) - x(to - week) > 5, weeks = (a, b, y, pen) => !fine ? '' : `<path pointer-events="none" d="${Array.from({ length: Math.max(0, Math.ceil((b - a) / week) - 1) }, (_, k) => a + week * (k + 1)).filter(d => !folded || d > today).map(d => `M${x(d).toFixed(1)} ${(y - bh / 2).toFixed(1)}v${bh.toFixed(1)}`).join('')}" stroke="${pen}" stroke-width="1.4"/>`;
  if (fine) c.key(['note', `막대 한 칸이 ${week === 7 ? '일주일' : '30일'}`]);
  const mid = i => top + step * (i + .5) + (above ? step / 2 - bh / 2 - 1 : 0);
  const bars = [...(c.o.lines ?? []).map(l => x(day(l.x))), ...(now == null ? [] : [x(now)])];
  let tops = '', late = '';
  rows.forEach((r, i) => {
    const y = mid(i), on = hot(c, r[e.label]);
    if (above) tops += text(0, y - bh / 2 - 9, wrap(r[e.label], w, 12, 700, 1), { size: 12, weight: on ? 800 : 600, halo: true });
    else out += text(left - 10, y, wrap(r[e.label], left - 12, 14, 700, step < 36 ? 1 : 2), { size: 14, weight: on ? 800 : 600, at: 'end' });
    if (!dated.includes(r)) { out += text(left + 6, y, r[e.start] ? `${shortDate(r[e.start])} 시작, 종료 미정` : '일정 미정', { fill: K.sub }); return; }
    const a = day(r[e.start]), b = day(r[e.end]) + 1, cut = now == null ? a : Math.max(a, Math.min(b, now)), due = r[e.due] ? day(r[e.due]) + 1 : null, t = `${r[e.label]}|${r[e.start]}부터 ${r[e.end]}까지`;
    if (cut > a) out += box(x(a), y - bh / 2, x(cut) - x(a), bh, 'hatch', t) + (on && cut >= b ? `<rect x="${x(a).toFixed(1)}" y="${(y - bh / 2).toFixed(1)}" width="${(x(b) - x(a)).toFixed(1)}" height="${bh.toFixed(1)}" fill="none" stroke="${K.red}" stroke-width="2.4" pointer-events="none"/>` : '');
    if (cut < b) out += box(x(cut), y - bh / 2, x(b) - x(cut), bh, on ? 'red' : 'sand', t);
    out += weeks(a, b, y, K.paper);
    // 당초 종료일보다 밀린 만큼은 검은 띠로 덧댄다
    if (due != null && b > due) { const s = `+${b - due}일`, room = x(b) + textWidth(s, 12, 800) + 8 < w; out += box(x(due), y + bh / 2 - (bh < 18 ? 3 : 5), x(b) - x(due), bh < 18 ? 3 : 5, on && cut >= b ? 'red' : 'ink', `${r[e.label]}|${b - due}일 밀림`) + ''; late += r[e.label] === c.o.slack?.from && b > day(c.o.slack.to) ? '' : room && (!bars.some(q => q > x(b) + 1 && q < x(b) + textWidth(s, 12, 800) + 10) || x(a) - textWidth(s, 12, 800) - 12 < left || bars.some(q => q < x(a) - 1 && q > x(a) - textWidth(s, 12, 800) - 12)) ? plate(x(b) + 5, y, s, { size: 12, weight: 800, fill: on ? K.red : K.ink }) : plate(x(a) - 6, y, s, { size: 12, weight: 800, at: 'end', fill: on ? K.red : K.ink }); }
  });
  (c.o.lines ?? []).forEach(l => { out += ruler(x(day(l.x)), 28, x(day(l.x)), h - 24, l.label, w); });
  if (now >= from && now <= to && now != null) out += ruler(x(now), top > 60 ? 56 : top, x(now), h - 24, `오늘 ${shortDate(c.o.now)}`, w);
  // 오늘부터 기준일까지 남은 날을 두 이름표 사이에 자로 잰다
  const next = (c.o.lines ?? []).map(l => day(l.x)).filter(d => d > now).sort((a, b) => a - b)[0];
  if (now != null && next) { const s = `${next - now}일 남음`, a = x(now) + 4, b = x(next) - 4, tw = textWidth(s, 13, 800); if (b - a > tw + 16) out += line(a, 65, b, 65, K.ink, 1.6) + line(b, 59, b, 71, K.ink, 1.6) + line(a, 59, a, 71, K.ink, 1.6) + plate((a + b) / 2, 65, s, { weight: 800, at: 'middle' }); }
  // 날수는 남은 날도 여유도 두 날짜의 차이로 센다
  const slack = c.o.slack, k = rows.findIndex(r => r[e.label] === slack?.from);
  if (k >= 0 && dated.includes(rows[k])) { const a = x(day(rows[k][e.end]) + 1), b = x(day(slack.to)), y = mid(k), spare = day(slack.to) - day(rows[k][e.end]), say = slack.label && spare > 0 ? slack.label : !spare ? '여유 없음' : spare < 0 ? `${-spare}일 초과` : spare > 1 ? `${spare}일 여유` : '하루 전 끝'; if (b < a) { const own = rows[k][e.due], more = own ? day(rows[k][e.end]) - day(own) : 0, full = more > 0 ? `${say}(+${more}일)` : say, tw = textWidth(full, 13, 800); const x1 = Math.max(b, x(day(rows[k][e.start]))), lead = Math.min(x(day(rows[k][e.start])), own ? x(day(own) + 1) : 1e9), open = lead - tw - 12 > left && !bars.some(q => q > lead - tw - 12 && q < lead + 1); late += `<rect x="${x1.toFixed(1)}" y="${(y - bh / 2).toFixed(1)}" width="${(a - x1).toFixed(1)}" height="${bh.toFixed(1)}" fill="${K.red}" stroke="${K.ink}" stroke-width="2"${tip(`${slack.from}|${full}`)}/>` + (w < 480 && !above ? (c.key(['red', `검은 테두리는 ${slack.from} ${full}`]), '') : a + tw + 10 < w ? plate(a + 7, y, full, { weight: 800, fill: K.red }) : open ? plate(lead - 7, y, full, { weight: 800, fill: K.red, at: 'end' }) : above ? plate(w, y - bh / 2 - 10, full, { weight: 800, fill: K.red, at: 'end' }) : (c.key(['red', `검은 테두리는 ${slack.from} ${full}`]), '')); } if (b === a) late += plate(a + 7, y, say, { weight: 800 }); // 여유 기간에 걸친 일이 위로 없으면 그 날들을 벽처럼 세워 한눈에 들게 한다
    let roof = k; while (roof > 0 && (r => !dated.includes(r) || day(r[e.end]) + 1 <= day(rows[k][e.end]) + 1 || day(r[e.start]) >= day(slack.to))(rows[roof - 1])) roof--;
    const free = k - roof, big = `${spare}일`, bs = Math.min(34, (b - a) * .42);
    if (b > a && free > 1 && !e.due && textWidth(big, 18, 800) + 12 < b - a && textWidth(say, 13, 800) + 8 < b - a + 30 && spare > 1) { const y0 = top + step * roof + (above ? 0 : 3), y1 = y + bh / 2; c.key(['rose', '남는 날. 한 칸이 일주일']); out += box(a, y0, b - a, y1 - y0, 'rose', `${slack.from}|${say}`) + `<path pointer-events="none" d="${Array.from({ length: Math.ceil(spare / 7) - 1 }, (_, q) => `M${x(day(rows[k][e.end]) + 1 + (q + 1) * 7).toFixed(1)} ${y0.toFixed(1)}V${y1.toFixed(1)}`).join('')}" stroke="${K.paper}" stroke-width="2"/><rect x="${a.toFixed(1)}" y="${y0.toFixed(1)}" width="${(b - a).toFixed(1)}" height="${(y1 - y0).toFixed(1)}" fill="none" stroke="${K.red}" stroke-width="1.6"/>`; late += text((a + b) / 2, (y0 + y1) / 2 - 8, big, { size: bs, weight: 800, at: 'middle', fill: K.red, halo: true }) + text((a + b) / 2, (y0 + y1) / 2 + bs * .6 + 4, '여유', { size: 14, weight: 800, at: 'middle', fill: K.red, halo: true }); }
    else if (b > a) out += (tall => box(a, y - tall / 2, b - a, tall, 'rose', `${slack.from}|${say}`) + `<rect x="${a.toFixed(1)}" y="${(y - tall / 2).toFixed(1)}" width="${(b - a).toFixed(1)}" height="${tall}" fill="none" stroke="${K.red}" stroke-width="1.6"/>` + (spare > 9 ? (c.key(['rose', '여유. 한 칸이 일주일']), `<path pointer-events="none" d="${Array.from({ length: Math.ceil(spare / 7) - 1 }, (_, q) => `M${x(day(rows[k][e.end]) + (q + 1) * 7).toFixed(1)} ${(y - tall / 2).toFixed(1)}v${tall}`).join('')}" stroke="${K.red}" stroke-width="1"/>`) : (c.key(['rose', '여유']), '')))(Math.min(12, bh * .6)) + (step < 34 && !above ? (c.key(['line-red', `${slack.from} 뒤 ${say}`]), '') : b - a > textWidth(say, 13, 800) + 12 ? (late += plate((a + b) / 2, y - 13, say, { weight: 800, at: 'middle' }), '') : (late += plate(b - 7, y - bh / 2 - 9, say, { weight: 800, at: 'end' }), '')); }
  return out + tops + late;
}

/** 타임라인. 멈춘 시간을 하루 띠에서 오려 내 오른쪽 자에 모은다. 띠의 구멍은 언제 멈췄는지, 모은 조각은 모두 몇 시간인지를 보인다. */
export function timeline(c) {
  const { w, h, e, u } = c, rows = filled(c, [e.start, e.end], e.label), names = uniq(c.rows.map(r => r[e.label])), states = uniq(rows.map(r => r[e.status])), tone = tones(c, states), [from, to] = c.o.domain ?? [0, 24], sum = c.o.total ?? states[0];
  const wrong = rows.find(r => !(r[e.end] >= r[e.start]) || r[e.start] < from || r[e.end] > to);
  if (wrong) throw new Error(`시각을 확인하세요: ${wrong[e.label]}의 ${wrong[e.start]}~${wrong[e.end]}. ${from}부터 ${to} 사이여야 하고 종료가 시작보다 늦어야 합니다.`);
  const left = Math.min(w * .3, Math.max(...names.map(n => textWidth(n, 14, 700))) + 14), sumUp = f => total(rows.filter(f).map(r => r[e.end] - r[e.start])), snap = v => Math.round(v * 60) / 60, away = q => snap(sumUp(r => r[e.label] === q && r[e.status] !== sum)), run = n => snap(sumUp(r => r[e.label] === n && r[e.status] === sum)), longest = Math.max(...names.map(away)), pool = w > 260 && longest > (to - from) * .1 && longest < (to - from) * .7, digits = names.flatMap(n => [run(n), away(n)]).some(v => Math.abs(v * 10 - Math.round(v * 10)) > .01) ? 2 : 1, clock = v => { const m = Math.round(v * 60); return digits < 2 || u.trim() !== '시간' ? num(v, u, digits) : [Math.floor(m / 60) && `${Math.floor(m / 60)}시간`, m % 60 && `${m % 60}분`].filter(Boolean).join(' ') || '0분'; }, ends = Math.max(62, ...names.map(n => textWidth(clock(run(n)), 15, 800) + (w < 480 ? 6 : 20))), tag = w < 480 ? 0 : Math.max(...names.map(n => textWidth(clock(away(n)), 13, 800))) + 8, base = ends + (pool ? 26 + tag : 0), ppu = (w - left - base) / (to - from + (pool ? longest : 0)), right = base + (pool ? longest * ppu : 0), x = scale(from, to, left, w - right), top = 22, step = (h - top - 26) / names.length, bh = Math.min(38, step * .66), marks = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  const least = Math.min(...names.map(run));
  const twice = names.filter(n => { const l = rows.filter(r => r[e.label] === n).sort((a, b) => a[e.start] - b[e.start]); return l.some((r, i) => i && r[e.start] < l[i - 1][e.end]); });
  const holes = names.flatMap(n => { const l = rows.filter(r => r[e.label] === n).sort((a, b) => a[e.start] - b[e.start]); return l.slice(1).map((r, i) => r[e.start] > l[i][e.end] ? `${n} ${num(l[i][e.end])}~${num(r[e.start])}시` : '').filter(Boolean); });
  c.key(...states.map(s => [tone[s], s]), pool && ['note', '점선 구멍은 오려 낸 자리'], holes.length && ['none', `기록 없는 시간: ${holes.slice(0, 2).join(', ')}${holes.length > 2 ? ` 외 ${holes.length - 2}곳` : ''}`], twice.length && ['none', `시간이 겹침: ${twice.slice(0, 3).join(', ')}`]);
  let out = text(w, 8, `${sum} 시간`, { size: 12, weight: 700, at: 'end', fill: K.sub });
  const poolX = w - right + 26;
  if (pool) out += text(w < 480 ? w - 56 : poolX, 8, '오려 낸 시간', { size: 12, weight: 700, at: w < 480 ? 'end' : 'start', fill: K.sub }) + line(poolX, top, poolX, h - 24, K.ink, 2);
  names.forEach((n, i) => {
    const y = top + step * (i + .5);
    if (pool) { let q = 0; states.filter(s => s !== sum).sort((a, b) => hot(c, b) - hot(c, a)).forEach(s => { const t = total(rows.filter(r => r[e.label] === n && r[e.status] === s).map(r => r[e.end] - r[e.start])); if (t) out += ruled(scale(0, longest, poolX, poolX + longest * ppu), q, q + t, y - bh / 2, bh, tone[s], `${n} ${s} 합계|${num(t, u)}`, Array.from({ length: Math.ceil(longest) }, (_, k) => q + k)); q += t; }); if (tag && away(n)) out += text(poolX + away(n) * ppu + 8, y, clock(away(n)), { size: 13, weight: away(n) === longest ? 800 : 600, fill: away(n) === longest ? K.red : K.ink }); }
    out += text(left - 10, y, wrap(n, left - 12, 14, 700), { size: 14, weight: run(n) === least ? 800 : 600, at: 'end' });
    rows.filter(r => r[e.label] === n).forEach(r => { const bw = x(r[e.end]) - x(r[e.start]), out2 = pool && r[e.status] !== sum, on = hot(c, r[e.status]), span = clock(snap(r[e.end] - r[e.start]));
      // 오려 낸 자리는 점선 구멍으로 남긴다
      if (out2) { out += `<rect x="${x(r[e.start]).toFixed(1)}" y="${(y - bh / 2).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="${K.paper}" stroke="${on ? K.red : K.edge}" stroke-width="${on ? 2 : 1.2}" stroke-dasharray="4 3"${tip(`${n} ${r[e.status]}|${r[e.start]}시부터 ${r[e.end]}시까지`)}/>` + (on && bw > textWidth(span, 13, 800) + 8 ? text(x(r[e.start]) + bw / 2, y, span, { weight: 800, at: 'middle', fill: K.red }) : ''); return; }
      const say = on && bw > 70, clear = say ? x(r[e.start]) + textWidth(span, 13, 800) + 16 : 0; out += ruled(x, r[e.start], r[e.end], y - bh / 2, bh, tone[r[e.status]], `${n} ${r[e.status]}|${r[e.start]}시부터 ${r[e.end]}시까지`, marks.filter(m => x(m) > clear)); if (say) out += text(x(r[e.start]) + 11, y, span, { weight: 800, fill: 'var(--sc-on-red)' }); });
    // 좁은 화면에서는 오려 낸 합계를 가동 시간 밑에 적는다
    const pair = pool && !tag && step > 32 && away(n);
    out += text(w, y - (pair ? 8 : 0), clock(run(n)), { size: 15, weight: run(n) === least ? 800 : 600, at: 'end' }) + (pair ? text(w, y + 9, `-${clock(away(n))}`, { size: 12, weight: away(n) === longest ? 800 : 600, at: 'end', fill: away(n) === longest ? K.red : K.sub }) : '');
  });
  const quarter = [0, 1, 2, 3, 4].map(k => from + (to - from) * k / 4);
  out += tickText(x(quarter[1]) - x(from) < 34 ? quarter.filter((_, k) => k % 2 === 0) : quarter, x, h - 10, t => `${num(t)}시`, w);
  for (const t of quarter) out += line(x(t), h - 24, x(t), h - 19, K.ink);
  return out + line(left, h - 24, w - right, h - 24, K.ink, 2);
}

/** 코호트. 칸마다 남은 사람만큼 아래부터 채우고, 떠난 몫은 빗금으로 남긴다. */
export function cohort(c) { return ropes(c) ?? cohortTable(c); }

/** 잔존 표. 결론 묶음이 없거나 빈 값이 있을 때 쓴다. */
export function cohortTable(c) {
  const { w, h, e } = c, rows = c.rows.filter(r => r[e.period] != null), names = uniq(rows.map(r => r[e.cohort])), cols = uniq(rows.map(r => r[e.period])).sort((a, b) => a - b), find = (n, p) => rows.find(r => r[e.cohort] === n && r[e.period] === p), tall = w < 480, brief = n => tall ? String(n).replace('년 ', '.').replace('분기', 'Q') : n;
  const size = n => rows.find(r => r[e.cohort] === n && r[e.size] > 0)?.[e.size] ?? null, rate = (n, p) => { const r = find(n, p), s = size(n); return r?.[e.value] == null || s == null ? null : r[e.value] / s * 100; };
  const show = tall ? cols.filter(p => p <= 4).slice(0, 5) : cols, left = Math.min(w * .28, Math.max(...names.map(n => textWidth(brief(n), 13, 700)))) + 12, cw = (w - left) / show.length, unit = c.o.periodUnit ?? '', pack = Math.ceil((Math.max(...show.map(p => textWidth(`${p}${unit} 뒤`, 12, 700))) + 6) / cw), top = 26, step = (h - top - 4) / names.length, over = rows.some(r => rate(r[e.cohort], r[e.period]) > 100);
  if (rows.some(r => r[e.value] < 0 || r[e.size] < 0)) throw new Error('인원에 음수가 있습니다. 남은 인원과 시작 인원은 0 이상으로 적어 주세요.');
  c.key(['sand', '칸 높이 = 남은 비율'], over && ['none', '100%를 넘는 칸이 있음. 시작 인원 확인'], rows.some(r => rate(r[e.cohort], r[e.period]) == null) && ['none', '자료 없음'], show.length < cols.length && ['note', `좁은 화면이라 ${show.at(-1)}${unit} 뒤까지만 보임(전체 ${cols.at(-1)}${unit})`], rows.length < c.rows.length && ['none', `${e.period} 없음 ${c.rows.length - rows.length}행 제외`]);
  if (tall) c.room(30 + names.length * 30);
  const say = q => q >= 1000 ? '>999%' : num(q, '%', q > 0 && q < 10 ? 1 : 0, q > 0 && q < 10), lead = names.filter(n => hot(c, n)), mean = p => { const v = names.filter(n => !lead.includes(n)).map(n => rate(n, p)).filter(q => q != null); return lead.length && v.length > 1 ? total(v) / v.length : null; }, ours = p => { const v = lead.map(n => rate(n, p)).filter(q => q != null); return v.length ? total(v) / v.length : null; }, last = !lead.length ? null : show.includes(c.o.at) && ours(c.o.at) != null && mean(c.o.at) != null ? c.o.at : show.filter(p => p && lead.filter(n => rate(n, p) != null).length * 2 >= lead.length && mean(p) != null).at(-1) ?? null;
  // 결론 묶음은 같은 때의 나머지 평균까지 연하게, 넘긴 몫만 진하게 칠한다
  // 반올림한 두 값의 차이가 실제 차이와 어긋나면 모두 소수 한 자리로 적는다
  const cd = last != null && Math.abs(Math.round(ours(last)) - Math.round(mean(last)) - (ours(last) - mean(last))) >= .5 ? 1 : 0, cut = v => +v.toFixed(cd);
  // 결론 줄이 끝난 오른쪽 빈자리에 평균과의 차이를 적는다. 빈자리가 없으면 범례로 옮긴다.
  const more = last != null && Math.abs(ours(last) - mean(last)) >= .05 ? cut(ours(last) - mean(last)) : 0, note = more ? [`${last}${unit} 뒤 다른 묶음 평균 ${num(cut(mean(last)), '%', cd)}보다`, `${gap(more, '%')} ${more > 0 ? '더 남음' : '덜 남음'}`] : [], tail = lead.length === 1 ? show.reduce((m, p, k) => find(lead[0], p) ? k + 1 : m, 0) : show.length, spot = left + cw * tail + 10, own = names.indexOf(lead[0]), fits = note.length && step > 30 && spot + Math.max(...note.map(s => textWidth(s, 13, 800))) < w;
  if (note.length && !fits) c.key([more > 0 ? 'red' : 'rose', `${lead.length > 1 ? `강조한 ${lead.length}개 묶음은 ` : ''}${note.join(' ')}`]);
  if (lead.length && fits) c.key(more > 0 ? ['red', '다른 묶음 평균보다 더 남은 몫'] : ['rose', '강조한 묶음'], ['hatch', '떠난 몫']);
  let out = show.map((p, k) => k % pack ? '' : text(Math.min(left + cw * (k + .5), w - textWidth(`${p}${unit} 뒤`, 12, 700) / 2), 9, p ? `${p}${unit} 뒤` : tall ? '시작(명)' : '시작', { size: 12, weight: 700, at: 'middle', fill: K.sub })).join('');
  names.forEach((n, i) => {
    const y = top + step * i, on = hot(c, n), H = step - 5;
    out += text(left - 10, y + step / 2, wrap(brief(n), left - 12, 13, 700, 2), { size: 13, weight: on ? 800 : 600, at: 'end' });
    show.forEach((p, k) => {
      if (!find(n, p)) return;
      const v = rate(n, p), x = left + cw * k + 1.5, bw = cw - 3, X = x + bw / 2, Y = y + step / 2, fill = H * Math.min(100, v ?? 0) / 100;
      if (!p) { out += box(x, y + 2, bw, H, 'paper') + text(X, Y, size(n) == null ? '인원 없음' : num(size(n), tall ? '' : c.u || '명'), { size: size(n) == null ? 12 : 13, weight: 600, at: 'middle' }); return; }
      if (v == null) { out += blank(x, y + 2, bw, H, `${n} ${p}${unit} 뒤|자료 없음`); return; }
      out += box(x, y + 2, bw, H, 'hatch', `${n} ${p}${unit} 뒤|${num(v, '%')}`) + `<rect pointer-events="none" x="${x.toFixed(1)}" y="${(y + 2 + H - fill).toFixed(1)}" width="${bw.toFixed(1)}" height="${fill.toFixed(1)}" fill="${on ? K.red : K.sand}"/>` + (on && mean(p) != null ? (t => `<rect pointer-events="none" x="${x.toFixed(1)}" y="${(y + 2 + H - t).toFixed(1)}" width="${bw.toFixed(1)}" height="${t.toFixed(1)}" fill="${K.rose}"/>`)(H * Math.min(v, mean(p), 100) / 100) : '') + line(x, y + 2 + H - fill, x + bw, y + 2 + H - fill, K.ink, 1.6);
      const low = fill < 15;
      if (low) { const t = say(v), tw = textWidth(t, 13, 700) + 4; out += `<rect x="${(X - tw / 2).toFixed(1)}" y="${(y + H / 2 - 5).toFixed(1)}" width="${tw.toFixed(1)}" height="14" fill="${K.paper}" pointer-events="none"/>`; }
      out += text(X, low ? y + H / 2 + 2 : y + 2 + H - (on && mean(p) != null ? Math.min(fill, H * Math.min(100, mean(p)) / 100) : fill) / 2, say(v), { size: on ? 14 : 13, weight: on ? 800 : 600, at: 'middle', fill: on && !low && mean(p) == null ? 'var(--sc-on-red)' : K.ink, halo: low });
    });
  });
  if (fits) out += text(spot, top + step * (own + .5), note, { size: 13, weight: 800, fill: more > 0 ? K.red : K.ink });
  return out;
}

/** 자리를 옮기지 않는 빨간 이름표. x는 오른쪽 끝이다. */
export function tag(x, y, s) { const w = textWidth(s, 12, 800) + 14; return `<rect x="${(x - w).toFixed(1)}" y="${(y - 11).toFixed(1)}" width="${w.toFixed(1)}" height="21" fill="${K.red}"/>` + text(x - w / 2, y - .5, s, { size: 12, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' }); }

/** 캘린더 히트맵. 달마다 벽걸이 달력 한 장을 그린다. 날짜 칸은 남는 자리를 채우도록 늘어난다. */
export function calendar(c) { return burst(c) ?? months7(c); }

/** 둘째로 많은 날이 칸 하나를 가득 채우도록 물 높이를 맞춘다. 가장 많은 날은 칸에 담기지 않아 윗주를 뚫고 솟는다. */
export function burst(c) {
  const { w, h, rows, e, u } = c, vals = rows.map(r => r[e.value]).filter(v => v != null);
  if (vals.length < 20 || Math.min(...vals) < 0) return null;
  const by = new Map(rows.map(r => [r[e.date], r[e.value]])), list = timeAxis(rows.map(r => r[e.date].slice(0, 7))).xs, dow = s => new Date(s + 'T00:00:00Z').getUTCDay(), long = m => new Date(Date.UTC(+m.slice(0, 4), +m.slice(5), 0)).getUTCDate(), weeks = m => Math.ceil((dow(m + '-01') + long(m)) / 7), peak = rows.reduce((a, b) => (b[e.value] ?? -1) > (a[e.value] ?? -1) ? b : a), pm = peak[e.date].slice(0, 7), pk = dow(peak[e.date]), rest = rows.filter(r => r !== peak && r[e.value] != null), cap = Math.max(...rest.map(r => r[e.value])), same = rest.filter(r => r[e.date].slice(0, 7) === pm && dow(r[e.date]) === pk).map(r => r[e.value]);
  if (!cap || !same.length || list.length > 6) return null;
  const usual = total(same) / same.length, times = peak[e.value] / usual, tall = peak[e.value] / cap;
  if (times < 1.4 || tall < 1.25) return null;
  const cols = w / list.length / 7 > 15 ? list.length : w < 480 ? Math.min(2, list.length) : Math.ceil(list.length / 2), lines = Math.ceil(list.length / cols), gapX = 20;
  c.room(lines * (w < 480 ? 178 : 168) + (w < 480 ? 16 : 50));
  const most = Math.max(...list.map(weeks)), cw = Math.min(54, (w - gapX * (cols - 1)) / cols / 7), mh = (c.h - (w < 480 ? 16 : 30)) / lines, row1 = Math.floor((dow(pm + '-01') + +peak[e.date].slice(8) - 1) / 7), ch = Math.min(cw * 2.4, (mh - 58) / (most + tall - .8)), rise = (tall - 1) * (ch - 2.5) + ch * .2, dx = (w - gapX * (cols - 1) - cw * 7 * cols) / 2;
  if (ch < 13 || cw < 13) return null;
  let out = '', tower = '', lost = 0;
  list.forEach((m, i) => {
    const x0 = dx + (i % cols) * (cw * 7 + gapX), y0 = Math.floor(i / cols) * mh, first = dow(m + '-01'), own = rows.filter(r => r[e.date].slice(0, 7) === m && r[e.value] != null).map(r => r[e.value]), full = `${+m.slice(5) === 1 || !i ? `${m.slice(0, 4)}년 ` : ''}${+m.slice(5)}월`, sum = `합계 ${num(total(own), u)}`, name = [full, `'${m.slice(2, 4)}.${+m.slice(5)}월`].find(s => textWidth(s, 15, 800) + textWidth(sum, 12, 600) + 10 < cw * 7) ?? (textWidth(full, 15, 800) > cw * 7 ? `${+m.slice(5)}월` : full);
    out += text(x0, y0 + 10, name, { size: 15, weight: 800 }) + line(x0, y0 + 24, x0 + cw * 7, y0 + 24, K.ink, 2) + [...'일월화수목금토'].map((d, k) => text(x0 + cw * (k + .5), y0 + 36, d, { size: 12, at: 'middle', fill: K.sub })).join('') + (own.length && textWidth(name, 15, 800) + textWidth(sum, 12, 600) + 10 < cw * 7 ? text(x0 + cw * 7, y0 + 11, sum, { size: 12, weight: 600, at: 'end', fill: K.sub }) : '');
    for (let d = 1; d <= long(m); d++) {
      const key = `${m}-${String(d).padStart(2, '0')}`, v = by.get(key), k = first + d - 1, x = x0 + (k % 7) * cw + 1, y = y0 + 48 + Math.floor(k / 7) * ch + (m === pm && Math.floor(k / 7) >= row1 ? rise : 0), H = ch - 2.5, W = cw - 2, foot = y + H;
      if (v == null) { lost++; out += box(x, y, W, H, 'hatch', `${shortDate(key)}|자료 없음`); continue; }
      const t = Math.min(1, v / cap) * H;
      out += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${W.toFixed(1)}" height="${H.toFixed(1)}" fill="${K.paper}" stroke="${K.cross}" stroke-width=".8"/>` + (key === peak[e.date] ? '' : `<rect x="${x.toFixed(1)}" y="${(foot - t).toFixed(1)}" width="${W.toFixed(1)}" height="${t.toFixed(1)}" fill="${K.cross}"${tip(`${shortDate(key)}|${num(v, u)}`)}/>`);
      if (k % 7 === 0 || d === 1) out += text(x + (cw < 18 ? 1 : 3), y + 8, String(d), { size: 12, weight: 600, fill: K.sub });
      if (key === peak[e.date]) { const low = usual / cap * H, up = v / cap * H, note = `${shortDate(key)}|${num(v, u)}, 평소 ${'일월화수목금토'[pk]}요일 ${num(usual, u, 0)}`; tower = box(x, foot - low, W, low, 'rose', note) + box(x, foot - up, W, up - low, 'red', note) + (up - low > 13 && W > textWidth(String(d), 12, 800) ? text(x + W / 2, foot - up + 9, String(d), { size: 12, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' }) : ''); }
    }
  });
  c.key(['cross', `칸이 가득 차면 ${num(cap, u)}(${shortDate(rest.find(r => r[e.value] === cap)[e.date])})`], ['rose', `평소 ${'일월화수목금토'[pk]}요일 ${num(usual, u, 0)}`], ['red', '평소를 넘긴 몫'], lost && ['hatch', `자료 없음 ${lost}일`]);
  const said = `${shortDate(peak[e.date])} ${num(peak[e.value], u)}, 평소 ${'일월화수목금토'[pk]}요일의 ${num(times, '배', 1)}`, size = Math.min(16, 16 * w / textWidth(said, 16, 800)), tw = textWidth(said, size, 800), px = dx + (list.indexOf(pm) % cols) * (cw * 7 + gapX) + cw * (pk + .5);
  // 그날의 칸만 달력의 줄을 벌리고 다른 날과 같은 자로 솟는다. 벌어진 자리에 그날의 값과 배수를 적는다
  const pi = list.indexOf(pm), sx = dx + (pi % cols) * (cw * 7 + gapX), sy = Math.floor(pi / cols) * mh + 48 + row1 * ch + rise / 2 - 1, tags = [[[num(peak[e.value], u), num(peak[e.value])].find(s => textWidth(s, rise > 26 ? 14 : 12, 800) < pk * cw - 6) ?? num(peak[e.value], u), pk * cw - 6, sx + pk * cw - 5, 'end'], ...[`평소의 ${num(times, '배', 1)}`, num(times, '배', 1)].map(s => [s, (6 - pk) * cw - 6, sx + (pk + 1) * cw + 5, 'start'])], size1 = rise > 26 ? 14 : 12, put = [tags[0], tags.slice(1).find(t => textWidth(t[0], size1, 800) < t[1])];
  if (rise > 15 && put[1] && textWidth(put[0][0], size1, 800) < put[0][1]) return out + tower + put.map(([s, , x, at]) => text(x, sy, s, { size: size1, weight: 800, at, fill: K.red })).join('');
  return out + tower + text(Math.max(0, Math.min(w - tw, px - tw / 2)), Math.min(c.h - 14, mh * (lines - 1) + 48 + ch * most + rise + 18), said, { size, weight: 800, fill: K.red });
}

/** 튀는 날이 없을 때. 달마다 색 달력을 놓고 요일별 하루 평균을 아래에 세운다. */
export function months7(c) {
  const { w, h, rows, e, u } = c, by = new Map(rows.map(r => [r[e.date], r[e.value]])), months = timeAxis(rows.map(r => r[e.date].slice(0, 7))).xs, vals = rows.map(r => r[e.value]).filter(v => v != null);
  if (!vals.length || Math.min(...vals) < 0) throw new Error(vals.length ? '음수가 있어 이 차트로 그릴 수 없습니다. 라인 차트를 쓰세요.' : '자료 없음: 그릴 값이 하나도 없습니다.');
  const max = Math.max(...vals), gapX = 22, dow = s => new Date(s + 'T00:00:00Z').getUTCDay(), weeks = m => Math.ceil((dow(m + '-01') + new Date(Date.UTC(+m.slice(0, 4), +m.slice(5), 0)).getUTCDate()) / 7), most = Math.max(...months.map(weeks)), peak = rows.reduce((a, b) => (b[e.value] ?? -1) > (a[e.value] ?? -1) ? b : a);
  const least = c.o.total === false ? 0 : w < 480 ? 74 : h < 260 ? 0 : 84, fit = k => { const cw = Math.min(64, (w - gapX * (k - 1)) / k / 7); return [cw, Math.min(cw * 1.5, ((h - 40) / Math.ceil(months.length / k) - 56 - least) / most)]; }, cols = [1, 2, 3, 4, 6].filter(n => n <= months.length).reduce((a, n) => Math.min(...fit(n)) > Math.min(...fit(a)) ? n : a, 1), [cw, ch] = fit(cols), lines = Math.ceil(months.length / cols), strip = least ? Math.min(150, (h - 40) / lines - 56 - ch * most) : 0, mh = 56 + ch * most + strip, dx = (w - gapX * (cols - 1) - cw * 7 * cols) / 2;
  c.room(lines * (56 + 13 * most + least) + 40);
  let out = '', pin = '', lost = 0;
  const pk = dow(peak[e.date]), pm = peak[e.date].slice(0, 7), mean = (m, k) => { const v = rows.filter(r => r !== peak && r[e.value] != null && r[e.date].slice(0, 7) === m && dow(r[e.date]) === k).map(r => r[e.value]); return v.length ? total(v) / v.length : null; }, usual = mean(pm, pk), much = usual ? peak[e.value] / usual : 0;
  months.forEach((m, i) => {
    const own = rows.filter(r => r[e.date].slice(0, 7) === m && r[e.value] != null).map(r => r[e.value]), x0 = dx + (i % cols) * (cw * 7 + gapX), y0 = Math.floor(i / cols) * mh, first = dow(m + '-01'), days = new Date(Date.UTC(+m.slice(0, 4), +m.slice(5), 0)).getUTCDate(), name = (s => textWidth(s, 15, 800) > cw * 7 + gapX - 8 ? `${+m.slice(5)}월` : s)(`${+m.slice(5) === 1 || !i ? `${m.slice(0, 4)}년 ` : ''}${+m.slice(5)}월`), sum = `합계 ${num(total(own), u)}`;
    out += text(x0, y0 + 10, name, { size: 15, weight: 800 }) + line(x0, y0 + 24, x0 + cw * 7, y0 + 24, K.ink, 2) + (cw < 13 ? '' : [...'일월화수목금토'].map((d, k) => text(x0 + cw * (k + .5), y0 + 35, d, { size: 12, at: 'middle', fill: K.sub })).join(''));
    if (own.length && textWidth(name, 15, 800) + textWidth(sum, 12, 600) + 10 < cw * 7) out += text(x0 + cw * 7, y0 + 11, sum, { size: 12, weight: 600, at: 'end', fill: K.sub });
    if (strip > 50) {
      // 요일마다 하루 평균을 막대로 세운다. 가장 많은 날은 그 요일의 평균 위로 넘친 몫만 진하다.
      const foot = y0 + 50 + ch * most + strip - 8, y = scale(0, max, foot, foot - strip + 30);
      out += Array.from({ length: 7 }, (_, k) => { const v = mean(m, k), x = x0 + cw * k + 1.5, own = m === pm && k === pk; return (v == null ? '' : box(x, y(v), cw - 3, foot - y(v), own ? 'rose' : 'sand', `${+m.slice(5)}월 ${'일월화수목금토'[k]}요일 평균|${num(v, u, 0)}`)) + (own && v != null ? box(x, y(peak[e.value]), cw - 3, y(v) - y(peak[e.value]), 'red', `${shortDate(peak[e.date])}|평균보다 ${gap(peak[e.value] - v, u)}`) : ''); }).join('') + line(x0, foot, x0 + cw * 7, foot, K.ink, 1.6);
      // 가장 많은 요일에만 하루 평균을 적는다
      const days7 = Array.from({ length: 7 }, (_, k) => mean(m, k) ?? -1), tip7 = days7.indexOf(Math.max(...days7)), say7 = num(days7[tip7], '', 0), w7 = textWidth(say7, 12, 700), x7 = Math.max(x0 + w7 / 2, Math.min(x0 + cw * 7 - w7 / 2, x0 + cw * (tip7 + .5))), px7 = x0 + cw * (pk + .5);
      if (days7[tip7] > 0 && w7 < cw * 7 && !(m === pm && Math.abs(x7 - px7) < w7 / 2 + cw / 2 + 2)) out += text(x7, y(days7[tip7]) - 9, say7, { size: 12, weight: 700, at: 'middle' });
      if (m === pm && much > 1.05) { const s = `평소 ${'일월화수목금토'[pk]}요일의 ${num(much, '배', 1)}`, tw = textWidth(s, 13, 800), mid = x0 + cw * (pk + .5); out += text(Math.min(w - tw, Math.max(0, mid - tw / 2)), y(peak[e.value]) - 11, s, { size: 13, weight: 800, fill: K.red, halo: true }); }
    }
    for (let d = 1; d <= days; d++) {
      const key = `${m}-${String(d).padStart(2, '0')}`, v = by.get(key), k = first + d - 1, x = x0 + (k % 7) * cw, y = y0 + 46 + Math.floor(k / 7) * ch, s = v == null ? null : shade(v, 0, max);
      if (!s) lost++;
      out += s ? `<rect x="${(x + 1).toFixed(1)}" y="${(y + 1).toFixed(1)}" width="${(cw - 2).toFixed(1)}" height="${(ch - 2).toFixed(1)}" fill="${s.fill}"${tip(`${shortDate(key)}|${num(v, u)}`)}/>` : box(x + 1, y + 1, cw - 2, ch - 2, 'hatch', `${shortDate(key)}|자료 없음`);
      if (key === peak[e.date]) pin = `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${cw.toFixed(1)}" height="${ch.toFixed(1)}" fill="none" stroke="${K.ink}" stroke-width="2.5"/>` + (cw > 17 && ch > 15 ? text(x + cw / 2, y + ch / 2, d, { size: 12, weight: 800, at: 'middle', fill: s.ink }) : '') + tag(w - dx, h - 20, `${shortDate(key)} ${num(v, u)}`);
    }
  });
  c.key(lost && ['hatch', `자료 없음 ${lost}일`], strip > 50 && ['sand', '아래 막대는 요일별 하루 평균, 숫자는 가장 많은 요일'], strip > 50 && much > 1.05 && ['red', `${shortDate(peak[e.date])}에 평균을 넘긴 몫`]);
  return out + pin + shadeKey(dx, h - 28, 0, max, u, Math.min(30, (w - dx * 2 - 150) / 5));
}

/** 범프. 한 곳이 올라온 이야기면 디딤판으로, 아니면 노선도로 그린다. */
export function bump(c) { return treads(c) ?? routes(c); }

/** 디딤판. 때마다 이름판을 순위대로 끼운다. 앞선 곳은 천장에 매달리고 제친 곳은 발밑의 디딤판이 되어, 결론 항목이 무엇을 밟고 올라섰는지 보인다. */
export function treads(c) {
  const { w, h, rows, e } = c, axis = timeAxis(rows.map(r => r[e.x])), xs = axis.xs, m = xs.length, ss = uniq(rows.map(r => r[e.series])), n = ss.length, star = ss.filter(s => hot(c, s)), at = (s, i) => rows.find(r => r[e.series] === s && r[e.x] === xs[i])?.[e.rank] ?? null, small = w < 480;
  if (star.length !== 1 || n < 3 || n > 8 || m < 3 || m > 10 || axis.gone.length || rows.length !== n * m || xs.some((_, i) => uniq(ss.map(s => at(s, i))).length !== n || ss.some(s => !(at(s, i) >= 1 && at(s, i) <= n)))) return null;
  const me = xs.map((_, i) => at(star[0], i)); if (me.at(-1) >= me[0]) return null;
  if (small) c.room(n * 46 + 30);
  const left = small ? 26 : 36, cw = (w - left) / m, rh = (h - 28) / n, X = i => left + cw * i, Y = r => (r - 1) * rh, pad = small ? 1.5 : 2.5, fs = w < 640 ? 12 : 14;
  // 좁은 칸에서는 모두에게 붙은 앞말(경쟁사 같은)을 떼고 적는다
  const same = ss.filter(s => s !== star[0]).map(s => s.split(' ')), ahead = small && same.every(q => q.length > 1 && q[0] === same[0][0]) ? same[0][0] : '', brief = s => ahead ? s.slice(ahead.length + 1) : s;
  let out = '', ok = rh > 24;
  const plate2 = (a, b, r, t, s, pen) => {
    const ww = (b - a + 1) * cw - pad * 2, l = wrap(brief(s), ww - 4, fs, 700, rh > 32 ? 2 : 1), cut = l.some(q => q.includes('…')) || l.length > brief(s).split(' ').length;
    if (cut) ok = false;
    return box(X(a) + pad, Y(r) + pad, ww, rh - pad * 2, t, `${xs[a]}${a === b ? '' : `부터 ${xs[b]}`} ${s}|${r}위`) + text(X(a) + cw * (b - a + 1) / 2, Y(r) + rh / 2, l, { size: fs, weight: t === 'ink' ? 800 : 600, at: 'middle', fill: pen });
  };
  ss.filter(s => s !== star[0]).forEach(s => {
    // 자리와 위아래가 같은 동안은 이름판 하나로 잇는다. 막 제친 때만 검게 떼어 놓는다
    const kind = xs.map((_, i) => at(s, i) < me[i] ? 'paper' : i && at(s, i - 1) < me[i - 1] ? 'ink' : 'sand');
    for (let i = 0, j; i < m; i = j) { j = i + 1; while (j < m && kind[j] === kind[i] && kind[i] !== 'ink' && at(s, j) === at(s, i)) j++; out += plate2(i, j - 1, at(s, i), kind[i], s, kind[i] === 'ink' ? K.paper : K.ink); }
  });
  for (let i = 0, j; i < m; i = j) {
    j = i + 1; while (j < m && me[j] === me[i]) j++;
    const ww = (j - i) * cw, say = i ? `${me[i]}위` : small ? `${me[i]}위` : `${star[0]} ${me[i]}위`, big = [26, 22, 18, 15, 13].find(q => textWidth(say, q, 800) + 10 < ww) ?? 12;
    if (i) out += `<rect x="${(X(i) - (w < 700 ? 4 : 7)).toFixed(1)}" y="${(Y(Math.min(me[i], me[i - 1])) + pad).toFixed(1)}" width="${w < 700 ? 8 : 14}" height="${(rh * (Math.abs(me[i] - me[i - 1]) + 1) - pad * 2).toFixed(1)}" fill="${K.red}"/>`;
    out += `<rect x="${(X(i) + (i ? -1 : pad)).toFixed(1)}" y="${(Y(me[i]) + pad).toFixed(1)}" width="${(ww - (i ? -1 : pad) - (j === m ? pad : -1)).toFixed(1)}" height="${(rh - pad * 2).toFixed(1)}" fill="${K.red}"${tip(`${xs[i]} ${star[0]}|${me[i]}위`)}/>` + text(X(i) + ww / 2, Y(me[i]) + rh / 2, say, { size: big, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' });
  }
  if (!ok) return null;
  c.key(['red', star[0]], ['paper', '앞선 곳'], ['ink', '막 제친 곳'], ['sand', '뒤에 둔 곳'], ahead && ['note', `칸 안의 이름은 모두 ${ahead}`]);
  const short = xs.map(s => String(s).replace(/^\d\d(\d\d)년 (\d)분기$/, "'$1.$2Q"));
  return out + Array.from({ length: n }, (_, r) => text(0, Y(r + 1) + rh / 2, `${r + 1}위`, { size: 12, weight: 600, fill: K.sub })).join('') + axisNames(w < 700 ? short : xs, xs.map((_, i) => X(i) + cw / 2), h - 11);
}

/** 노선도. 순위를 노선처럼 잇고 결론 노선에만 순위 숫자를 새긴다. 순위가 빈 때는 노선을 끊는다. */
export function routes(c) {
  if (c.rows.some(r => r[c.e.rank] != null && !(Number.isInteger(r[c.e.rank]) && r[c.e.rank] >= 1 && r[c.e.rank] <= 30))) throw new Error('순위는 1부터 30까지의 정수로 적어 주세요.');
  const { w, h, rows, e } = c, known = filled(c, [e.rank], e.series, '. 노선을 끊음'), axis = timeAxis(rows.map(r => r[e.x])), xs = axis.xs, ss = uniq(known.map(r => r[e.series])), worst = Math.max(...known.map(r => r[e.rank])), find = (s, x) => known.find(r => r[e.series] === s && r[e.x] === x)?.[e.rank] ?? null, right = Math.min(w * .34, Math.max(...ss.map(s => textWidth(s, 14, 800)))) + 20;
  const x = i => 44 + (w - 44 - right) * axis.at(i), y = scale(1, worst, 18, h - 58), short = xs.map(s => String(s).replace(/^\d\d(\d\d)년 (\d)분기$/, "'$1.$2Q")), used = [];
  let passed = '';
  skipped(c, axis.gone, '노선을 끊음');
  let out = crosses(xs.map((_, i) => x(i)), Array.from({ length: worst }, (_, i) => y(i + 1))) + Array.from({ length: worst }, (_, i) => text(0, y(i + 1), `${i + 1}위`, { fill: K.sub })).join('') + axisNames(w < 620 ? short : xs, xs.map((_, i) => x(i)), h - 14);
  const star = ss.filter(s => hot(c, s));
  [...ss].sort((a, b) => hot(c, a) - hot(c, b)).forEach(s => {
    const on = hot(c, s), v = xs.map(q => find(s, q)), bend = Math.min(26, (x(1) - x(0)) * .32), spans = runs(v, q => q != null);
    // 제친 상대의 노선은 자리를 내준 구간만 진하게 겹쳐 그린다
    if (on) v.forEach((q, i) => { if (!i || q == null || v[i - 1] == null || q >= v[i - 1]) return; ss.filter(t => t !== s && find(t, xs[i]) > q && find(t, xs[i - 1]) < v[i - 1]).forEach(t => { const [m, n] = [find(t, xs[i - 1]), find(t, xs[i])]; out += `<path d="${points([[x(i - 1), y(m)], [x(i - 1) + bend, y(m)], [x(i) - bend, y(n)], [x(i), y(n)]])}" fill="none" stroke="${K.ink}" stroke-width="4" stroke-linejoin="round"/>`; }); });
    out += spans.map(p => { const way = p.flatMap((i, k) => k ? [[x(i - 1) + bend, y(v[i - 1])], [x(i) - bend, y(v[i])], [x(i), y(v[i])]] : [[x(i), y(v[i])]]); return `<path d="${points(way)}" fill="none" stroke="${on ? K.red : K.edge}" stroke-width="${on ? 7 : 2.5}" stroke-linejoin="round"/>`; }).join('');
    spans.flat().forEach(i => { const d = on ? 11 : 4; out += `<rect x="${(x(i) - d).toFixed(1)}" y="${(y(v[i]) - d).toFixed(1)}" width="${d * 2}" height="${d * 2}" fill="${on ? K.red : K.paper}" stroke="${on ? K.red : K.edge}" stroke-width="2"${tip(`${xs[i]} ${s}|${v[i]}위`)}/>` + (on ? text(x(i), y(v[i]), v[i], { size: 14, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' }) : ''); });
    // 자리를 바꾼 때마다 누구를 제쳤는지 노선 밑의 한 줄에 모아 적는다. 노선 사이에 적으면 다른 회사의 선을 덮는다.
    let edge = 44;
    if (on) v.forEach((q, i) => { if (!i || q == null || v[i - 1] == null || q >= v[i - 1]) return; const beat = ss.filter(t => t !== s && find(t, xs[i]) > q && find(t, xs[i - 1]) < v[i - 1]); if (!beat.length) return; const t = `${beat[0]}${beat.length > 1 ? ` 외 ${beat.length - 1}곳` : ''}`, tw = textWidth(t, 12, 800), X = Math.min(w - right + 14 - tw, x(i) - tw / 2); if (star.length === 1 && X > edge) { passed += text(X, h - 36, t, { size: 12, weight: 800, fill: K.red }); edge = X + tw + 6; } else c.key(['note', `${axis.names?.[i] ?? xs[i]}: ${t} 제침`]); });
    const end = spans.at(-1).at(-1);
    used.push({ s, x: x(end) + 18, y: y(v[end]) });
  });
  const at = uniq(used.map(p => `${p.x} ${p.y}`)).flatMap(k => { const same = used.filter(p => `${p.x} ${p.y}` === k); return same.length < 2 ? same : spread(same, 17, 8, h - 40); });
  // 먼저 끊긴 노선의 이름이 다른 이름과 겹치면 한 줄 비켜 적는다
  const seats = [], hit = (p, y) => seats.some(q => Math.abs(q.y - y) < 16 && p.x < q.x + q.w && p.x + p.w > q.x);
  [...at].sort((p, q) => q.x - p.x).forEach(p => { p.w = Math.min(w - p.x, textWidth(p.s, 14, 800)); p.y = [0, 17, -17, 34, -34].map(d => p.y + d).find(y => y > 6 && y < h - 34 && !hit(p, y)) ?? p.y; seats.push(p); });
  if (passed) { passed += text(0, h - 36, '제친 곳', { size: 12, weight: 700, fill: K.sub }); c.key(['ink', '제친 상대가 내려간 자리']); }
  return out + passed + at.map(p => text(p.x, p.y, wrap(p.s, w - p.x, 14, 800, 1), { size: 14, weight: hot(c, p.s) ? 800 : 600, halo: true })).join('');
}

/** 스트림그래프. 가운데 축에서 위아래로 부풀고, 결론 계열의 정점에 깃발을 꽂는다. 빈 때는 비워 둔다. */
export function stream(c) {
  parts(c, c.e.y, c.e.x, '. 그때는 비워 둠');
  const { w, h, rows, e, u } = c, axis = timeAxis(rows.map(r => r[e.x])), xs = axis.xs, names = uniq(rows.map(r => r[e.series])), find = (x, s) => rows.find(r => r[e.x] === x && r[e.series] === s)?.[e.y] ?? null;
  skipped(c, axis.gone);
  const whole = xs.map(x => names.every(s => find(x, s) != null)), spans = runs(xs, (_, i) => whole[i]);
  if (!spans.length) throw new Error('모든 계열의 값이 함께 있는 시점이 없어 쌓을 수 없습니다. 라인 차트를 쓰세요.');
  // 결론 계열은 기준선 위로 솟고, 나머지는 기준선 아래로 쌓는다. 합친 두께가 전체다.
  const val = (i, s) => whole[i] ? find(xs[i], s) : 0, first = spans[0][0], end = spans.at(-1).at(-1), deep = names.filter(s => hot(c, s)), low = deep.length ? deep : [[...names].sort((a, b) => val(end, b) / (val(first, b) || 1) - val(end, a) / (val(first, a) || 1))[0]], up = names.filter(s => !low.includes(s)), tone = Object.fromEntries(names.map(s => [s, low.includes(s) ? hot(c, s) ? 'red' : 'ink' : up.indexOf(s) % 2 ? 'hatch' : 'sand']));
  const sum = (i, l) => total(l.map(s => val(i, s))), hi = Math.max(...xs.map((_, i) => sum(i, up))), lo = Math.max(...xs.map((_, i) => sum(i, low))), says = Object.fromEntries(names.map(s => [s, `${s} ${num(val(end, s))}`])), right = Math.max(...names.map(s => textWidth(says[s], 14, 800))) + 14, x = i => 2 + (w - right - 2) * axis.at(i), y = scale(-lo, hi, 6, h - 34), ends = [];
  let out = '';
  [[up, 1], [low, -1]].forEach(([list, d]) => {
    let base = xs.map(() => 0);
    list.forEach(s => {
      const top = base.map((b, i) => b + val(i, s) * d), v = xs.map((_, i) => val(i, s)), i = v.indexOf(Math.max(...v)), from = base;
      out += spans.map(p => { const q = p.length > 1 ? p.map(k => [x(k), k]) : [[x(p[0]) - 4, p[0]], [x(p[0]) + 4, p[0]]]; return shape([...q.map(([X, k]) => [X, y(top[k])]), ...q.map(([X, k]) => [X, y(from[k])]).reverse()], tone[s], `${s}|가장 많은 때 ${num(v[i], u)}`); }).join('');
      ends.push({ s, y: y((from[end] + top[end]) / 2) });
      base = top;
    });
  });
  c.key(low[0] && [hot(c, low[0]) ? 'red' : 'ink', `기준선 위: ${low.join(', ')}`], up.length && ['sand', '기준선 아래: 나머지']);
  out += line(0, y(0), w - right, y(0), K.ink, 2);
  // 처음의 두께를 자 한 마디로 삼아, 가장 깊은 곳을 몇 마디로 재는지 보인다
  const v = xs.map((_, i) => val(i, low[0])), i = v.indexOf(Math.max(...v)), one = v[first], n = one ? v[i] / one : 0, pen = tone[low[0]] === 'ink' ? K.paper : 'var(--sc-on-red)', H = y(0) - y(-one);
  let seat1 = null;
  if (i > first && (n > 1.2 || !one)) {
    const X = x(i), nice = H > 5, back = X > 120, say = `${axis.names[i]} ${num(v[i], u, 1)}`, more = one ? `${axis.names[first]} ${num(one, '', 2)}의 ${num(n, '배', 1)}` : `${axis.names[first]}는 0`, tw = Math.max(textWidth(say, 14, 800), textWidth(more, 14, 800));
    if (nice) out += line(x(first), y(-one), X, y(-one), pen === K.paper ? K.edge : K.red, 1.5, '4 3') + line(x(first), y(-one), X, y(-one), K.paper, .6, '4 3');
    out += line(X, y(0), X, y(-v[i]), pen, 2.5) + (nice ? Array.from({ length: Math.floor(n + 1e-9) + 1 }, (_, k) => line(X - (k ? 7 : 0), y(-one * k), X + (k ? 7 : 0), y(-one * k), pen, 2.5)).join('') : '');
    // 물결이 얕아 비어 있는 자리를 찾아 적고, 자의 끝과 선으로 잇는다
    const Y = 26, deepAt = q => { const k = Math.max(1, xs.findIndex((_, k) => x(k) >= q)), t = (q - x(k - 1)) / (x(k) - x(k - 1)); return y(-sum(k - 1, low)) * (1 - t) + y(-sum(k, low)) * t; }, free = a => a >= 0 && a + tw <= w - right && Array.from({ length: 13 }, (_, k) => a - 8 + (tw + 16) * k / 12).every(q => q < 0 || deepAt(q) > Y + 21), side = Array.from({ length: 40 }, (_, k) => k * 8).flatMap(d => [[X - 24 - d - tw, 1], [X + 24 + d, 0]]).find(([a]) => free(a));
    if (side) seat1 = [side[0], Y - 18, tw, 36];
    out += side ? line(X, y(-v[i]), side[1] ? side[0] + tw + 4 : side[0] - 4, Y, K.red, 1.5) + text(side[1] ? side[0] + tw : side[0], Y, [say, more], { size: 14, weight: 800, at: side[1] ? 'end' : 'start' }) : (c.key(['note', `${say}, ${more}`]), '');
  }
  // 두께를 읽는 법은 물결 바로 밑의 빈자리에 적는다. 자리가 없으면 범례로 옮긴다.
  const deepest = (a, b) => Math.min(...Array.from({ length: 9 }, (_, t) => { const q = a + (b - a) * t / 8, k = Math.max(1, xs.findIndex((_, k) => x(k) >= q)), r = xs.length < 2 ? 0 : (q - x(k - 1)) / ((x(k) - x(k - 1)) || 1); return y(-sum(k - 1, low)) * (1 - r) + y(-(xs[k] == null ? 0 : sum(k, low))) * r; })), hint = '위로 높을수록 많음', hw = textWidth(hint, 12, 600), spot = [w - right - hw - 4, 4].map(a => [a, a < 0 || xs.length < 2 ? 0 : deepest(a, a + hw) - 14]).find(([a, b]) => b > 12 && !(seat1 && a < seat1[0] + seat1[2] + 6 && a + hw + 6 > seat1[0] && b - 10 < seat1[1] + seat1[3]));
  if (spot) out += text(spot[0], spot[1], hint, { size: 12, weight: 600, fill: K.sub });
  else c.key(['note', '위로 높을수록 많음']);
  const beat = Math.max(...axis.names.map(n => textWidth(n, 12, 500))) + 24 > (x(end) - x(0)) / (xs.length - 1 || 1) ? 2 : 1;
  return out + axisNames(axis.names.map((n, i) => (xs.length - 1 - i) % beat ? '' : n), xs.map((_, i) => x(i)).map((q, i) => i === 0 ? q + 14 : i === xs.length - 1 ? q - 14 : q), h - 11) + text(x(end) + 10, 5, `${axis.names[end]} 값`, { size: 12, weight: 600, fill: K.sub }) + spread(ends, 20, 26, h - 40).map(p => text(x(end) + 10, p.y, says[p.s], { size: 14, weight: hot(c, p.s) ? 800 : 600, halo: true })).join('');
}

/** 히스토그램. 표본 하나를 벽돌 한 장으로 쌓는다. 기준을 넘긴 벽돌만 빨갛다. */
export function histogram(c) {
  const { w, h, e, u } = c, v = filled(c, [e.value]).map(r => r[e.value]).sort((p, q) => p - q), cut = c.o.threshold, step = (w < 480 ? 2 : 1) * (c.o.binWidth ?? (t => t[1] - t[0])(ticks(v[0], v.at(-1), 12))), off = cut ? cut.value - Math.floor(cut.value / step + 1e-9) * step : 0, slot = q => cut ? Math.ceil((q - off) / step - 1e-9) - 1 : Math.floor(q / step + 1e-9), edge = i => +(off + i * step).toFixed(6), reach = cut ? [...v, cut.value + step / 2] : v, a = slot(Math.min(...reach)), b = slot(Math.max(...reach)) + 1, bins = Array.from({ length: b - a }, () => []);
  if (bins.length > 80) throw new Error(`구간이 ${bins.length}개로 너무 많습니다. options.binWidth를 키우세요.`);
  v.forEach(q => bins[slot(q) - a].push(q));
  const bw = w / bins.length, mean = c.o.mean ? total(v) / v.length : null, top = mean == null ? 60 : 78, base = h - 32, most = Math.max(...bins.map(q => q.length));
  // 한 층에 하나씩 구간 폭 전체로 쌓아, 구간 안에 다른 모양이 생기지 않게 한다
  const m = 1, cell = bw - 3, tall = Math.min(14, (base - top) / most), seam = tall > 3.5 ? 1 : tall > 1.8 ? .5 : 0, x = scale(edge(a), edge(b), 0, w), half = quantile(v, .5), dp = places(v), cu = c.o.countUnit ?? '개', over = cut ? v.filter(q => q > cut.value) : [];
  c.key(['cross', `한 층이 ${c.o.countLabel ?? '표본 1개'}`], cut && ['red', `${cut.label ?? '기준'} 초과`], ['note', `${num(step, u)} 구간마다 모아 쌓음`]);
  let out = bins.map((list, i) => list.map((q, k) => `<rect x="${(i * bw + 1.5).toFixed(1)}" y="${(base - (k + 1) * tall + seam).toFixed(2)}" width="${cell.toFixed(1)}" height="${(tall - seam + (seam ? 0 : .3)).toFixed(2)}" fill="${cut && q > cut.value ? K.red : K.cross}"${tip(`${num(edge(a + i))}~${num(edge(a + i + 1), u)}|${list.length}${cu}`)}/>`).join('')).join('');
  out += axisNames(bins.map((_, i) => num(edge(a + i))).concat(num(edge(b))), bins.map((_, i) => i * bw).concat(w - textWidth(num(edge(b)), 12, 500) / 2), h - 12) + line(0, base, w, base, K.ink, 2);
  // 중앙값의 선은 벽돌 위에서 멈추고, 바닥 아래의 세모가 같은 자리를 짚는다
  const roof = q => base - Math.max(0, ...bins.filter((_, i) => (i + 1) * bw > q - 3 && i * bw < q + 3).map(l => Math.ceil(l.length / m) * tall)) - 3;
  const X = x(half), long = `중앙값 ${num(half, u, dp)}, 절반이 이 안`, covers = q => { const k = textWidth(q, 13, 700) / 2 + 4, m = Math.max(k, Math.min(w - k, X)); return cut && x(cut.value) > m - k && x(cut.value) < m + k; }, s = covers(long) ? `중앙값 ${num(half, u, dp)}` : long, tw = textWidth(s, 13, 700);
  out += text(Math.max(tw / 2, Math.min(w - tw / 2, X)), 38, s, { weight: 700, at: 'middle', halo: true }) + line(X, 48, X, roof(X), K.ink, 1.8) + `<path d="${points([[X, base + 2], [X + 6, base + 11], [X - 6, base + 11]], true)}" fill="${K.ink}"/>`;
  if (mean != null) { const t = `평균 ${num(mean, u, Math.max(1, dp))}`, half2 = textWidth(t, 13, 700) / 2, M = x(mean); out += text(Math.max(half2, Math.min(w - half2, M + (M < X ? -half2 : half2))), 57, t, { weight: 700, at: 'middle', halo: true }) + line(M, 66, M, base, K.paper, 4) + line(M, 66, M, base, K.ink, 1.6, '4 3'); }
  if (cut) out += ruler(x(cut.value), 26, x(cut.value), base, cut.label, w) + (over.length ? flag(x(cut.value) + 8, base - Math.ceil(Math.max(...bins.filter((_, i) => edge(a + i) >= cut.value - 1e-9).map(q => q.length), 0) / m) * tall - 16, `${over.length}${cu}, ${num(over.length / v.length * 100, '%')}`, w, { pole: 6 }) : '');
  return out;
}

/** 박스 플롯. 표본을 작은 것부터 한 가닥씩 눕혀 빗처럼 세운다. 한가운데 가닥이 중앙값이고 가운데 절반은 진하다. 끝이 가지런하면 고른 것이고, 비스듬하면 들쭉날쭉한 것이다. */
export function boxPlot(c) {
  const { w, h, e, u } = c, rows = filled(c, [e.value], e.group), names = uniq(c.rows.map(r => r[e.group])), all = rows.map(r => r[e.value]), of = n => rows.filter(r => r[e.group] === n).map(r => r[e.value]).sort((a, b) => a - b), sets = names.map(n => ({ n, v: of(n) })), full = sets.filter(p => p.v.length), dp = places(all), dm = Math.max(dp, c.o.mean ? 1 : 0, Math.min(1, places(full.map(p => quantile(p.v, .5)))));
  const lo = Math.min(0, ...all), hi = Math.max(0, ...all), left = Math.min(w * .26, Math.max(...names.map(n => textWidth(n, 14, 700))) + 14), aside = Math.max(textWidth('중앙값', 12, 700), ...full.map(p => textWidth(num(quantile(p.v, .5), u, dm), 16, 800)), ...(c.o.mean ? full.map(p => textWidth(`평균 ${num(total(p.v) / p.v.length, '', dm)}`, 12, 500)) : []), ...full.filter(p => p.v.length < 10).map(p => textWidth(`${p.v.length}개뿐`, 12, 500))) + 14;
  const x = scale(lo, hi, left + (lo < 0 ? 8 : 0), w - aside - 8), top = 20, step = (h - top - 26) / names.length, tall = step - Math.min(10, step * .18), most = Math.max(5, Math.floor(tall / 1.6)), marks = ticks(lo, hi, w < 480 ? 3 : 5), thin = full.some(p => p.v.length > most);
  if (w < 480) c.room(top + 26 + names.length * 62);
  const comb = (l, y, t, color, wide) => l.length ? `<path d="${l.map(([q, i]) => `M${x(0).toFixed(1)} ${(y + t * (i + .5)).toFixed(1)}H${x(q).toFixed(1)}`).join('')}" stroke="${color}" stroke-width="${wide.toFixed(2)}" fill="none" pointer-events="none"/>` : '';
  const body = sets.map(({ n, v }, i) => {
    const y = top + step * i + (step - tall) / 2, m = y + tall / 2, on = hot(c, n), head = text(left - 10, m, wrap(n, left - 12, 14, 700), { size: 14, weight: on ? 800 : 600, at: 'end' });
    if (!v.length) return head + text(left + 14, m, '자료 없음', { fill: K.sub });
    // 표본이 가닥보다 많으면 고르게 뽑아 그린다
    const N = Math.min(v.length, most), few = v.length < 10, list = Array.from({ length: N }, (_, k) => [N === v.length ? v[k] : quantile(v, (k + .5) / N), k]), t = Math.min(few ? 9 : 99, tall / N), Y = m - t * N / 2, core = ([, k]) => k + .5 > N * .25 && k + .5 < N * .75, q2 = quantile(v, .5), color = on ? K.red : K.ink, avg = total(v) / v.length;
    return head + `<rect x="${Math.min(x(v[0]), x(0)).toFixed(1)}" y="${Y.toFixed(1)}" width="${Math.max(1, x(v.at(-1)) - Math.min(x(v[0]), x(0))).toFixed(1)}" height="${(t * N).toFixed(1)}" fill="transparent"${tip(`${n}|표본 ${v.length}개, 절반이 ${num(quantile(v, .25), '', dm)}~${num(quantile(v, .75), u, dm)}`)}/>`
      + comb(few ? list : list.filter(p => !core(p)), Y, t, on ? 'var(--sc-s3)' : K.cross, few ? 5 : Math.max(1.1, t * .6)) + (few ? '' : comb(list.filter(core), Y, t, on ? K.red : K.edge, Math.max(1.3, t * .8)))
      + line(x(0), m, x(q2) - Math.sign(q2) * Math.min(5, Math.abs(x(q2) - x(0))), m, K.ink, 3) + `<path d="${points([[x(q2) - 7, m - 5], [x(q2), m], [x(q2) - 7, m + 5]], true)}" fill="${K.ink}"/>` + (c.o.mean ? `<path d="${points([[x(avg) - 6, m + tall / 2 - 5], [x(avg), m + tall / 2 - 11], [x(avg) + 6, m + tall / 2 - 5], [x(avg), m + tall / 2 + 1]], true)}" fill="${K.paper}" stroke="${K.ink}" stroke-width="2"/>` : '')
      + text(w, m - (c.o.mean || few ? 8 : 0), num(q2, u, dm), { size: 16, weight: 800, at: 'end', fill: color }) + (c.o.mean || few ? text(w, m + 10, few ? `${v.length}개뿐` : `평균 ${num(avg, '', dm)}`, { size: 12, at: 'end', fill: K.sub }) : '');
  }).join('');
  c.key(['line-edge', `한 가닥이 ${thin ? '표본 몇 개' : c.o.countLabel ?? '표본 1개'}, 진한 쪽이 가운데 절반`], ['line-ink', '한가운데 가닥이 중앙값'], c.o.mean && ['note', '흰 마름모는 평균']);
  return tickText(marks, x, h - 10, q => num(q, u), w - aside) + text(w, 8, '중앙값', { size: 12, weight: 700, at: 'end', fill: K.sub }) + body + line(x(0), top - 4, x(0), h - 24, K.ink, 2);
}

/** 비스웜. 사람 한 명이 점 하나다. 점 옆에는 목표선에서 위로 달성한 사람, 아래로 못 미친 사람을 한 칸씩 쌓아 인원을 바로 견준다. */
export function beeswarm(c) { return rooted(c) ?? swarm(c); }

/** 목표를 땅으로 두고 한 사람을 한 줄로 쌓는다. 넘긴 사람은 땅 위로, 못 미친 사람은 땅속으로 쌓여 높이가 곧 인원이다. 줄의 길이는 목표에서 벗어난 폭이다. */
export function rooted(c) {
  const { w, h, e, u, o } = c, goal = o.goal, rows = c.rows.filter(r => r[e.value] != null), names = uniq(c.rows.map(r => r[e.group]));
  if (goal == null || names.length < 2 || w / names.length < 84 || !rows.length) return null;
  const list = names.map(n => { const own = rows.filter(r => r[e.group] === n); return { n, own, up: own.filter(r => r[e.value] >= goal).sort((a, b) => a[e.value] - b[e.value]), down: own.filter(r => r[e.value] < goal).sort((a, b) => b[e.value] - a[e.value]) }; }), most = [Math.max(...list.map(g => g.up.length)), Math.max(...list.map(g => g.down.length))], step = Math.min(17, (h - 134) / (most[0] + most[1])), wide = Math.max(...rows.map(r => Math.abs(r[e.value] - goal)));
  if (w < 480 && most[0] + most[1] < 45) c.room(134 + (most[0] + most[1]) * 9);
  if (!(step >= 5) || !wide) return null;
  filled(c, [e.value], e.label, '. 인원에서 뺌');
  const cu = o.countUnit ?? '명', gw = w / names.length, half = Math.min(gw * .4, 92), d = places(rows.map(r => r[e.value])), ground = 54 + most[0] * step + (h - 134 - (most[0] + most[1]) * step) / 2, stars = names.filter(n => hot(c, n));
  c.key(['note', `한 줄이 한 ${cu === '명' ? '사람' : cu}, 줄이 길수록 목표와 차이가 큼`]);
  const strip = (q, i, x, way, on) => { const far = Math.abs(q[e.value] - goal) / wide * half, y = way < 0 ? ground - (i + 1) * step : ground + i * step; return `<rect x="${(x - far - 3).toFixed(1)}" y="${(y + .8).toFixed(1)}" width="${(far * 2 + 6).toFixed(1)}" height="${(step - 1.6).toFixed(1)}" fill="${way < 0 ? on ? K.red : K.edge : on ? K.rose : K.hatch}" stroke="${way < 0 ? 'none' : on ? K.red : K.edge}"${tip(`${q[e.label] ?? q[e.group]}|${num(q[e.value], u)}`)}/>`; };
  let out = `<rect x="0" y="${ground.toFixed(1)}" width="${w.toFixed(1)}" height="${(h - 26 - ground).toFixed(1)}" fill="${K.sand}" opacity=".38"/>`;
  list.forEach((g, k) => {
    const x = gw * (k + .5), on = hot(c, g.n), roof = ground - g.up.length * step, deep = ground + g.down.length * step;
    out += g.up.map((q, i) => strip(q, i, x, -1, on)).join('') + g.down.map((q, i) => strip(q, i, x, 1, on)).join('');
    out += !g.own.length ? text(x, ground - 16, '자료 없음', { at: 'middle', fill: K.sub }) : text(x, roof - 13, `${g.up.length}${cu}${gw > 118 ? ' 넘김' : ''}`, { size: on ? 19 : 15, weight: 800, at: 'middle', fill: on ? K.red : K.ink }) + (g.up.length && roof > 48 ? text(x, roof - 32, `최고 ${num(g.up.at(-1)[e.value], u, d, true)}`, { size: 12, at: 'middle', fill: K.sub }) : '') + (g.down.length ? text(x, deep + 12, `${g.down.length}${cu}${gw > 118 ? ' 못 미침' : ''}`, { size: 14, weight: on ? 800 : 600, at: 'middle' }) + text(x, deep + 29, `최저 ${num(g.down.at(-1)[e.value], u, d, true)}`, { size: 12, at: 'middle', fill: K.sub }) : '');
    out += text(x, h - 10, wrap(g.n, gw - 8, 15, 700, 1), { size: 15, weight: on ? 800 : 600, at: 'middle' });
  });
  const tick = ticks(0, wide, 4)[1], tl = tick / wide * half * 2 + 6, ts = `폭 ${num(tick, u === '%' ? '%p' : u)} 차이`;
  if (gw <= 118) out += text(w, ground - 13, '넘김', { size: 12, weight: 700, at: 'end', halo: true }) + text(w, ground + 14, '못 미침', { size: 12, weight: 700, at: 'end', halo: true });
  const fx = textWidth(`땅이 목표 ${num(goal, u)}`, 12, 700) + 28;
  if (fx + tl + 8 + textWidth(ts, 12, 600) < w - gw * .5) out += line(fx, 10, fx + tl, 10, K.edge, 5) + text(fx + tl + 8, 10, ts, { size: 12, weight: 600, fill: K.sub });
  return out + line(0, ground, w, ground, K.gold, 6) + line(0, ground, w, ground, K.ink, 1.4) + (s => { const tw = textWidth(s, 12, 700) + 14; return `<rect x="0" y="0" width="${tw.toFixed(1)}" height="21" fill="${K.gold}" stroke="${K.ink}"/>` + text(tw / 2, 10.5, s, { size: 12, weight: 700, at: 'middle', fill: 'var(--sc-on-gold)' }) + line(3, 21, 3, ground, K.ink, 1.2); })(`땅이 목표 ${num(goal, u)}`);
}

/** 목표가 없거나 묶음이 많을 때. 한 사람을 벽돌 하나로 값의 높이에 놓는다. */
export function swarm(c) {
  const { w, h, e, u } = c, rows = filled(c, [e.value], e.label, '. 인원에서 뺌'), names = uniq(c.rows.map(r => r[e.group])), goal = c.o.goal, v = rows.map(r => r[e.value]).concat(goal ?? []), yt = ticks(Math.min(...v), Math.max(...v), 5), left = Math.max(...yt.map(t => textWidth(num(t, u), 12, 500))) + 12, roof = goal != null && scale(Math.min(...v), Math.max(...v), h - 62, 26)(goal) < 90 ? 90 : 26, y = scale(Math.min(...v), Math.max(...v), h - 62, roof), gw = (w - left) / names.length, r = Math.max(3, Math.min(8, gw / 24, h / 48, Math.sqrt(gw * (h - 90) / Math.max(...names.map(n => rows.filter(q => q[e.group] === n).length)) / 14))), cu = c.o.countUnit ?? '명';
  let out = yt.map(t => text(left - 10, y(t), num(t, u), { size: 12, at: 'end', fill: K.sub })).join('') + crosses(names.flatMap((_, i) => [left + gw * i, left + gw * (i + 1)]), yt.map(y));
  if (goal != null) { out += ruler(left, y(goal), w, y(goal), '', w); c.key(['line-gold', `목표 ${num(goal, u)}`], names.some(n => hot(c, n)) && ['red', `${names.filter(n => hot(c, n)).join(', ')} 달성`], names.some(n => !hot(c, n)) && ['sand', '달성'], ['paper', '목표에 못 미침'], ['note', `벽돌 하나가 1${cu}`]); }
  names.forEach((n, i) => {
    const mid = left + gw * (i + .5), put = [], list = rows.filter(q => q[e.group] === n).sort((a, b) => a[e.value] - b[e.value]), on = hot(c, n);
    list.forEach(q => { const py = y(q[e.value]); let k = 0, px = mid, step = r; const busy = () => put.some(p => Math.abs(p[0] - px) < step * 2.1 && Math.abs(p[1] - py) < step * 2.1); while (k < 900 && busy()) { k++; px = mid + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * r * 1.05; if (Math.abs(px - mid) > gw / 2 - r - 2) { k = 1; step *= .7; px = mid; if (step < .5) break; } } put.push([px, py]); const up = goal == null || q[e.value] >= goal; out += `<rect x="${(px - r).toFixed(1)}" y="${(py - r).toFixed(1)}" width="${(r * 2).toFixed(1)}" height="${(r * 2).toFixed(1)}" fill="${up ? on ? K.red : K.sand : K.paper}" stroke="${on ? K.red : K.ink}" stroke-width="1.4"${tip(`${q[e.label] ?? n}|${num(q[e.value], u)}`)}/>`; });
    out += text(left + gw * (i + .5), h - 34, n, { size: 15, weight: on ? 800 : 600, at: 'middle' }) + text(left + gw * (i + .5), h - 12, !list.length ? '자료 없음' : goal == null ? `${list.length}${cu}` : `${list.length}${cu} 중 ${list.filter(q => q[e.value] >= goal).length}${cu}${gw > 110 ? ' 달성' : ''}`, { size: 14, weight: on ? 800 : 500, at: 'middle' });
  });
  return out;
}

/** 능선 벽돌. 표본 하나를 벽돌 하나로 쌓아 그룹의 분포를 견준다. 곡선으로 다듬지 않아 표본 수가 그대로 보인다. */
export function ridgeline(c) { return organ(c) ?? ridges(c); }

/** 줄마다 쌓은 분포. 사람이 너무 많거나 0 이하가 있으면 이 그림을 쓴다. */
export function ridges(c) {
  const { w, h, e, u } = c, rows = filled(c, [e.value], e.group), names = uniq(rows.map(r => r[e.group])), all = rows.map(r => r[e.value]), left = Math.min(w * .28, Math.max(...names.map(n => textWidth(n, 14, 700)), 58) + 14), wide = w - left - 6;
  // 벽돌이 너무 잘아지지 않게 줄마다 키를 확보하고, 구간은 벽돌이 가장 커지는 폭으로 고른다
  c.room(34 + names.length * (w < 480 ? 52 : 62));
  let unit = c.o.binWidth ?? 0;
  if (!unit) {
    const span = Math.max(...all) - Math.min(...all), tallest = (h - 34) / names.length - 9, size = s => { const bin = q => Math.floor(q / s + 1e-9), n = bin(Math.max(...all)) - bin(Math.min(...all)) + 1, wide1 = wide / n - 2, most = Math.max(...names.flatMap(g => { const b = {}; rows.filter(r => r[e.group] === g).forEach(r => { b[bin(r[e.value])] = (b[bin(r[e.value])] ?? 0) + 1; }); return Object.values(b); })); return n < 11 ? 0 : Math.max(...Array.from({ length: 14 }, (_, k) => Math.min(wide1 / (k + 1), tallest / Math.ceil(most / (k + 1))))); };
    if (span) unit = uniq(Array.from({ length: 24 }, (_, k) => (t => t[1] - t[0])(ticks(Math.min(...all), Math.max(...all), k + 5)))).reduce((a, s) => size(s) > size(a) * 1.08 ? s : a, (t => t[1] - t[0])(ticks(Math.min(...all), Math.max(...all), 28)));
  }
  unit ||= 1;
  const slot = v => Math.floor(v / unit + 1e-9), a = slot(Math.min(...all)), b = slot(Math.max(...all)) + 1, x = scale(a * unit, b * unit, left, w - 6), cell = (w - 6 - left) / (b - a), step = (h - 34) / names.length;
  const piles = names.map(n => { const v = rows.filter(r => r[e.group] === n).map(r => r[e.value]).sort((p, q) => p - q), bins = {}; v.forEach((q, i) => (bins[slot(q)] ??= []).push([q, i])); return { n, v, bins, mid: quantile(v, .5) }; });
  const most = Math.max(...piles.flatMap(p => Object.values(p.bins).map(q => q.length))), m = 1, bw = (cell - 2) / m, tall = Math.min(bw * 1.3, (step - 9) / Math.ceil(most / m)), dp = places(piles.map(p => p.mid)), marks = ticks(a * unit, b * unit, w < 480 ? 4 : 7);
  c.key(['sand', `벽돌 하나가 ${c.o.countLabel ?? '표본 1개'}`], ['note', `바닥의 세모가 중앙값. 숫자는 모두 ${u.trim() || '값'}`], ['note', `벽돌은 폭 ${num(unit)}짜리 구간에 모아 쌓음`]);
  return marks.map(m => line(x(m), 4, x(m), h - 26, K.cross, 1, '2 4') + text(Math.min(w - textWidth(num(m), 12, 500) / 2, x(m)), h - 10, num(m), { size: 12, at: 'middle', fill: K.sub })).join('') + piles.map(({ n, v, bins, mid }, i) => {
    const y = step * (i + 1), on = hot(c, n);
    return Object.entries(bins).map(([s, list]) => list.map(([q, i0], k) => `<rect x="${(x(s * unit) + 1 + (k % m) * bw + .5).toFixed(1)}" y="${(y - (Math.floor(k / m) + 1) * tall + .6).toFixed(1)}" width="${Math.max(.5, bw - 1).toFixed(1)}" height="${Math.max(.5, tall - 1.2).toFixed(1)}" fill="${on ? K.red : K.sand}" stroke="${on ? K.red : K.edge}" stroke-width=".7"${tip(`${n}|${num(q, u)}`)}/>`).join('')).join('')
      + line(left, y, w - 6, y, K.ink, 1.4) + (([name, few]) => text(left - 10, y - 24 - (name.length - 1) * 8, name, { size: name.length > 1 ? 12 : 14, weight: on ? 800 : 600, at: 'end' }) + text(left - 10, y - 8, `${num(mid, '', dp, true)}${few}`, { size: few ? 12 : 14, weight: 800, at: 'end', fill: on ? K.red : K.ink }))([wrap(n, left - 12, textWidth(n, 14, 700) > left - 12 && step > 44 ? 12 : 14, 700, step > 44 ? 2 : 1), v.length < 10 ? `(${v.length}개)` : ''])
      + `<path d="${points([[x(mid), y + .5], [x(mid) - 6, y + 9], [x(mid) + 6, y + 9]], true)}" fill="${on ? K.red : K.ink}"${tip(`${n} 중앙값|${num(mid, u)}`)}/>`;
  }).join('');
}

/** 시나리오 전망. 지난 실적은 검은 선, 앞으로는 때마다 비관과 낙관 사이를 눈금 기둥으로 세운다. */
export function scenarioFan(c) {
  const { w, e, u } = c, h = c.h - (c.w < 480 ? 36 : 20), time = timeAxis(c.rows.map(r => r[e.x])), rows = time.xs.map(s => c.rows.find(r => r[e.x] === s) ?? { [e.x]: s }), [low, mid, high] = [e.low, e.base, e.high], n = rows.length, k = rows.findLastIndex(r => r[e.actual] != null), past = rows.slice(0, k + 1), next = rows.slice(k + 1), all = rows.flatMap(r => [r[e.actual], r[low], r[mid], r[high]]).filter(v => v != null).concat(c.o.goal?.value ?? []);
  if (k < 0 || !next.length) throw new Error(k < 0 ? '자료 없음: 지난 실적이 하나는 있어야 전망을 이을 수 있습니다.' : '앞으로의 기간이 없습니다. 실적을 비운 행에 비관, 기준, 낙관을 적어 주세요.');
  const lost = past.filter(r => r[e.actual] == null).length + next.filter(r => [low, mid, high].some(f => r[f] == null)).length;
  if (lost) c.key(['none', `자료 없음 ${lost}곳은 비워 둠`]);
  if (next.some(r => r[low] != null && r[mid] != null && r[high] != null && !(r[low] <= r[mid] && r[mid] <= r[high]))) c.key(['none', '기준이 비관과 낙관 사이에 있지 않은 때가 있음. 값 확인']);
  const pad = (Math.max(...all) - Math.min(...all)) * .12 || 1, yt = ticks(Math.min(...all) - pad, Math.max(...all) + pad, 4), left = Math.max(...yt.map(t => textWidth(num(t), 12, 500))) + 12, pad2 = w < 480 ? 7 : 19, right = pad2 + Math.max(84, textWidth(`목표 ${num([...all].sort((a, b) => num(b).length - num(a).length)[0])}`, 13, 800) + 20), thin = 1, wideAll = (k * thin + n - 1 - k) || 1, x = i => left + (w - left - right) * (i <= k ? i * thin : k * thin + i - k) / wideAll, y = scale(Math.min(...all) - pad, Math.max(...all) + pad, h - 30, 28), axisNote = Math.min(...all) - pad > 0 && (c.o.goal && w < 480 || c.key(['note', '세로축은 0부터가 아님']), true), start = [x(k), y(past[k][e.actual])], way = f => [start, ...next.map((r, i) => [x(k + 1 + i), r[f] == null ? null : y(r[f])])], both = [0, ...next.map((r, i) => r[low] != null && r[high] != null ? i + 1 : null).filter(i => i != null)];
  const yearly = w < 480 && rows.every(r => /^\d{4}년 \d분기$/.test(r[e.x]));
  let out = crosses(rows.map((_, i) => x(i)), yt.map(y)) + yt.map(t => text(left - 10, y(t), num(t), { size: 12, at: 'end', fill: K.sub })).join('') + (yearly ? rows.map((r, i) => text(x(i), h - 11, `${String(r[e.x]).at(-3)}Q`, { size: 12, at: 'middle', fill: K.sub })).join('') + uniq(rows.map(r => String(r[e.x]).slice(0, 4))).map(q => { const own = rows.map((r, i) => String(r[e.x]).startsWith(q) ? x(i) : null).filter(v => v != null), a = own[0] - 9, b = own.at(-1) + 9; return line(a, h + 21, b, h + 21, K.edge) + text((a + b) / 2, h + 31, b - a > textWidth(`${q}년`, 12, 600) ? `${q}년` : `'${q.slice(2)}`, { size: 12, weight: 600, at: 'middle', fill: K.sub }); }).join('') : axisNames(rows.map(r => w < 620 ? String(r[e.x]).replace(/^\d\d(\d\d)년 (\d)분기$/, "'$1.$2Q") : String(r[e.x]).replace(/^\d\d(?=\d\d년)/, "'")), rows.map((_, i) => x(i)), h - 11));
  // 때마다 비관에서 낙관까지를 눈금 기둥으로 세운다. 눈금 한 칸의 값이 같아 폭이 얼마나 벌어지는지 센다.
  const room = (w - left - right) / wideAll, cw = Math.max(9, Math.min(pad2 * 2, room * .5)), rungs = ticks(Math.min(...all), Math.max(...all), Math.max(6, Math.floor((h - 58) / 13))), rung = rungs[1] - rungs[0];
  out += next.map((r, i) => r[low] == null || r[high] == null ? '' : ruled(y, r[low], r[high], x(k + 1 + i) - cw / 2, cw, 'sand', `${r[e.x]}|비관 ${num(r[low])}, 낙관 ${num(r[high], u)}`, rungs.filter(t => t > Math.min(r[low], r[high]) && t < Math.max(r[low], r[high])), true)).join('') + trail(way(mid), K.ink, 2, '2 5') + trail(past.map((r, i) => [x(i), r[e.actual] == null ? null : y(r[e.actual])]), K.ink, 4);
  c.key(next.some(r => r[low] != null && r[high] != null) && ['sand', w < 480 ? '비관에서 낙관' : `기둥은 비관에서 낙관까지, 한 칸이 ${num(rung, u)}`]);
  if (c.o.goal) {
    // 기준 전망에서 목표까지를 기둥 안에 채운다. 못 미친 몫만 빨갛고, 넘긴 몫은 검다.
    const goal = c.o.goal.value, G = y(goal), miss = next.map((r, i) => r[mid] == null ? null : { X: x(k + 1 + i), d: r[mid] - goal, top: Math.min(G, y(r[mid]), r[high] == null ? G : y(r[high])) }).filter(Boolean), fs = room > 46 ? 14 : 12, fit = room > Math.max(...miss.map(m => textWidth(gap(m.d), fs, 800))) + 1.5, sum = +total(miss.map(m => m.d)).toFixed(6);
    out += ruler(x(k), G, x(n - 1) + cw / 2, G, '', w) + miss.filter(m => m.d).map(m => box(m.X - cw * .24, Math.min(G, y(goal + m.d)), cw * .48, Math.abs(y(goal + m.d) - G), m.d < 0 ? 'red' : 'ink') + (fit ? text(m.X, m.top - 13, gap(m.d), { size: fs, weight: 800, at: 'middle', fill: m.d < 0 ? K.red : K.ink }) : '')).join('');
    const ends3 = next.every(r => r[low] != null && r[high] != null) && [low, high].map(f => gap(+total(next.map(r => r[f] - goal)).toFixed(6)));
    c.key(miss.some(m => m.d < 0) && ['red', w < 480 ? '목표 미달' : '목표에 못 미친 몫'], miss.some(m => m.d > 0) && ['ink', w < 480 ? '목표 초과' : '목표를 넘긴 몫'], miss.length > 1 && sum && ['note', w < 480 ? `차이 합계 ${gap(sum, u)}${ends3 ? `(비관 ${ends3[0]}, 낙관 ${ends3[1]})` : ''}` : `목표와의 차이를 모두 더하면 ${gap(sum, u)}${ends3 ? `(비관 ${ends3[0]}, 낙관 ${ends3[1]})` : ''}`]);
  }
  rows.forEach((r, i) => { const v = i > k ? r[mid] : r[e.actual]; if (v != null) out += i > k ? line(x(i) - cw / 2 - 3, y(v), x(i) + cw / 2 + 3, y(v), K.ink, 4) : `<rect x="${(x(i) - 5).toFixed(1)}" y="${(y(v) - 5).toFixed(1)}" width="10" height="10" fill="${K.ink}"${tip(`${r[e.x]}|${i > k ? `기준 ${num(v, u)}, 비관 ${num(r[low])}, 낙관 ${num(r[high])}` : num(v, u)}`)}/>`; });
  const names = [[high, '낙관'], [mid, '기준'], [low, '비관']].map(([f, s]) => [f, s, next.map(r => r[f]).filter(v => v != null).at(-1)]).filter(q => q[2] != null).map(([f, s, v]) => ({ s: `${s} ${num(v)}`, on: f === mid, y: y(v) }));
  if (c.o.goal) names.push({ s: `목표 ${num(c.o.goal.value)}`, y: y(c.o.goal.value), gold: true });
  // 맨 아래에는 때마다 실적과 기준 전망의 값을 적는다
  const each = rows.map((r, i) => i > k ? r[mid] : r[e.actual]), skip = Math.max(1, Math.ceil((Math.max(...each.map(v => v == null ? 0 : textWidth(num(v), 12, 800))) + 1) / room));
  out += each.map((v, i) => v == null || (n - 1 - i) % skip ? '' : text(x(i), h + 8 + (w < 480 && !yearly && skip < 2 && (n - 1 - i) % 2 ? 15 : 0), num(v), { size: 12, weight: i > k ? 800 : 600, at: 'middle', fill: i > k ? K.ink : K.sub })).join('');
  c.key(['note', `맨 아래는 실적과 기준 전망${w < 480 && axisNote ? ', 축은 0부터가 아님' : ''}`]);
  return out + line(x(k), 8, x(k), h - 30, K.ink, 1, '2 4') + text(x(k) - 8, 14, '실적', { weight: 700, at: 'end', fill: K.sub }) + text(x(k) + 8, 14, '전망', { weight: 700, fill: K.sub })
    + spread(names, 21, 12, h - 34).map(p => (p.gold && Math.abs(p.y - y(c.o.goal.value)) > 4 ? line(x(n - 1) + cw / 2, y(c.o.goal.value), w - right + 9 + pad2, p.y, K.gold, 3) : '') + (p.gold ? `<rect x="${w - right + 8 + pad2}" y="${(p.y - 10).toFixed(1)}" width="${right - 8 - pad2}" height="20" fill="${K.gold}" stroke="${K.ink}"/>` : '') + text(w - right + 13 + pad2, p.y, p.s, { size: 13, weight: p.on ? 800 : 600, fill: p.gold ? 'var(--sc-on-gold)' : K.ink })).join('');
}

/** 갑문. 하루에 크게 드나든 날마다 문을 세워 방을 나누고, 방마다 바닥선부터 잔고까지 물을 채운다. 문 옆 띠의 길이가 그날 드나든 양이다. */
export function locks(c) {
  const { w, h, rows, e, u } = c, xs = timeAxis(rows.map(r => r[e.x])).xs, v = xs.map(q => rows.find(r => r[e.x] === q)?.[e.y] ?? null), n = v.length, floor = c.o.floor, small = w < 480;
  if (!floor || c.o.highlight === 'max' || n < 8 || n > 62 || v.some(q => q == null || q <= floor.value)) return null;
  const hi = Math.max(...v), lo = Math.min(...v), a = v.indexOf(lo), b = v.indexOf(hi), d = v.map((q, i) => i ? q - v[i - 1] : 0), doors = d.map((_, i) => i).filter(i => Math.abs(d[i]) > (hi - lo) * .3);
  if (!doors.length || doors.length > 3 || !doors.includes(a) || d[a] > 0) return null;
  const base = h - 26, top = 34, dw = w / n, y = scale(floor.value, hi, base, top), rooms = [0, ...doors].map((s, i, l) => ({ s, t: l[i + 1] ?? n })), dp = places(v), when = shortDate(xs[a]);
  if (rooms.some(r => (r.t - r.s) * dw < 44)) return null;
  c.key(['line-gold', `바닥이 ${floor.label ?? '최소선'} ${num(floor.value, u)}`], ['sand', '물 높이가 그 위의 여유'], ['red', small ? '빠진 폭' : '하루에 빠진 폭'], ['rose', '최저일의 여유']);
  let out = rooms.map(r => { const X = i => dw * (i + .5), p = [[dw * r.s, y(v[r.s])], ...v.slice(r.s, r.t).map((q, k) => [X(r.s + k), y(q)]), [dw * r.t, y(v[r.t - 1])]]; return `<path d="${points([...p, [dw * r.t, base], [dw * r.s, base]], true)}" fill="${K.sand}"/>` + trail(p, K.ink, 2.5); }).join('');
  out += box(dw * a, y(lo), dw, base - y(lo), 'rose', `${when}|${num(lo, u)}, 여유 ${num(+(lo - floor.value).toFixed(dp), u)}`);
  const wide = small ? 9 : 14, post = small ? 5 : 8;
  // 문 하나에 띠 하나. 들어온 날은 빗금이 위로, 나간 날은 빨강이 아래로 간다
  out += doors.map(i => { const X = dw * i, p = y(v[i - 1]), q = y(v[i]), down = d[i] < 0, x0 = down ? X + post / 2 : X - post / 2 - wide, t = Math.min(p, q), s = Math.abs(p - q), tone = down ? K.red : K.hatch; return `<path d="${points([[x0, t], [x0 + wide, t], [x0 + wide, t + s], [x0, t + s]], true)}" fill="${tone}" stroke="${down ? K.red : K.edge}"${tip(`${shortDate(xs[i])}|${gap(+d[i].toFixed(dp), u)}`)}/>` + `<rect x="${(X - post / 2).toFixed(1)}" y="${(Math.min(p, q) - 12).toFixed(1)}" width="${post}" height="${(base - Math.min(p, q) + 12).toFixed(1)}" fill="${K.ink}"/>`; }).join('');
  out += v.map((q, i) => `<rect x="${(dw * i).toFixed(1)}" y="${top}" width="${dw.toFixed(1)}" height="${(base - top).toFixed(1)}" fill="transparent"${tip(`${shortDate(xs[i])}|${num(q, u)}`)}/>`).join('') + ruler(0, base, w, base, '');
  // 글자는 물속과 물 위의 빈자리에만 놓는다
  const tight = s => s.replace(/^\d+월 /, ''), put = [];
  rooms.forEach((r, k) => {
    const x0 = dw * r.s + (r.s ? post / 2 + 5 : 0), x1 = dw * r.t - (r.t < n ? post / 2 + 5 : 0), room = x1 - x0, m = (x0 + x1) / 2, mean = total(v.slice(r.s, r.t)) / (r.t - r.s), last = shortDate(xs[r.t - 1]), same = xs[r.s].slice(0, 7) === xs[r.t - 1].slice(0, 7), names = [`${shortDate(xs[r.s])}~${same ? tight(last) : last}`, `${tight(shortDate(xs[r.s]))}~${tight(last)}`, `${+xs[r.s].slice(8)}~${+xs[r.t - 1].slice(8)}`], name = names.find(s => textWidth(s, 12, 600) < room + 6);
    if (name) put.push(text(m, h - 9, name, { size: 12, weight: 600, at: 'middle', fill: K.sub }));
    const deep = base - y(Math.min(...v.slice(r.s, r.t))), said = ['평균', num(mean, room > 90 ? u : '', dp)], left = r.s === a ? Math.max(0, dw - post / 2 - 5) : 0;
    if (deep > 46 && textWidth(said[1], 14, 800) < room - left) put.push(text(m + left / 2, base - Math.min(deep / 2, 60), said, { size: 14, weight: 800, at: 'middle' }));
    if (!k || r.s === a) return;
    const gain = gap(+d[r.s].toFixed(dp), small ? '' : u); if (d[r.s] > 0) { const tw = textWidth(gain, 14, 800); if (dw * r.s - post - wide - 8 - tw > 0) put.push(text(dw * r.s - post - wide - 6, y(v[r.s]) + 18, gain, { size: 14, weight: 800, at: 'end' })); }
  });
  const X = dw * a, room = w - X - post / 2 - wide - 8, prev = rooms.find(r => r.t === a), drop = `${gap(+d[a].toFixed(dp), small ? '' : u)}`, fall = [drop, `(${num(d[a] / v[a - 1] * 100, '%', 0)})`], under = y(v[a - 1]) + 26;
  if (prev && Math.max(...fall.map(s => textWidth(s, small ? 15 : 18, 800))) + 16 < (a - prev.s) * dw) put.push(text(X - post / 2 - 10, under + 10, fall, { size: small ? 15 : 18, weight: 800, at: 'end', fill: K.red })); else c.key(['red', `${when} ${fall.join('')}`]);
  const low = [[when, num(lo, u), `여유 ${num(+(lo - floor.value).toFixed(dp), u)}`], [when, num(lo, u)], [tight(when), num(lo), '최저']].slice(small ? 2 : 0).find((l, i, all) => i === all.length - 1 || l.every(s => textWidth(s, 14, 800) < room)), fits = low.every(s => textWidth(s, 14, 800) < room), tail = rooms.at(-1), peak = Math.min(...v.slice(a, tail.t).map(y));
  // 최저일의 글은 최저점 바로 위에 두고 짧은 선으로 잇는다
  const lx = X + post / 2 + wide + 5, over = Math.max(...low.map(s => textWidth(s, 14, 800))), roof = Math.min(...v.slice(a, tail.t).filter((_, i) => dw * (a + i - .5) < lx + over + 4).map(y)) - 10, tallL = low.length * 17;
  if (fits && tail.s === a && roof - tallL > top + 4) put.push(line(lx + 1, y(lo) - 1, lx + 1, roof + 1, K.red, 1.6) + text(lx, roof - tallL / 2, low, { size: 14, weight: 800, fill: K.red })); else c.key(['red', low.slice(0, 2).join(' ')]);
  if (n - 1 > a + 1 && tail.s === a) { const s = [`${shortDate(xs[n - 1])} ${num(v[n - 1], u)}`, `${tight(shortDate(xs[n - 1]))} ${num(v[n - 1])}`].find(s => textWidth(s, 12, 700) < room); if (s && base - Math.max(...v.slice(Math.max(a, n - 1 - Math.ceil((textWidth(s, 12, 700) + 6) / dw))).map(y)) > 28) put.push(text(w - 4, base - 13, s, { size: 12, weight: 700, at: 'end' })); }
  const crown = `${when.split(' ')[0] === shortDate(xs[b]).split(' ')[0] && small ? tight(shortDate(xs[b])) : shortDate(xs[b])} ${num(hi, u)}`, half = textWidth(crown, 13, 700) / 2;
  return out + put.join('') + text(Math.max(half, Math.min(w - half, dw * (b + .5))), top - 22, crown, { weight: 700, at: 'middle' }) + line(dw * (b + .5), top - 12, dw * (b + .5), top - 3, K.ink, 1.4);
}

/** 지퍼. 뒤지던 계열이 앞선 계열을 따라잡을 때, 앞선 쪽을 곧게 펴고 벌어진 폭을 그대로 벌린다. 손잡이가 앞지른 자리다. */
export function zipper(c) {
  const { w, rows, e, u } = c, two = c.o.between, small = w < 480;
  if (!two || c.o.bands || !hot(c, two[0]) || hot(c, two[1])) return null;
  const axis = timeAxis(rows.map(r => r[e.x])), xs = axis.xs, n = xs.length, ss = uniq(rows.map(r => r[e.series])), find = (x, s) => rows.find(r => r[e.x] === x && r[e.series] === s)?.[e.y] ?? null, [a, b] = two, d = xs.map(q => minus(find(q, a), find(q, b)));
  if (n < 4 || n > 16 || ss.length > 5 || axis.gone.length || xs.some(q => ss.some(s => find(q, s) == null)) || d[0] >= 0 || d.at(-1) <= 0 || d.filter((v, i) => i && v > 0 !== d[i - 1] > 0).length !== 1) return null;
  const dp = places(rows.map(r => r[e.y])), list = [a, b, ...ss.filter(s => !two.includes(s))], left = Math.max(textWidth('차이', 13, 800), ...list.map(s => textWidth(s, 13, 800))) + (small ? 6 : 14), step = (w - left) / n, x = i => left + step * (i + .5), cell = Math.max(...list.flatMap(s => xs.map(q => textWidth(num(find(q, s), '', dp), 12, 800))), ...d.map(v => textWidth(gap(+v.toFixed(dp)), 12, 800)));
  if (left > w * .3 || cell + 1 > step) return null;
  const mild = axis.names.every(s => /^\d+월$/.test(s)), names = axis.names.map((s, i) => mild && step < 30 && i ? s.replace('월', '') : s), pack = Math.ceil((Math.max(...names.map(s => textWidth(s, 12, 500))) + 4) / step), rh = 21, foot = (list.length + 1) * rh + 26;
  if (small) c.room(foot + 210);
  const top = small ? 48 : 40, floor = c.h - foot - (small ? 26 : 22), k = (floor - top) / (Math.max(...d) - Math.min(...d)), Y0 = top + Math.max(...d) * k, y = v => Y0 - v * k, t = small ? 11 : 18, turn = d.findIndex(v => v > 0), f = d[turn - 1] / (d[turn - 1] - d[turn]), Z = x(turn - 1 + f), low = d.map((v, i) => [x(i), y(v)]);
  if (floor - top < 62) return null;
  const at = X => { const i = Math.max(0, Math.min(n - 2, Math.floor((X - x(0)) / step))); return low[i][1] + (low[i + 1][1] - low[i][1]) * (X - x(i)) / step; }, open = [...low.slice(0, turn), [Z, Y0]], lead = [[Z, Y0], ...low.slice(turn)];
  c.key(['hatch', `${b}에 뒤진 폭`], ['red', '앞선 폭'], ['note', `${josa(b, '을', '를')} 곧게 펴고 차이만 벌림`]);
  let out = `<path d="${points([...open, [x(0), Y0]], true)}" fill="${K.hatch}"/>` + `<path d="${points([[x(0) - step * .4, Y0 - t], [w, Y0 - t], [w, Y0], [x(0) - step * .4, Y0]], true)}" fill="${K.sand}" stroke="${K.edge}"/>`;
  // 두 띠의 이. 벌어진 곳에서는 떨어져 있고 만나면 맞물린다
  const pitch = small ? 9 : 15, tooth = small ? 7 : 12;
  for (let X = x(0); X < Z - 6; X += pitch) { const room = at(X) - Y0, long = Math.min(tooth, room * .48); out += `<rect x="${X.toFixed(1)}" y="${Y0.toFixed(1)}" width="${pitch * .42}" height="${long.toFixed(1)}" fill="${K.ink}"/>` + (X + pitch * .92 < Z ? (Q => `<rect x="${Q.toFixed(1)}" y="${(at(Q) - Math.min(tooth, (at(Q) - Y0) * .48)).toFixed(1)}" width="${pitch * .42}" height="${(Math.min(tooth, (at(Q) - Y0) * .48) + 1).toFixed(1)}" fill="${K.red}"/>`)(X + pitch * .5) : ''); }
  out += `<path d="${points([[low[0][0] - step * .4, low[0][1]], ...open, ...[...open].reverse().map(([p, q]) => [p, q + t]), [low[0][0] - step * .4, low[0][1] + t]], true)}" fill="${K.red}"/>` + `<path d="${points([...lead, [x(n - 1), Y0], [Z, Y0]], true)}" fill="${K.red}"/>`;
  // 손잡이
  const hs = small ? 11 : 17, mark = [].concat(c.o.mark ?? []).find(m => xs.indexOf(m.x) === turn), said = `${axis.names[turn]} ${mark?.label ?? `${b} 추월`}`;
  out += `<path d="${points([[Z - hs, Y0 - hs * .9], [Z + hs * .3, Y0 - hs * .9], [Z + hs * .9, Y0 - hs * .4], [Z + hs * .9, Y0 + hs * .4], [Z + hs * .3, Y0 + hs * .9], [Z - hs, Y0 + hs * .9]], true)}" fill="${K.ink}" stroke="${K.paper}" stroke-width="1.5"/>` + `<rect x="${(Z - hs * .4).toFixed(1)}" y="${(Y0 + hs * .9).toFixed(1)}" width="${hs * .8}" height="${hs * 2}" fill="${K.paper}" stroke="${K.ink}" stroke-width="2.2"/>`;
  const tw = textWidth(said, 14, 800), sx = Math.max(left + tw, Math.min(w - textWidth(gap(+d.at(-1).toFixed(dp), small ? '' : u), 16, 800) - 12, Z + hs + 6)), sy = Y0 - Math.max(t, hs) - 17;
  out += (sx - tw < Z + step && y(Math.max(...d)) < sy + 10 && sx > x(turn) - 4 ? text(Math.min(sx, x(turn) - 6), sy, said, { size: 14, weight: 800, at: 'end', fill: K.red }) : text(sx, sy, said, { size: 14, weight: 800, at: 'end', fill: K.red }));
  const say0 = `${axis.names[0]} ${gap(+d[0].toFixed(dp), u)}`, w0 = textWidth(say0, 14, 800); if (-d[0] * k > 44 && x(1) < Z) out += text(x(0) + 6, Y0 + -d[0] * k * .46, say0, { size: 14, weight: 800, halo: true });
  const end = gap(+d.at(-1).toFixed(dp), small ? '' : u); out += text(w, Math.min(y(d.at(-1)), Y0 - t) - 14, end, { size: 16, weight: 800, at: 'end', fill: K.red });
  const y0 = c.h - foot + 8; out += names.map((s, i) => i % pack ? '' : text(x(i), y0, s, { size: 12, at: 'middle', fill: K.sub })).join('') + line(0, y0 + 11, w, y0 + 11, K.ink, 1.4);
  [...list, '차이'].forEach((s, j) => { const Y = y0 + 23 + rh * j, on = s === a || j === list.length; out += text(0, Y, s, { size: 13, weight: on ? 800 : 600, fill: s === a ? K.red : K.ink }) + xs.map((q, i) => { const v = j === list.length ? d[i] : find(q, s), ends = !i || i === n - 1; return text(x(i), Y, j === list.length ? gap(+v.toFixed(dp)) : num(v, '', dp), { size: 12, weight: j === list.length || (on && ends) ? 800 : 500, at: 'middle', fill: j === list.length && v > 0 ? K.red : K.ink }); }).join('') + (j === list.length - 1 ? line(0, Y + rh / 2, w, Y + rh / 2, K.cross) : ''); });
  return out;
}

/** 올이 풀리는 밧줄. 굵기가 남은 비율이고, 시점마다 떠난 만큼의 올이 아래로 풀려 끊긴다. */
export function ropes(c) {
  const { w, e } = c, rows = c.rows, names = uniq(rows.map(r => r[e.cohort])), cols = uniq(rows.map(r => r[e.period])).sort((a, b) => a - b), small = w < 480, find = (n, p) => rows.find(r => r[e.cohort] === n && r[e.period] === p), size = n => find(n, 0)?.[e.size] ?? rows.find(r => r[e.cohort] === n && r[e.size] > 0)?.[e.size], rate = (n, p) => find(n, p)[e.value] / size(n) * 100, unit = c.o.periodUnit ?? '', lead = names.filter(n => hot(c, n));
  if (lead.length !== 1 || names.length < 3 || names.length > 10 || cols[0] !== 0 || cols.length < 3 || cols.length > 10 || rows.some(r => r[e.period] == null || r[e.value] == null || r[e.value] < 0 || !(size(r[e.cohort]) > 0)) || names.some(n => { const own = cols.filter(p => find(n, p)); return own[0] !== 0 || own.some((p, i) => p !== cols[i] || rate(n, p) > 100 || (i && rate(n, p) > rate(n, own[i - 1]) + 1e-9)); })) return null;
  const show = small ? cols.slice(0, 5) : cols, brief = n => small ? String(n).replace('년 ', '.').replace('분기', 'Q') : n, star = lead[0], mean = p => { const l = names.filter(n => n !== star && find(n, p)); return l.length > 1 ? total(l.map(n => rate(n, p))) / l.length : null; };
  const last = show.includes(c.o.at) && find(star, c.o.at) && mean(c.o.at) != null ? c.o.at : show.filter(p => p && find(star, p) && mean(p) != null).at(-1);
  if (last == null) return null;
  if (small) c.room(26 + names.length * 38);
  const h = c.h, left = Math.min(w * .3, Math.max(...names.map(n => textWidth(brief(n), 13, 800)))) + 10, head = Math.max(...names.map(n => textWidth(num(size(n), '명'), 13, 600))) + 10, x0 = left + head, cw = (w - x0) / (show.length - 1), top = 24, step = (h - top) / names.length, thin = step < 30, H = Math.min(34, step - (thin ? 4 : 10)), pack = Math.ceil((Math.max(...show.map(p => textWidth(`${p}${unit} 뒤`, 12, 700))) + 4) / cw);
  if (H < 17 || cw < 40 || H * Math.min(...rows.filter(r => show.includes(r[e.period])).map(r => rate(r[e.cohort], r[e.period]))) / 100 < (thin ? 11.5 : 0) || names.some(n => textWidth(brief(n), 13, 800) > left - 8)) return null;
  const diff = rate(star, last) - mean(last), cd = Math.abs(Math.round(rate(star, last)) - Math.round(mean(last)) - diff) >= .5 ? 1 : 0, more = +diff.toFixed(cd), note = [`${last}${unit} 뒤 다른 묶음 평균 ${num(+mean(last).toFixed(cd), '%', cd)}보다`, `${gap(more, '%')} ${more >= 0 ? '더 남음' : '덜 남음'}`], tail = x0 + cw * (show.filter(p => find(star, p)).length - 1) + 12, fits = tail + Math.max(...note.map(s => textWidth(s, 13, 800))) < w && step > 30;
  c.key(['sand', '굵기가 남은 비율'], ['edge', '풀린 올이 떠난 몫'], more >= 0 ? ['red', fits ? '다른 묶음 평균보다 더 남은 굵기' : !small ? `${last}${unit} 뒤 평균보다 ${gap(more, '%')} 더 남음` : `다른 묶음 평균보다 더 남은 굵기, ${last}${unit} 뒤 ${gap(more, '%')}`] : ['rose', star], show.length < cols.length && ['note', `${show.at(-1)}${unit} 뒤까지만 보임`], !fits && more < 0 && ['note', note.join(' ')]);
  let out = text(left, 9, '시작', { size: 12, weight: 700, fill: K.sub }) + show.slice(1).map((p, k) => k % pack ? '' : text(Math.min(w - textWidth(`${p}${unit} 뒤`, 12, 700) / 2, x0 + cw * (k + .5)), 9, `${p}${unit} 뒤`, { size: 12, weight: 700, at: 'middle', fill: K.sub })).join('');
  names.forEach((n, i) => {
    const y = top + step * i + 3, on = n === star, own = show.filter(p => find(n, p)), tone = on ? K.rose : K.sand;
    out += text(0, y + H / 2, brief(n), { size: 13, weight: on ? 800 : 600, fill: on ? K.red : K.ink }) + text(left, y + H / 2, num(size(n), '명'), { size: 13, weight: 500, fill: K.sub });
    // 한 구간의 굵기는 그 시점에 남은 비율이다. 줄어든 만큼은 앞 구간의 끝에서 풀려 내려온다
    own.slice(1).forEach((p, k) => {
      const X = x0 + cw * k, r = rate(n, p), was = rate(n, own[k]), t = H * r / 100, g = H * (was - r) / 100, len = Math.min(cw * .5, 34), sag = thin ? Math.max(0, Math.min(5, step - 2 - t - g)) : Math.max(0, Math.min(H - H * was / 100 + 5, 7)), m = mean(p), over = on && m != null && r > m ? H * (r - m) / 100 : 0;
      if (g > .2) out += `<path d="M${X.toFixed(1)} ${(y + t).toFixed(1)}C${(X + len * .5).toFixed(1)} ${(y + t).toFixed(1)} ${(X + len * .6).toFixed(1)} ${(y + t + sag).toFixed(1)} ${(X + len).toFixed(1)} ${(y + t + sag).toFixed(1)}L${(X + len - 3).toFixed(1)} ${(y + t + sag + g * .5).toFixed(1)}L${(X + len).toFixed(1)} ${(y + t + sag + g).toFixed(1)}C${(X + len * .6).toFixed(1)} ${(y + t + sag + g).toFixed(1)} ${(X + len * .5).toFixed(1)} ${(y + t + g).toFixed(1)} ${X.toFixed(1)} ${(y + t + g).toFixed(1)}Z" fill="${K.edge}"${tip(`${n} ${p}${unit} 뒤|떠난 몫 ${num(was - r, '%p', 1)}`)}/>`;
      out += `<rect x="${X.toFixed(1)}" y="${y.toFixed(1)}" width="${(cw + .5).toFixed(1)}" height="${t.toFixed(1)}" fill="${tone}"${tip(`${n} ${p}${unit} 뒤|${num(r, '%')}`)}/>` + (over ? `<rect x="${X.toFixed(1)}" y="${(y + t - over).toFixed(1)}" width="${(cw + .5).toFixed(1)}" height="${over.toFixed(1)}" fill="${K.red}" pointer-events="none"/>` : '');
      const s = num(r, '%', 0), tw = textWidth(s, on ? 14 : 12, 800) / 2 + 5, m0 = X + cw / 2;
      // 가로 골 하나가 20%다. 글자가 있는 자리는 비운다
      out += [20, 40, 60, 80].filter(q => q < r - 3).map(q => y + H * q / 100).map(q => q < y + t - over - 1 ? line(X, q, m0 - tw, q, K.paper, 1) + line(m0 + tw, q, X + cw, q, K.paper, 1) : '').join('');
      out += line(X, y, X + cw, y, on ? K.red : K.ink, 1.4) + line(X, y + t, X + cw, y + t, on ? K.red : K.ink, 1.4) + text(m0, y + Math.max(Math.min(8, t / 2), (t - over) / 2), s, { size: on && !thin ? 14 : 12, weight: on ? 800 : 600, at: 'middle' });
    });
    const end = own.at(-1), X = x0 + cw * (own.length - 1); if (own.length > 1) out += line(X, y - 2, X, y + H * rate(n, end) / 100 + 2, on ? K.red : K.ink, 3);
  });
  if (fits) out += text(tail, top + step * names.indexOf(star) + 3 + H / 2 - 1, note, { size: 13, weight: 800, fill: more >= 0 ? K.red : K.ink });
  return out;
}

/** 파이프오르간. 한 사람이 관 하나이고 관의 길이가 값이다. 묶음 안에서 짧은 관부터 세워 구간으로 뭉치지 않고 모두 보인다. */
export function organ(c) {
  const { w, h, e, u } = c, rows = c.rows, names = uniq(rows.map(r => r[e.group])), small = w < 480, star = names.filter(n => hot(c, n));
  if (rows.some(r => !(r[e.value] > 0) || r[e.group] == null) || names.length < 2 || names.length > 8 || star.length !== 1) return null;
  const packs = names.map(n => { const v = rows.filter(r => r[e.group] === n).map(r => r[e.value]).sort((a, b) => a - b); return { n, v, mid: quantile(v, .5) }; }), hi = Math.max(...rows.map(r => r[e.value])), marks = ticks(0, hi, small ? 4 : 6).filter(t => t <= hi), left = Math.max(...marks.map(t => textWidth(num(t), 12, 500))) + 8, air = small ? 5 : 12, pipe = (w - left - air * (names.length - 1)) / rows.length;
  if (pipe < 1.2 || packs.some(p => p.v.length < 5)) return null;
  const dp = places(packs.map(p => p.mid)), base = h - 44, y = scale(0, hi, base, 26), me = packs.find(p => p.n === star[0]), other = packs.filter(p => p !== me).sort((a, b) => Math.abs(names.indexOf(a.n) - names.indexOf(me.n)) - Math.abs(names.indexOf(b.n) - names.indexOf(me.n)) || b.mid - a.mid)[0];
  let run = left; packs.forEach(p => { p.x = run; p.w = pipe * p.v.length; run += p.w + air; });
  if (packs.some(p => Math.max(textWidth(num(p.mid, '', dp, true), 14, 800), textWidth(p.n, 13, 800)) > p.w + air - 3)) return null;
  c.key(['cross', `관 하나가 ${c.o.countLabel ?? '표본 1개'}, 길이가 ${e.value}`], ['ink', `검은 관과 아래 숫자는 중앙값(${u.trim() || '값'})`]);
  let out = marks.map(t => t ? line(left - 4, y(t), w, y(t), K.cross, 1, '2 4') + text(left - 8, y(t), num(t), { size: 12, at: 'end', fill: K.sub }) : '').join('');
  out += packs.map(p => { const on = p === me, slim = pipe > 3 ? pipe - 1.1 : pipe + .1, m = Math.floor((p.v.length - 1) / 2); return p.v.map((q, i) => `<rect x="${(p.x + pipe * i).toFixed(2)}" y="${y(q).toFixed(1)}" width="${slim.toFixed(2)}" height="${(base - y(q)).toFixed(1)}" fill="${i === m ? K.ink : on ? K.red : K.cross}"${tip(`${p.n}|${num(q, u)}`)}/>`).join('') + text(p.x + p.w / 2, base + 14, p.n, { size: 13, weight: on ? 800 : 600, at: 'middle' }) + text(p.x + p.w / 2, base + 33, num(p.mid, '', dp, true), { size: 14, weight: 800, at: 'middle', fill: on ? K.red : K.ink }); }).join('') + line(left, base, w, base, K.ink, 2.4);
  // 바로 아래 묶음의 중앙값에서 결론 묶음의 중앙값까지를 재어 둔다
  const up = me.mid - other.mid, before = other.x < me.x, X = before ? me.x - air / 2 : me.x + me.w + air / 2, from = other.x + pipe * (Math.floor((other.v.length - 1) / 2) + .5), to = me.x + pipe * (Math.floor((me.v.length - 1) / 2) + .5), s = gap(+up.toFixed(dp), small ? '' : u), tw = textWidth(s, small ? 15 : 18, 800);
  if (up > 0 && y(other.mid) - y(me.mid) > 22 && before && X - 12 - tw > left) out += line(from, y(other.mid), X, y(other.mid), K.red, 1.5, '4 3') + line(X, y(other.mid), X, y(me.mid), K.red, 3) + line(X - 5, y(me.mid), to, y(me.mid), K.paper, 3) + line(X - 5, y(me.mid), to, y(me.mid), K.red, 1.5, '4 3') + `<rect x="${(X - 14 - tw).toFixed(1)}" y="${(y(me.mid) - 11).toFixed(1)}" width="${(tw + 6).toFixed(1)}" height="22" fill="${K.paper}"/>` + text(X - 11, y(me.mid), s, { size: small ? 15 : 18, weight: 800, at: 'end', fill: K.red });
  else c.key(['red', `${me.n} 중앙값이 ${other.n}보다 ${gap(+up.toFixed(dp), u)}`]);
  return out;
}
