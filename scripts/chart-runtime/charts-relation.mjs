/** 관계와 흐름, 계층, 지도 차트. 함수마다 c(크기, 자료, 필드 이름, 설정)를 받아 SVG 조각을 돌려준다. */
import { axisNames, shortDate, K, esc, num, gap, textWidth, wrap, text, plate, tip, box, line, points, shape, trail, ruler, scale, ticks, crosses, ruled, spread, shade, shadeKey, quantile, places, josa, uniq, total, hot, part, parts, filled, blank, bounds, apart, percent, pile, say } from './kit.mjs';
import { tag } from './charts-trend.mjs';
import { ISLETS, KOREA, SIDO_ALIAS, TILES } from './korea.mjs';

/** 두 값을 가로세로에 놓는 차트의 축. 십자 격자와 눈금, 축 이름을 그린다. */
export function plane(c, xs, ys, left = 46, room = .1, foot = false) {
  const { w, h, o } = c, px = (Math.max(...xs) - Math.min(...xs)) * room || Math.abs(xs[0]) * .5 || 1, py = (Math.max(...ys) - Math.min(...ys)) * room * 1.2 || Math.abs(ys[0]) * .5 || 1, xt = ticks(Math.min(...xs) - px, Math.max(...xs) + px, w < 480 ? 4 : 6), least = foot ? 0 : Math.min(...ys) - py, yt = ticks(least, Math.max(...ys) + py, 5);
  const x = scale(Math.min(...xs) - px, Math.max(...xs) + px, left, w), y = scale(least, Math.max(...ys) + py, h - 44, 24);
  const svg = crosses(xt.map(x), yt.map(y)) + xt.map(t => text(x(t), h - 30, num(t), { size: 12, at: 'middle', fill: K.sub })).join('') + yt.map(t => text(left - 8, y(t), num(t), { size: 12, at: 'end', fill: K.sub })).join('') + line(left, h - 44, w, h - 44, K.ink, 2) + line(left, 24, left, h - 44, K.ink, 2) + text(w, h - 10, o.xLabel ?? c.e.x, { weight: 700, at: 'end' }) + (name => { const near = o.refX?.label && x(o.refX.value) - textWidth(o.refX.label, 12, 700) / 2 - 12 < textWidth(name, 13, 700); if (near) c.key(['note', `세로축은 ${name}`]); return near ? '' : text(0, 9, name, { weight: 700 }); })(o.yLabel ?? c.e.y);
  return { x, y, svg };
}

/** 두 기준선으로 나뉜 네 구역의 이름. 왼쪽 위, 오른쪽 위, 왼쪽 아래, 오른쪽 아래 순서로 받아 점이 가장 적은 구석에 적는다. */
export function zones(c, mx, my, dots) {
  const { w, h } = c, areas = [[52, 28, mx - 8, my - 8], [mx + 8, 28, w - 4, my - 8], [52, my + 8, mx - 8, h - 50], [mx + 8, my + 8, w - 4, h - 50]], label = c.o.refY.label ? textWidth(c.o.refY.label, 12, 700) + 20 : 0;
  return c.o.zones.map((name, i) => {
    if (!name) return '';
    const [x0, y0, x1, y1] = areas[i], list = wrap(name, x1 - x0, 13, 800, 2), tw = Math.max(...list.map(s => textWidth(s, 13, 800))), th = list.length * 17, left = i % 2 ? x1 - tw : x0, right = i % 2 ? x0 : x1 - tw;
    const seats = Array.from({ length: Math.max(1, Math.floor((y1 - y0 - th) / 8) + 1) }, (_, k) => i < 2 ? y0 + k * 8 : y1 - th - k * 8).flatMap(b => [[left, b], [right, b]]), hit = ([a, b]) => dots.filter(([p, q]) => p > a - 9 && p < a + tw + 9 && q > b - 9 && q < b + th + 9).length + (a + tw > w - label && b < my && b + th > my - 28 ? 99 : 0);
    const [a, b] = seats.reduce((m, s) => hit(s) < hit(m) ? s : m);
    return text(a, b + th / 2, list, { weight: 800, fill: K.sub });
  }).join('');
}

/** 산점도. 세로 기준선이 있으면 양쪽의 평균을 땅으로 깔아, 선을 넘는 순간 바닥이 얼마나 꺼지는지 보인다. */
export function scatter(c) { return cliff(c) ?? cloud(c); }

/** 기준선 양쪽의 평균 높이로 땅을 깔고, 점을 땅에 세운 핀으로 꽂는다. 두 땅의 높이 차이가 절벽이다. 값에 음수가 있거나 한쪽 표본이 셋이 안 되면 그리지 않는다. */
export function cliff(c) {
  const { w, e, u, o } = c, cut = o.refX;
  if (!cut || o.refY || o.zones || w < 280) return null;
  const rows = c.rows.filter(r => r[e.x] != null && r[e.y] != null), sides = [rows.filter(r => r[e.x] <= cut.value), rows.filter(r => r[e.x] > cut.value)], lit = r => hot(c, r[e.series]) || hot(c, r[e.label]), v = sides.map(s => total(s.map(r => r[e.y])) / s.length), top = Math.max(...rows.map(r => r[e.y]));
  if (sides.some(s => s.length < 3) || rows.some(r => r[e.y] < 0) || Math.abs(v[0] - v[1]) <= top * .12 || (e.label && rows.length <= 12)) return null;
  filled(c, [e.x, e.y], e.label ?? e.series);
  if (w < 480) c.room(340);
  const { h } = c, z = w < 480 ? .72 : 1, unit = o.yUnit ?? u, { x, y, svg } = plane(c, [...rows.map(r => r[e.x]), cut.value], [0, top], 46, .1, true), X = x(cut.value), foot = h - 44, low = v[1] < v[0] ? 1 : 0, names = e.series ? uniq(rows.map(r => r[e.series])) : [''], rest = names.filter(n => !hot(c, n)), all = names.find(n => sides[1].every(r => r[e.series] === n));
  if (e.series) c.key(...names.map(n => [hot(c, n) ? 'red' : rest.indexOf(n) ? 'mark-diamond' : 'mark-circle', n === all ? `${n}(기준선 오른쪽 ${sides[1].length}곳이 모두 ${n})` : n]));
  const land = (a, b, k) => `<rect x="${a.toFixed(1)}" y="${y(v[k]).toFixed(1)}" width="${(b - a).toFixed(1)}" height="${(foot - y(v[k])).toFixed(1)}" fill="${k === low ? K.rose : K.sand}" opacity="${k === low ? .8 : .6}"${tip(`평균 ${o.yLabel ?? e.y}|${num(v[k], unit, 1)}`)}/>`, wall = low ? X : X - 12, edge = [Math.min(y(v[0]), y(v[1])), Math.max(y(v[0]), y(v[1]))];
  // 땅을 먼저 깔고, 점마다 땅까지 핀을 내린다
  let out = land(46, X, 0) + land(X, w, 1) + svg + rows.map(r => line(x(r[e.x]), y(r[e.y]), x(r[e.x]), y(v[r[e.x] > cut.value ? 1 : 0]), lit(r) ? K.red : K.edge, 1)).join('')
    + line(46, y(v[0]), X, y(v[0]), low ? K.ink : K.red, 4) + line(X, y(v[1]), w, y(v[1]), low ? K.red : K.ink, 4) + ruler(X, 24, X, foot, cut.label, w)
    + `<rect x="${wall.toFixed(1)}" y="${edge[0].toFixed(1)}" width="12" height="${(edge[1] - edge[0]).toFixed(1)}" fill="${K.red}"/>`;
  out += rows.map(r => {
    const [a, b] = [x(r[e.x]), y(r[e.y])], n = e.series ? r[e.series] : '', t = tip(`${r[e.label] ?? n}|${e.x} ${num(r[e.x], o.xUnit ?? u)}, ${e.y} ${num(r[e.y], unit)}`);
    return lit(r) ? `<rect x="${(a - 5.5 * z).toFixed(1)}" y="${(b - 5.5 * z).toFixed(1)}" width="${11 * z}" height="${11 * z}" fill="${K.red}" stroke="${K.paper}" stroke-width="${z}"${t}/>` : rest.indexOf(n) > 0 ? `<path d="M${a.toFixed(1)} ${(b - 7 * z).toFixed(1)}l${7 * z} ${7 * z}l${-7 * z} ${7 * z}l${-7 * z} ${-7 * z}z" fill="${K.paper}" stroke="${K.ink}" stroke-width="1.5"${t}/>` : `<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="${5.5 * z}" fill="${K.sand}" stroke="${K.ink}" stroke-width="1.5"${t}/>`;
  }).join('');
  // 평균은 땅속에 적는다. 점이 내려와 있으면 비켜 적는다
  const free = (a, b, k, s) => { const tw = textWidth(s, 15, 800), hits = q => rows.filter(r => { const [p, m] = [x(r[e.x]), y(r[e.y])]; return p > a - 8 && p < a + tw + 8 && Math.abs(m - q) < 17; }).length, spots = Array.from({ length: Math.max(1, Math.floor((foot - y(v[k]) - 30) / 8)) }, (_, i) => y(v[k]) + 20 + i * 8); return text(a, spots.reduce((m, q) => hits(q) < hits(m) ? q : m), s, { size: 15, weight: 800, fill: k === low ? K.red : K.ink, halo: true }); };
  const says = v.map(q => `평균 ${num(q, unit, 1)}`), jump = gap(v[1] - v[0], unit), bw = textWidth(jump, 16, 800) + 16, bx = Math.max(0, Math.min(w - bw, low ? wall + 12 : wall - bw)), by = (edge[0] + edge[1]) / 2;
  out += free(Math.max(52, X - 24 - textWidth(says[0], 15, 800)), X, 0, says[0]) + free(Math.min(X + 24, w - textWidth(says[1], 15, 800)), w, 1, says[1]);
  return out + (edge[1] - edge[0] > 26 ? `<rect x="${bx.toFixed(1)}" y="${(by - 14).toFixed(1)}" width="${bw.toFixed(1)}" height="28" fill="${K.red}"/>` + text(bx + bw / 2, by, jump, { size: 16, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' }) : (c.key(['red', `기준선 오른쪽이 ${jump}`]), ''));
}

/** 점만 흩어 놓은 산점도. 축을 따라 표본마다 눈금을 찍고, 세로 기준선이 있으면 양쪽의 평균을 가로로 그어 견준다. */
export function cloud(c) {
  const rows = filled(c, [c.e.x, c.e.y], c.e.label ?? c.e.series), named = c.e.label ? rows.filter(r => rows.length <= 12 || hot(c, r[c.e.label])) : [], whole = c.h, book = c.w < 480 && named.length > 5 ? roster(named.map((r, i) => ({ n: i + 1, s: r[c.e.label], v: '', on: hot(c, r[c.e.label]) })), c.w) : null;
  if (book) c = { ...c, h: c.h - book.h };
  const { w, h, e, u } = c, { x, y, svg } = plane(c, [...rows.map(r => r[e.x]), c.o.refX?.value].filter(v => v != null), [...rows.map(r => r[e.y]), c.o.refY?.value].filter(v => v != null), 46, c.o.zones ? .18 : .1), names = e.series ? uniq(rows.map(r => r[e.series])) : [''], rest = names.filter(n => !hot(c, n)), lit = r => hot(c, r[e.series]) || hot(c, r[e.label]);
  if (w < 480) c.room((book?.h ?? 0) + 290);
  const beyond = c.o.refX && !c.o.refY ? rows.filter(r => r[e.x] > c.o.refX.value) : [];
  if (e.series) c.key(...names.map(n => [hot(c, n) ? 'red' : rest.indexOf(n) ? 'mark-diamond' : 'mark-circle', hot(c, n) && beyond.length > 2 && beyond.every(r => r[e.series] === n) ? `${n}(기준선 오른쪽 ${beyond.length}곳이 모두 ${n})` : n]));
  const dots = rows.map(r => [x(r[e.x]), y(r[e.y])]), tags = [], cut = c.o.refX, sides = cut && !c.o.refY ? [rows.filter(r => r[e.x] <= cut.value), rows.filter(r => r[e.x] > cut.value)] : [], means = sides.every(s => s.length > 2) ? sides.map((s, i) => ({ v: total(s.map(r => r[e.y])) / s.length, a: i ? x(cut.value) + 5 : 48, b: i ? w : x(cut.value) - 5, i })) : [];
  const walls = [cut && [x(cut.value) - 3, 0, 6, h], c.o.refY && [0, y(c.o.refY.value) - 3, w, 6], c.o.refY?.label && [w - textWidth(c.o.refY.label, 12, 700) - 16, y(c.o.refY.value) - 26, 200, 24], ...means.map(m => [m.a, y(m.v) - 20, m.b - m.a, 24])].filter(Boolean);
  // 점이 12개 이하면 점마다 이름을 적고, 많으면 강조한 점에만 적는다
  if (e.label) rows.forEach((r, i) => {
    if (!named.includes(r)) return;
    const say = book ? String(named.indexOf(r) + 1) : r[e.label], tw = textWidth(say, 13, 700), s = seat(...dots[i], 7, tw, [...dots.map(([p, q]) => [p - 8, q - 8, 16, 16]), ...tags.map(([p, q, t]) => [p, q - 8, t, 16]), ...walls], [48, 24, w, h - 50]);
    tags.push([s.a, s.b, tw, say, s.lead, hot(c, r[e.label])]);
  });
  // 축에 붙은 짧은 눈금 하나가 표본 하나다
  let out = svg + (cut && !c.o.refY && beyond.length ? `<rect x="${x(cut.value).toFixed(1)}" y="24" width="${(w - x(cut.value)).toFixed(1)}" height="${h - 68}" fill="${K.rose}" opacity=".38"/>` : '') + rows.map((r, i) => { const [X, Y] = dots[i], color = lit(r) ? K.red : K.edge, t = lit(r) ? 2 : 1.2; return line(X, h - 45, X, h - 56, color, t) + line(47, Y, 58, Y, color, t); }).join('');
  if (cut) out += ruler(x(cut.value), 24, x(cut.value), h - 44, cut.label, w);
  if (c.o.refY) out += ruler(46, y(c.o.refY.value), w, y(c.o.refY.value), c.o.refY.label, w);
  if (c.o.zones && cut && c.o.refY) out += zones(c, x(cut.value), y(c.o.refY.value), [...dots, ...tags.flatMap(([a, b, tw]) => [0, .25, .5, .75, 1].map(k => [a + tw * k, b]))]);
  const low = means.length && means[0].v !== means[1].v ? (sides[1].some(lit) || !sides[0].some(lit) ? 1 : 0) : -1;
  out += means.map(m => line(m.a, y(m.v), m.b, y(m.v), m.i === low ? K.red : K.ink, 2.5, '7 4')).join('') + rows.map((r, i) => {
    const n = e.series ? r[e.series] : '', [X, Y] = dots[i], t = tip(`${r[e.label] ?? n}|${c.e.x} ${num(r[e.x], c.o.xUnit ?? u)}, ${c.e.y} ${num(r[e.y], c.o.yUnit ?? u)}`), k = rest.indexOf(n);
    return lit(r) ? `<rect x="${(X - 6).toFixed(1)}" y="${(Y - 6).toFixed(1)}" width="12" height="12" fill="${K.red}" stroke="${K.paper}" stroke-width="1.5"${t}/>` : k ? `<path d="M${X.toFixed(1)} ${(Y - 8).toFixed(1)}l8 8-8 8-8-8z" fill="${K.paper}" stroke="${K.ink}" stroke-width="1.5"${t}/>` : `<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="6.5" fill="${K.sand}" stroke="${K.ink}" stroke-width="1.5"${t}/>`;
  }).join('');
  // 기준선 양쪽의 평균이 얼마나 벌어졌는지 자로 잇는다
  let badge = null;
  if (low >= 0) { const [p, q] = means.map(m => y(m.v)), X = x(cut.value), s = gap(means[1].v - means[0].v, c.o.yUnit ?? u, 1); if (Math.abs(p - q) > 26) out += line(X, p, X, q, K.red, 3) + [p, q].map(v => line(X - 8, v, X + 8, v, K.red, 3)).join('') + Array.from({ length: 4 }, (_, k) => line(X - 4, p + (q - p) * (k + 1) / 5, X + 4, p + (q - p) * (k + 1) / 5, K.red, 1.5)).join('') + (([a, b]) => { badge = [a, b, textWidth(s, 14, 800) + 12]; return `<rect x="${a.toFixed(1)}" y="${(b - 12).toFixed(1)}" width="${(textWidth(s, 14, 800) + 12).toFixed(1)}" height="24" fill="${K.red}"/>` + text(a + 6, b, s, { size: 14, weight: 800, fill: 'var(--sc-on-red)' }); })([.5, .35, .65, .2, .8].flatMap(t => [X + 9, X - 21 - textWidth(s, 14, 800)].map(a => [a, p + (q - p) * t])).map(([a, b]) => [a, b, dots.filter(([m, n]) => m > a - 8 && m < a + textWidth(s, 14, 800) + 20 && Math.abs(n - b) < 20).length]).reduce((m, n) => n[2] < m[2] ? n : m)); }
  return out + means.map(m => { const s = `평균 ${num(m.v, c.o.yUnit ?? u, 1)}`, tw = textWidth(s, 13, 800), clear = [m.i ? m.b - tw : m.a + 14, m.i ? m.a + 4 : m.b - tw - 4].flatMap(a => [-13, 13, -30, 30, -46, -62, -78].map(d => [a, y(m.v) + d])).filter(([, b]) => b > 34 && b < h - 64).map(([a, b]) => [a, b, dots.filter(([p, q]) => p > a - 8 && p < a + tw + 8 && Math.abs(q - b) < 17).length + Math.abs(b - y(m.v)) / 999 + (badge && a < badge[0] + badge[2] + 4 && a + tw > badge[0] - 4 && Math.abs(b - badge[1]) < 22 ? 99 : 0)]).reduce((p, q) => q[2] < p[2] ? q : p, [m.i ? m.b - tw : m.a + 14, y(m.v) - 13, 1e3]); return text(clear[0], clear[1], s, { weight: 800, fill: m.i === low ? K.red : K.ink, halo: true }); }).join('')
    + tags.map(([a, b, , s, lead, on]) => lead + text(a, b, s, { weight: on ? 800 : 600, halo: true })).join('') + (book ? book.draw(whole - book.h) : '');
}

/** 버블 자리에 벽돌 더미를 놓는다. 벽돌 하나의 값이 정해져 있어 크기를 눈대중하지 않고 세어 읽는다. */
export function bubble(c) { return lots(c) ?? grid(c); }

/** 땅과 건물. 땅의 폭이 매출, 건물의 높이가 이익률이라 건물의 넓이가 곧 이익이다. 늘어난 땅은 빗금, 잃은 땅은 점선이고, 성장률이 낮은 쪽부터 세운다. */
export function lots(c) {
  const { w, h, e, u, o } = c, rows = c.rows.filter(r => r[e.size] > 0 && r[e.x] != null && r[e.y] != null).sort((a, b) => a[e.x] - b[e.x]), n = rows.length, small = w < 600, xu = o.xUnit ?? '%', yu = o.yUnit ?? '%';
  if (!o.growth || n !== c.rows.length || n < 3 || n > 10 || rows.some(r => r[e.y] <= 0 || r[e.x] <= -60 || r[e.x] > 300)) return null;
  const now = r => r[e.size], was = r => now(r) / (1 + r[e.x] / 100), land = r => Math.max(now(r), was(r)), all = total(rows.map(land)), high = Math.max(...rows.map(r => r[e.y])), money = r => num(now(r) * r[e.y] / 100, '', 0), said = r => `${r[e.label]}|${e.x} ${num(r[e.x], xu)}, ${e.y} ${num(r[e.y], yu)}, ${e.size} ${num(now(r), u)}`, cut = rows.findIndex(r => r[e.x] >= 0);
  if (small) c.room(44 + n * 44);
  const lead = small ? 0 : 52, span = small ? h - 34 : w - 4 - lead, air = small ? 8 : 12, extra = cut > 0 ? small ? 18 : 14 : 0, k = (span - air * (n - 1) - extra) / all, seats = [];
  if (k * Math.min(...rows.map(now)) < (small ? 11 : 24)) return null;
  let run = small ? 26 : 2 + lead; rows.forEach((r, i) => { if (i && i === cut) run += extra; seats.push({ r, a: run, b: run + now(r) * k, c: run + land(r) * k }); run += land(r) * k + air; });
  const say = l => Math.max(...l.map(s => textWidth(s, 13, 800))), gap3 = Math.max(44, say(rows.map(r => num(r[e.x], xu))) + 9), gapP = gap3 + say(rows.map(r => num(now(r)))) + 9, gutter = gapP + Math.max(textWidth('이익', 12, 600), say(rows.map(money))) + say(rows.map(r => num(r[e.y], yu))) + 13;
  const names = Math.max(...rows.map(r => textWidth(r[e.label], 13, 800))), left = small ? Math.min(w * .26, names) + 8 : 0, base = h - 106, reach = small ? scale(0, high, 0, Math.max(1, w - left - gutter)) : scale(0, high, 0, base - 48);
  if (small && w - left - gutter < 50) return null;
  const lift = rows.some(r => hot(c, r[e.label]) && r[e.x] < 0);
  c.key(['sand', `${small ? '세로' : '가로'} 폭이 ${e.size}, ${small ? '길이' : '높이'}가 ${e.y}, 넓이가 이익`], rows.some(r => r[e.x] > 0) && ['hatch', '한 해 동안 늘어난 몫'], rows.some(r => r[e.x] < 0) && [lift ? 'red' : 'none', '줄어든 몫']);
  const area = (a, b, t, kind, name) => small ? box(left, a, t, b - a, kind, name) : box(a, base - t, b - a, t, kind, name), ghost = (a, b, t, on) => `<rect x="${(small ? left : a).toFixed(1)}" y="${(small ? a : base - t).toFixed(1)}" width="${(small ? t : b - a).toFixed(1)}" height="${(small ? b - a : t).toFixed(1)}" fill="${on ? K.red : K.paper}" stroke="${on ? K.red : K.ink}" stroke-width="1.2"${on ? '' : ' stroke-dasharray="2.5 2.5"'}/>`;
  let out = seats.map(({ r, a, b, c: z }) => { const t = reach(r[e.y]), on = hot(c, r[e.label]), old = a + was(r) * k; return area(a, b, t, on ? r[e.x] < 0 ? 'rose' : 'red' : 'sand', said(r)) + (r[e.x] > 0 && b - old > 1.5 ? area(old, b, t, 'hatch', said(r)) : '') + (r[e.x] < 0 ? ghost(b, Math.max(z, b + 4), t, on || lift) : ''); }).join('');
  if (small) out += seats.map(({ r, a, b }) => { const on = hot(c, r[e.label]), m = (a + b) / 2, fill = on ? K.red : K.ink, weight = on ? 800 : 700; return text(0, m, wrap(r[e.label], left - 8, 12.5, 700, b - a > 28 ? 2 : 1), { size: 12.5, weight }) + text(left + reach(r[e.y]) + 6, m, num(r[e.y], yu), { size: 12.5, weight }) + text(w - gapP, m, money(r), { size: 12.5, weight, at: 'end' }) + text(w - gap3, m, num(now(r)), { size: 12.5, weight: 600, at: 'end', fill: K.sub }) + text(w, m, num(r[e.x], xu), { size: 13, weight: 800, at: 'end', fill }); }).join('') + [[left, e.y, 'start'], [w - gapP, '이익', 'end'], [w - gap3, `${e.size}(${u.trim()})`, 'end'], [w, e.x, 'end']].map(([x, s, at], i) => text(x, 9, i === 2 ? e.size : s, { size: 12, weight: 600, at, fill: K.sub })).join('') + line(left, 20, left, h - 6, K.ink, 2.4);
  else {
    const tags = seats.map(({ r, a, b, c: z }) => { const l = wrap(r[e.label], 66, 13, 700, 2); return { r, x: (a + b) / 2, m: (a + b) / 2, l, w: Math.max(...l.map(s => textWidth(s, 13, 800)), textWidth(num(now(r), u), 12, 600), textWidth(num(r[e.x], xu), hot(c, r[e.label]) ? 20 : 15, 800)) }; });
    if (total(tags.map(t => t.w + 10)) > w - lead) return null;
    const deep = Math.max(...tags.map(t => t.l.length)) * 16, line3 = [deep + 20, deep + 39, deep + 55], earn = (r, q) => num(now(r) * r[e.y] / 100, q, 0), coinU = tags.every(t => textWidth(earn(t.r, u), 12, 800) <= t.w + 4) ? u : '';
    out += seats.map(({ r, a, b }) => { const t = reach(r[e.y]), on = hot(c, r[e.label]); return text((a + b) / 2, base - t - 12, num(r[e.y], yu), { size: on ? 18 : 14, weight: 800, at: 'middle' }); }).join('') + line(lead, base, w, base, K.ink, 3) + text(0, base - 12, wrap(e.y, lead - 4, 12, 700, 1), { size: 12, weight: 700, fill: K.sub });
    out += [e.x, e.size, '이익'].map((s, i) => text(0, base + line3[i], wrap(s, lead - 4, 12, 700, 1), { size: 12, weight: 700, fill: K.sub })).join('') + apart(tags, lead, w, 10).map(t => { const on = hot(c, t.r[e.label]); return line(t.m, base + 2, t.x, base + 9, K.edge, 1) + text(t.x, base + line3[0], num(t.r[e.x], xu), { size: on ? 20 : 15, weight: 800, at: 'middle', fill: on ? K.red : K.ink }) + text(t.x, base + line3[1], num(now(t.r), u), { size: 12, weight: 600, at: 'middle', fill: K.sub }) + text(t.x, base + line3[2], earn(t.r, coinU), { size: 12, weight: 800, at: 'middle' }) + text(t.x, base + 18 + (t.l.length - 1) * 8, t.l, { size: 13, weight: on ? 800 : 600, at: 'middle' }); }).join('');
  }
  // 줄어든 쪽과 늘어난 쪽을 가르는 선
  if (cut > 0) { const p = seats[cut].a - (air + extra) / 2; out += small ? ruler(0, p, w, p, '') + (s => `<rect x="0" y="${(p - 10).toFixed(1)}" width="${(textWidth(s, 12, 700) + 12).toFixed(1)}" height="20" fill="${K.gold}" stroke="${K.ink}"/>` + text(6, p, s, { size: 12, weight: 700, fill: 'var(--sc-on-gold)' }))(`${e.x} 0`) : ruler(p, 24, p, base, `${e.x} 0`, w); }
  return out;
}

/** 산점 자리에 모눈 네모를 놓는다. 가로 값이 증감률이 아니거나 항목이 많을 때 쓴다. */
export function grid(c) {
  const tall = c.w < 480, rows = filled(c, [c.e.x, c.e.y, c.e.size], c.e.label).sort((a, b) => b[c.e.size] - a[c.e.size]), book = tall ? roster(rows.map((q, i) => ({ n: i + 1, s: q[c.e.label], v: [num(q[c.e.size]), num(q[c.e.x], c.o.xUnit ?? ''), num(q[c.e.y], c.o.yUnit ?? '')].join(' / '), on: hot(c, q[c.e.label]) })), c.w) : null, whole = c.h, tiny = [];
  // 좁은 화면에서는 더미에 번호만 달고 이름과 크기는 아래 목록에 적는다
  if (book) { c.room(book.h + 250); c = { ...c, h: c.h - Math.min(book.h, c.h * .5) }; }
  const { w, h, e, u, o } = c, top = rows[0][e.size];
  if (rows.at(-1)[e.size] < 0 || !top) throw new Error('크기가 될 값에 음수가 있거나 모두 0입니다. 음수는 넓이로 그릴 수 없으니 막대 차트나 산점도를 쓰세요.');
  const { x, y, svg } = plane(c, rows.map(r => r[e.x]), rows.map(r => r[e.y]), 46, w < 480 ? .2 : .13), R = Math.min(w, h) * (w < 480 ? .085 : .13), t = ticks(0, top, w < 480 ? 16 : 26), unit = t[1] - t[0], small = Math.min(1, ...rows.filter(q => q[e.x]).map(q => Math.abs(x(q[e.x]) - x(0)) / (R * .89 * Math.sqrt(q[e.size] / top) + 2))), base = Math.sqrt(Math.PI * R * R / (top / unit)) * Math.max(.6, small),
    // 더미는 넓이가 크기인 정사각형이다. 모눈 한 칸이 단위 하나다
    pile = (X, Y, v, one, side, kind, title) => { const s = Math.max(3, side * Math.sqrt(v / one)), a = X - s / 2, b = Y - s / 2, steps = Array.from({ length: Math.ceil(s / side - .02) - 1 }, (_, i) => side * (i + 1)); return { area: [a, b, s, s], svg: box(a, b, s, s, kind, title) + steps.map(d => line(a, b + s - d, a + s, b + s - d, kind === 'red' ? K.paper : K.edge, .8) + line(a + d, b, a + d, b + s, kind === 'red' ? K.paper : K.edge, .8)).join('') }; },
    fit = k => rows.map(q => pile(x(q[e.x]), y(q[e.y]), q[e.size], unit, base * k, 'sand', '').area), clash = l => l.some((a, i) => l.some((b, j) => j > i && a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3])), cell = base * ([1, .9, .8, .7, .6].find(k => !clash(fit(k))) ?? .8), xu = o.xUnit ?? '', yu = o.yUnit ?? '', below = rows.some(q => q[e.x] < 0);
  c.key(['sand', `모눈 한 칸이 ${e.size} ${num(unit, u)}`], tall && ['note', `이름 옆은 ${e.size}(${u.trim()}) / ${e.x} / ${e.y}`]);
  let out = (below ? `<rect x="46" y="24" width="${(Math.min(w, x(0)) - 46).toFixed(1)}" height="${h - 68}" fill="${K.hatch}" opacity=".45"/>` : '') + svg, names = '';
  if (below && x(0) <= w) out += ruler(x(0), 24, x(0), h - 44, `${c.e.x} 0`, w);
  // 겹치는 더미는 빈 자리로 조금 밀고, 제자리를 점으로 이어 둔다
  const set = [], moved = rows.map((q, i) => {
    const [a, b, bw, bh] = pile(x(q[e.x]), y(q[e.y]), q[e.size], unit, cell, 'sand', '').area, ring = [[0, 0], ...[12, 24, 36, 48, 60, 80].flatMap(d => [[1, 0], [-1, 0], [0, -1], [0, 1], [.7, -.7], [-.7, -.7], [.7, .7], [-.7, .7]].map(([p, r]) => [p * d, r * d]))];
    const go = ring.find(([p, r]) => (!p && !r || a + p > 48 && a + p + bw < w && b + r > 26 && b + r + bh < h - 46) && !set.some(z => a + p < z[0] + z[2] + 2 && z[0] < a + p + bw + 2 && b + r < z[1] + z[3] + 2 && z[1] < b + r + bh + 2)) ?? [0, 0];
    set.push([a + go[0], b + go[1], bw, bh]);
    return go;
  });
  if (moved.some(([p, r]) => p || r)) c.key(['note', '겹친 네모는 옆으로 밀고 제자리를 검은 점으로 이음']);
  // 더미 한가운데의 흰 점이 그 제품의 가로세로 자리다
  const pins = rows.map((q, i) => { const [p, r] = moved[i], X = x(q[e.x]), Y = y(q[e.y]); return p || r ? line(X, Y, X + p, Y + r, K.ink, 1.2) + `<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="3" fill="${K.ink}"/>` : `<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="3.4" fill="${K.paper}" stroke="${K.ink}" stroke-width="1.6"/>`; }).join('');
  const piles = rows.map((q, i) => pile(x(q[e.x]) + moved[i][0], y(q[e.y]) + moved[i][1], q[e.size], unit, cell, hot(c, q[e.label]) ? 'red' : 'sand', `${q[e.label]}|${e.x} ${num(q[e.x], xu)}, ${e.y} ${num(q[e.y], yu)}, ${e.size} ${num(q[e.size], u)}`)), used = piles.map(p => p.area).concat(below ? [[x(0) - 3, 0, 6, h]] : []);
  rows.forEach((q, i) => {
    const [a, b, bw, bh] = piles[i].area, full = q[e.label], on = hot(c, full), list = tall ? [String(i + 1)] : [wrap(full, w * .34, 13, 800, 1)[0], num(q[e.size], u)], tw = Math.max(...list.map(s => textWidth(s, 13, 800))), hh = list.length * 8;
    // 이름은 더미의 네 변 가운데 빈 쪽에 바짝 붙인다
    const best = [[a + bw + 6, b + bh / 2, 0], [a - tw - 6, b + bh / 2, 1], [a + bw / 2 - tw / 2, b + bh + 4 + hh, 2], [a + bw / 2 - tw / 2, b - 4 - hh, 3], [a, b + bh + 4 + hh, 4], [a + bw - tw, b - 4 - hh, 5], [a + bw + 6, b, 6], [a + bw + 6, b + bh, 7], [a - tw - 6, b, 8], [a - tw - 6, b + bh, 9], ...(below && q[e.x] < 0 ? [[Math.min(a, x(0) - tw - 6), b + bh + 4 + hh, 1], [Math.min(a, x(0) - tw - 6), b - 4 - hh, 1.5]] : []), ...[-44, -28, 28, 44].flatMap(d => [[a + bw + 14, b + bh / 2 + d, 14], [a - tw - 14, b + bh / 2 + d, 15]])].map(([p, r, k]) => [p, r, (p < 48 || p + tw > w || r < 40 || r > h - 62 ? 60 : 0) + used.filter((z, j) => j !== i && p - 2 < z[0] + z[2] && p + tw + 2 > z[0] && r - hh < z[1] + z[3] && r + hh > z[1]).length * 20 + (below && q[e.x] < 0 && p + tw / 2 > x(0) ? 18 : 0) + k]).reduce((m, s) => s[2] < m[2] ? s : m);
    if (!tall && !on && best[2] >= 20) {
      // 이름이 들어갈 자리가 없으면 번호를 지시선으로 더미 밖에 뺀다
      const no = String(i + 1), nw = textWidth(no, 12, 800), r = Math.max(bw, bh) / 2, p = seat(a + bw / 2, b + bh / 2, r, nw, used.filter((_, j) => j !== i), [50, 28, w, h - 50]);
      tiny.push(`${no} ${full} ${num(q[e.size], u)}`); used.push([p.a, p.b - 8, nw, 16]);
      names += p.lead + text(p.a, p.b, no, { size: 12, weight: 800, halo: true }); return;
    }
    best[1] = Math.max(hh + 2, Math.min(h - hh - 2, best[1]));
    used.push([best[0], best[1] - hh, tw, hh * 2]);
    if (best[0] > a + bw + 10 || best[0] + tw < a - 10) names += best[0] > a ? line(a + bw, b + bh / 2, best[0] - 2, best[1], K.edge) : line(a, b + bh / 2, best[0] + tw + 2, best[1], K.edge);
    names += text(best[0], best[1] - hh + 8, list[0], { weight: on ? 800 : 700, halo: true }) + (list[1] ? text(best[0], best[1] + 8, list[1], { size: 12, weight: on ? 800 : 500, halo: true }) : '');
  });
  if (tiny.length) c.key(['note', `번호로 적은 곳: ${tiny.slice(0, 8).join(', ')}${tiny.length > 8 ? ` 외 ${tiny.length - 8}곳` : ''}`]);
  return out + rows.map((q, i) => [hot(c, q[e.label]), piles[i].svg]).sort((a, b) => a[0] - b[0]).map(p => p[1]).join('') + pins + names + (book ? book.draw(whole - book.h) : '');
}

export function heatmap(c) { return tremor(c) ?? heatTable(c); }

/** 떨림 표. 줄마다 평소(중앙값)를 바닥으로 깔고, 평소보다 높은 만큼 솟고 낮은 만큼 꺼지게 한다. 바닥의 색 띠는 값 그대로다. */
export function tremor(c) {
  const { w, h, rows, e, u, o } = c, xs = uniq(rows.map(r => r[e.x])), ys = uniq(rows.map(r => r[e.y])), at = (x, y) => rows.find(r => r[e.x] === x && r[e.y] === y)?.[e.value] ?? null, all = rows.map(r => r[e.value]).filter(v => v != null), dp = places(all), small = w < 480;
  if (!o.normal || xs.length < 5 || xs.length > 31 || ys.length < 2 || ys.length > 9 || all.some(v => v < 0)) return null;
  const lanes = ys.map(y => { const list = xs.map(x => at(x, y)), known = list.filter(v => v != null); if (known.length < 4) return null; const mid = quantile(known, .5), dev = list.map(v => v == null ? null : v - mid); return { y, list, mid, dev, up: Math.max(0, ...dev), down: Math.max(0, ...dev.map(d => -d)) }; });
  if (lanes.some(l => !l)) return null;
  const names = [].concat(o.highlight ?? []).map(String), cells = lanes.flatMap(l => l.dev.map((d, i) => ({ l, i, d: d ?? -1, on: names.length > 1 && names.every(n => [l.y, xs[i]].map(String).includes(n)) }))), star = cells.find(p => p.on) ?? cells.reduce((a, b) => b.d > a.d ? b : a), most = Math.max(...lanes.map(l => Math.max(l.up, l.down)));
  if (!(star.d > 0)) return null;
  const said = lanes.map(l => `평소 ${num(l.mid, u, dp, true)}`), left = Math.min(w * .34, Math.max(...ys.map(n => textWidth(n, 14, 800)), ...said.map(s => textWidth(s, 12, 500))) + 12), cw = (w - left) / xs.length, strip = 12, head = 22;
  if (ys.some(n => textWidth(n, 14, 800) > left - 8)) return null;
  c.room(head + (small ? 90 : 60) + ys.length * (small ? 50 : 42));
  const rise = l => l.up > most * .2 && l !== star.l ? 20 : 2, tall = (l, k) => Math.max(36, l.up * k + rise(l) + strip + l.down * k + 6);
  let k = (h - head) / most;
  while (k * most > 34 && total(lanes.map(l => tall(l, k))) > h - head) k *= .97;
  if (k * most <= 34) return null;
  const spare = (h - head - total(lanes.map(l => tall(l, k)))) / ys.length, cols = xs.map((_, i) => left + cw * i);
  c.key(['ink', '평소(줄마다 중앙값)보다 높은 몫'], ['hatch', '평소보다 낮은 몫'], ['note', `숫자는 평소와의 차이. 바닥 띠는 진할수록 높은 ${e.value}`]);
  let y = head, out = axisNames(xs.map(x => shortDate(x)), cols.map(x => x + cw / 2), 9), flagged = '';
  lanes.forEach((l, j) => {
    const H = tall(l, k) + spare, base = y + H - 6 - strip - l.down * k, mine = l === star.l;
    out += text(left - 10, base - 3, l.y, { size: 14, weight: mine ? 800 : 700, at: 'end', fill: mine ? K.red : K.ink }) + text(left - 10, base + 13, said[j], { size: 12, at: 'end', fill: K.sub });
    l.list.forEach((v, i) => {
      const X = cols[i], d = l.dev[i], name = `${l.y} ${shortDate(xs[i])}`, on = mine && i === star.i;
      if (v == null) { out += blank(X, base, cw, strip, `${name}|자료 없음`); return; }
      out += `<rect x="${X.toFixed(1)}" y="${base.toFixed(1)}" width="${cw.toFixed(1)}" height="${strip}" fill="${shade(v, 0, Math.max(...all)).fill}" stroke="${K.paper}"${tip(`${name}|${num(v, u)}`)}/>`;
      if (!d) return;
      const far = Math.max(2, Math.abs(d) * k), says = (d > 0 ? '+' : '') + num(+d.toFixed(dp), '', dp, true);
      out += d > 0 ? box(X + cw * .12, base - far, cw * .76, far, on ? 'red' : 'ink', `${name}|${num(v, u)}, 평소보다 ${gap(+d.toFixed(dp + 1), u)}`) : box(X + cw * .12, base + strip, cw * .76, far, 'hatch', `${name}|${num(v, u)}, 평소보다 ${gap(+d.toFixed(dp + 1), u)}`);
      if (!on && Math.abs(d) > most * .2 && (textWidth(says, 13, 800) < cw + 10)) out += d > 0 ? text(X + cw / 2, base - d * k - 9, says, { size: 13, weight: 800, at: 'middle' }) : text(X + cw / 2 + cw * .5 + 2, base + strip + Math.max(8, -d * k - 7), says, { size: 13, weight: 700, halo: true });
    });
    out += line(left, base, w, base, K.ink, 1.2);
    if (mine) { const X = cols[star.i], v = l.list[star.i], rise1 = gap(+star.d.toFixed(dp), u), ratio = l.mid > 0 && v / l.mid >= 1.5 ? `${num(v, u)}, 평소의 ${num(v / l.mid, '배', 1)}` : `${shortDate(xs[star.i])} ${num(v, u)}`, tw = Math.max(textWidth(rise1, 26, 800), textWidth(ratio, 14, 700)), right = X + cw + 8 + tw < w, low = Math.min(base - star.d * k + 36, base - 11); flagged += text(right ? X + cw + 6 : X - 6, low - 23, rise1, { size: 26, weight: 800, fill: K.red, at: right ? 'start' : 'end' }) + text(right ? X + cw + 6 : X - 6, low, ratio, { size: 14, weight: 700, at: right ? 'start' : 'end' }); }
    y += H;
  });
  return out + flagged;
}

/** 히트맵. 값이 클수록 칸이 차오르고 진해진다. 그 줄의 평소 크기에서 크게 벗어난 칸에는 평소 크기를 모서리로 겹쳐 얼마나 튀었는지 보인다. 줄마다 가장 큰 값과 가장 진한 칸에 숫자를 적고, 좁은 화면에서는 가로세로를 바꾼다. */
export function heatTable(c) {
  const even = (n, room) => { const most = Math.max(1, Math.floor(room / 12.2)), g = [...n], k = Math.ceil(g.length / most), each = Math.ceil(g.length / k); return k < 2 ? [n] : k > 3 ? wrap(n, room, 12, 500, 3) : Array.from({ length: k }, (_, i) => g.slice(i * each, (i + 1) * each).join('')); };
  const { w, h, rows, u } = c, e = c.e, all = [uniq(rows.map(r => r[e.x])), uniq(rows.map(r => r[e.y]))], turn = w < 480 && all[0].length > all[1].length, [xs, ys] = turn ? [...all].reverse() : all, [fx, fy] = turn ? [e.y, e.x] : [e.x, e.y], left = Math.min(w * .3, Math.max(...ys.map(n => textWidth(n, 14, 700))) + 12), cw = (w - left) / xs.length, ends = turn || cw < 60 ? xs.map(n => (l => l.some(s => s.length === 1) || l.length > 3 ? even(n.replaceAll(' ', ''), cw) : l)(wrap(n, cw - 2, 12, 500, 3))) : xs.map(n => [n]), snug = ends.every(l => l.every(s => !s.includes('…') && textWidth(s, 12, 500) <= cw)), rowsUp = snug ? Math.max(...ends.map(l => l.length)) : 1, topY = 9 + rowsUp * 15, foot = w < 480 ? 66 : 40, ch = (h - topY - foot) / ys.length, vals = rows.map(r => r[e.value]).filter(v => v != null), max = c.o.max ?? (Math.max(...vals.map(Math.abs)) || 1), base = c.o.min ?? 0, names = [].concat(c.o.highlight ?? []).map(String), asked = names.length ? rows.filter(r => r[e.value] != null && names.every(n => [r[e.x], r[e.y]].map(String).includes(n))) : [], pool = asked.length ? asked : rows.filter(r => r[e.value] != null), best = c.o.focus === 'min' ? Math.min(...pool.map(r => r[e.value])) : Math.max(...pool.map(r => r[e.value])), every = snug || xs.every((n, i) => !i || (textWidth(n, 12, 500) + textWidth(xs[i - 1], 12, 500)) / 2 + 2 <= cw) ? 1 : Math.ceil((Math.max(...xs.map(n => textWidth(n, 12, 500))) + 4) / cw), fw = cw - 3, fh = ch - 3, room = Math.max(...vals.map(v => textWidth(num(v), 12, 700))), every1 = fw > room + 6 && fh > 21;
  if (w < 480) c.room(topY + foot + ys.length * 27);
  if (names.length && !asked.length) c.key(['note', `${names.join(', ')} 칸이 없어 가장 ${c.o.focus === 'min' ? '작은' : '큰'} 칸을 표시함`]);
  // 이름이 다 들어가지 않으면 번호를 달고 범례에서 풀어 준다
  const coded = every > 1 && !xs.every(n => /^['\d].*\d(년|월|일|주|분기|시|Q)?$/.test(n) || /^\d+/.test(n));
  if (coded) c.key(['note', xs.map((n, i) => `${i + 1}\u00a0${String(n).replaceAll(' ', '\u00a0')}`).join(', ')]);
  if (!vals.length) throw new Error('자료 없음: 그릴 값이 하나도 없습니다.');
  c.key(!every1 && fw > room && ['sand', `숫자는 ${turn ? e.y : '줄'}마다 가장 큰 값과 가장 진한 칸`], vals.some(v => v < 0) && ['hatch', '음수'], xs.length * ys.length > vals.length && ['none', '자료 없음']);
  let out = xs.map((n, i) => !coded && i % every ? '' : text(left + cw * (i + .5), 2 + rowsUp * 7.5, coded ? String(i + 1) : snug ? ends[i] : n, { size: 12, at: 'middle', fill: K.sub })).join(''), pin = '';
  const crest = n => Math.max(...rows.filter(r => r[e.y] === n && r[e.value] != null).map(r => r[e.value])), top = Object.fromEntries(all[1].map(n => [n, crest(n)]));
  const ties = pool.filter(r => r[e.value] === best).length;
  const norm = r => { const list = rows.filter(q => q !== r && q[e.y] === r[e.y] && q[e.value] != null).map(q => q[e.value]); return list.length > 2 ? quantile(list, .5) : null; };
  // 평소는 어디서나 그 칸을 뺀 같은 줄의 중앙값 하나로 잰다
  let calm = null;
  const chief = pool.find(r => r[e.value] === best);
  let tagged = 0;
  ys.forEach((n, j) => {
    const Y = topY + ch * (j + .5);
    out += text(left - 10, Y, wrap(n, left - 12, turn ? 12 : 14, 600, ch < 30 ? 1 : 2), { size: turn ? 12 : 14, weight: chief[fy] === n ? 800 : 600, at: 'end', fill: chief[fy] === n ? K.red : K.ink });
    xs.forEach((m, i) => {
      const X = left + cw * (i + .5), r = rows.find(q => q[fx] === m && q[fy] === n), v = r?.[e.value] ?? null, k = c.o.min == null ? Math.sqrt(Math.min(1, Math.abs(v ?? 0) / max)) : 1, name = turn ? `${m} ${n}` : `${n} ${m}`;
      if (v == null) { out += blank(X - fw / 2, Y - fh / 2, fw, fh, `${name}|자료 없음`); return; }
      out += `<rect x="${(X - fw / 2).toFixed(1)}" y="${(Y - fh / 2).toFixed(1)}" width="${fw.toFixed(1)}" height="${fh.toFixed(1)}" fill="${K.paper}" stroke="${K.cross}"${tip(`${name}|${num(v, u)}`)}/><rect x="${(X - fw * k / 2).toFixed(1)}" y="${(Y - fh * k / 2).toFixed(1)}" width="${(fw * k).toFixed(1)}" height="${(fh * k).toFixed(1)}" fill="${v < 0 ? K.hatch : shade(v, base, max).fill}"${tip(`${name}|${num(v, u)}`)}/>`;
      const base1 = c.o.min == null && v > 0 ? norm(r) : null, peak = v === best && pool.includes(r);
      if (peak && base1 > 0 && base1 < best * .75) calm ??= [r[e.y], base1];
      if (v === best && pool.includes(r)) { const more = ties > 1 ? ` 외 ${ties - 1}곳` : ''; pin += `<rect x="${(X - fw / 2).toFixed(1)}" y="${(Y - fh / 2).toFixed(1)}" width="${fw.toFixed(1)}" height="${fh.toFixed(1)}" fill="none" stroke="${K.ink}" stroke-width="3"/>` + (tagged++ ? '' : tag(w, h - (w < 480 ? 48 : 20), `${name} ${num(v, u)}${more}`)); }
      if (fw > room && fh > 13 && (every1 || v === top[r[e.y]] || v > max * .8 || v === best)) out += text(X, Y, num(v, '', places(vals), true), { size: 12, weight: 700, at: 'middle', fill: v < 0 ? K.ink : shade(v, base, max).ink, halo: v < 0 });
    });
  });
  if (calm) c.key(['note', `${josa(calm[0], '은', '는')} 평소(중앙값) ${num(calm[1], u, Math.abs(calm[1]) < 10 ? 2 : 1)}, ${asked.length ? '표시한' : '가장 큰'} 칸은 그 ${num(best / calm[1], '배', 1)}`]);
  return out + pin + shadeKey(left, h - 28, base, max, u);
}

/** 네트워크. 선 없이 변을 맞대어 놓을 수 있으면 맞댄 방으로, 아니면 배선반으로 그린다. */
export function network(c) { return rooms(c) ?? switchboard(c); }

/** 맞댄 방. 중심에 바로 연결된 곳은 중심의 벽에 붙이고, 붙은 길이를 값에 맞춘다. 그 밖의 연결도 변을 맞대어 보이고 이음쇠에 값을 적는다. 떨어져 있으면 연결이 없는 것이다. */
export function rooms(c) {
  const { w, h, rows, e, u } = c, names = uniq(rows.flatMap(r => [r[e.source], r[e.target]])), degree = n => rows.filter(r => r[e.source] === n || r[e.target] === n).length, hub = names.find(n => hot(c, n)) ?? [...names].sort((a, b) => degree(b) - degree(a))[0], tie = (a, b) => rows.find(r => (r[e.source] === a && r[e.target] === b) || (r[e.source] === b && r[e.target] === a))?.[e.value] ?? 0, rest = names.filter(n => n !== hub), near = rest.filter(n => tie(hub, n)), far = rest.filter(n => !tie(hub, n)), tall = w < 640, small = w < 480;
  if (!e.value || rows.some(r => !(r[e.value] > 0) || r[e.source] === r[e.target]) || uniq(rows.map(r => [r[e.source], r[e.target]].sort().join('|'))).length < rows.length || near.length < 3 || near.length > 12 || far.length > 8 || far.some(a => far.some(b => a !== b && tie(a, b)))) return null;
  // 서로 이어진 곳을 한 덩이로 묶고, 이어진 것끼리 이웃하도록 줄 세운다
  const seen = new Set(), visit = (n, g) => { if (seen.has(n)) return g; seen.add(n); g.push(n); rest.filter(m => tie(n, m)).forEach(m => visit(m, g)); return g; }, orders = list => list.length < 2 ? [list] : list.flatMap((q, i) => orders(list.filter((_, j) => j !== i)).map(o => [q, ...o])), groups = [];
  for (const n of rest) {
    if (seen.has(n)) continue;
    const g = visit(n, []), inn = g.filter(q => near.includes(q)), out = g.filter(q => far.includes(q));
    if (!inn.length || inn.length > 6) return null;
    const reach = (o, q) => o.map((p, i) => tie(p, q) ? i : -1).filter(i => i >= 0), line = orders(inn).find(o => { if (o.some((a, i) => o.some((b, j) => j > i + 1 && tie(a, b)))) return false; const spans = out.map(q => reach(o, q)).sort((a, b) => a[0] - b[0] || a.at(-1) - b.at(-1)); return spans.every((s, i) => s.length === s.at(-1) - s[0] + 1 && (!i || spans[i - 1].at(-1) <= s[0])); });
    if (!line) return null;
    groups.push({ line, out: out.map(q => ({ q, on: reach(line, q) })).sort((a, b) => a.on[0] - b.on[0] || a.on.at(-1) - b.on.at(-1)), sum: total(inn.map(q => tie(hub, q))) });
  }
  if (groups.length > 10 || groups.length < 2) return null;
  // 두 벽에 붙는 값의 합이 가장 비슷하도록 나눈다
  const all = total(near.map(n => tie(hub, n))); let best = null;
  for (let k = 1; k < 2 ** groups.length - 1; k++) { const s = total(groups.filter((_, i) => k >> i & 1).map(g => g.sum)), d = Math.abs(all - 2 * s); if (!best || d < best.d - 1e-9) best = { k, d }; }
  const sides = [groups.filter((_, i) => best.k >> i & 1), groups.filter((_, i) => !(best.k >> i & 1))].sort((a, b) => total(b.map(g => g.out.length)) - total(a.map(g => g.out.length))), along = tall ? h : w, cross = tall ? w : h, air = tall ? 8 : 14, count = s => total(s.map(g => g.line.length)), breaks = s => total(s.map(g => g.line.slice(1).filter((n, i) => !tie(n, g.line[i])).length)) + s.length - 1, unit = Math.min(...sides.map(s => (along - breaks(s) * air - 2) / total(s.map(g => g.sum)))), layers = sides.map(s => s.some(g => g.out.length)), size = small || (tall && h < 300) ? 12 : tall ? 14 : 16;
  if (tall) c.room(Math.min(640, 36 / Math.min(...near.map(n => tie(hub, n))) * Math.max(...sides.map(s => total(s.map(g => g.sum)))) + 40));
  const band = tall ? Math.max(44, Math.min(84, textWidth(hub, 15, 800) + 16)) : 62, free = cross - band - 4, parts2 = total(layers.map(l => l ? 1.85 : 1)), deep = Math.min(tall ? 150 : 84, free / parts2), y0 = (cross - band - deep * parts2) / 2 + deep * (layers[0] ? 1.85 : 1), P = (a, d, la, ld) => tall ? [d, a, ld, la] : [a, d, la, ld];
  let out = '', ok = true; const pins = [];
  const room = (a, d, la, ld, t, n, v) => { const [x, y, W, H] = P(a, d, la, ld), l = wrap(n, W - 6, size, 800, H > 48 ? 2 : 1), lines = v == null ? l : H < 48 && l.length < 2 ? [`${l[0]} ${num(v)}`] : [...l, num(v)]; if (l.some(q => q.includes('…')) || lines.length * size * 1.25 > H - 2 || textWidth(lines[0], size, 800) > W - 4 || l.some(q => q.length < 2 && n.length > 1)) ok = false; return box(x, y, W, H, t, `${n}|${v == null ? `${hub} 바로 연결 없음` : num(v, u)}`) + text(x + W / 2, y + H / 2, lines, { size, weight: 800, at: 'middle' }); };
  const pin = (a, d, v) => { const [x, y] = tall ? [d, a] : [a, d], tw = textWidth(num(v), 12, 800) + 10; pins.push([x - tw / 2, y - 9, tw, 18, num(v)]); };
  sides.forEach((s, side) => {
    const used = total(s.map(g => g.sum)) * unit + breaks(s) * air, d0 = side ? y0 + band : y0 - deep, outer = side ? d0 + deep : d0 - deep * .85;
    let at = (along - used) / 2;
    s.forEach(g => {
      const spot = g.line.map((n, i) => { if (i && !tie(n, g.line[i - 1])) at += air; const len = tie(hub, n) * unit, p = { a: at, len }; at += len; out += room(p.a, d0, len, deep, 'rose', n, tie(hub, n)); if (i && tie(n, g.line[i - 1])) pin(p.a, (k => side ? d0 + deep - k : d0 + k)(tall ? textWidth(num(tie(n, g.line[i - 1])), 12, 800) / 2 + 9 : deep * .18), tie(n, g.line[i - 1])); return p; });
      // 중심과 떨어진 곳은 자기가 이어진 방의 바깥벽을 나눠 쓴다
      const seat = g.line.map((_, i) => { const own = g.out.filter(o => o.on.includes(i)); return own.map((o, k) => ({ o, a: spot[i].a + spot[i].len * k / own.length, b: spot[i].a + spot[i].len * (k + 1) / own.length })); });
      g.out.forEach(o => { const own = o.on.map(i => seat[i].find(p => p.o === o)), a = own[0].a + 3, b = own.at(-1).b - 3; out += room(a, outer, b - a, deep * .85, 'paper', o.q); own.forEach((p, i) => pin((Math.max(p.a, a) + Math.min(p.b, b)) / 2, side ? d0 + deep : d0, tie(g.line[o.on[i]], o.q))); });
      at += air;
    });
  });
  const hits = (a, b) => a[0] < b[0] + b[2] + 1 && a[0] + a[2] > b[0] - 1 && a[1] < b[1] + b[3] && a[1] + a[3] > b[1];
  if (!ok || pins.some((p, i) => pins.some((q, j) => j > i && hits(p, q)))) return null;
  const [hx, hy, hw, hh] = P(0, y0, along, band);
  c.key(['rose', `${hub}에 바로 연결된 ${near.length}곳${small ? '' : `. 붙은 길이가 ${e.value} 값`}`], far.length && ['paper', `바로 연결되지 않은 ${far.length}곳. 크기는 뜻 없음`], ['bead', '이웃한 곳끼리의 연결']);
  return out + box(hx, hy, hw, hh, 'red', `${hub}|연결 ${degree(hub)}개`) + text(hx + hw / 2, hy + hh / 2, tall ? [...wrap(hub, band - 6, 15, 800, 2), '연결', `${degree(hub)}개`] : `${hub} 연결 ${degree(hub)}개`, { size: tall ? 15 : 22, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' }) + pins.map(([x, y, a, b, s]) => `<path d="${points([[x - 3, y + b / 2], [x + 3, y], [x + a - 3, y], [x + a + 3, y + b / 2], [x + a - 3, y + b], [x + 3, y + b]], true)}" fill="${K.sand}" stroke="${K.ink}" pointer-events="none"/>` + text(x + a / 2, y + b / 2, s, { size: 12, weight: 800, at: 'middle' })).join('');
}

/** 연결 배선반. 중심 시스템을 긴 단자대로 눕히고, 바로 이어진 곳을 케이블로 매단다. 서로 이어진 곳끼리는 바깥에서 잇는다. */
export function switchboard(c) {
  const { w, h, rows, e, u } = c, names = uniq(rows.flatMap(r => [r[e.source], r[e.target]])), degree = n => rows.filter(r => r[e.source] === n || r[e.target] === n).length, hub = names.find(n => hot(c, n)) ?? [...names].sort((a, b) => degree(b) - degree(a))[0], tie = (a, b) => rows.find(r => (r[e.source] === a && r[e.target] === b) || (r[e.source] === b && r[e.target] === a)), kin = n => names.filter(m => m !== n && m !== hub && tie(n, m)), near = names.filter(n => n !== hub && tie(hub, n)), far = names.filter(n => n !== hub && !near.includes(n)), max = Math.max(...rows.map(r => r[e.value] ?? 0));
  // 서로 이어진 곳끼리 같은 쪽 옆자리에 모은다
  const groups = [], seen = new Set(), visit = (n, g) => { if (seen.has(n)) return g; seen.add(n); g.push(n); kin(n).forEach(m => visit(m, g)); return g; };
  names.filter(n => n !== hub).forEach(n => { if (!seen.has(n)) groups.push(visit(n, [])); });
  const sides = [[], []], load = s => total(s.map(g => g.length));
  groups.sort((a, b) => b.length - a.length).forEach(g => (load(sides[0]) <= load(sides[1]) ? sides[0] : sides[1]).push(g));
  const tall = w < 480, along = tall ? h : w, cross = tall ? w : h, mid = cross / 2, band = tall ? Math.max(w < 330 ? 46 : 54, Math.min(w < 330 ? 66 : 88, textWidth(hub, 13, 800) + 10)) : 46, size = tall ? 12 : 14, bh = tall ? names.some(n => n !== hub && textWidth(n, 12, 700) > 70) ? 34 : 26 : 30, out = tall ? Math.min(76, w * .22) : bh, at = {}, P = (a, d) => tall ? [mid + d, a] : [a, mid + d], edge = tall ? 5 : 8;
  sides.forEach((s, k) => {
    // 가까운 곳은 단자대에 매달고, 한 다리 건너 이어진 곳은 그 사이 칸에 놓는다
    const list = s.flatMap(g => { const inn = g.filter(n => near.includes(n)), rest = g.filter(n => !near.includes(n)), line = inn.length ? [inn[0]] : []; while (line.length < inn.length) { const last = line.at(-1), left = inn.filter(n => !line.includes(n)); line.push(left.find(n => tie(last, n)) ?? left.find(n => kin(n).some(m => kin(last).includes(m))) ?? left[0]); } rest.forEach(n => { const i = line.findLastIndex(m => tie(n, m)); line.splice(i < 0 ? line.length : i, 0, n); }); return line; });
    const cellW = along / Math.max(1, list.length);
    list.forEach((n, i) => { at[n] = { a: cellW * (i + .5), k: k ? 1 : -1, i, room: cellW }; });
  });
  // 바깥으로 도는 선이 몇 겹인지 먼저 세어, 칸 밖으로 나가지 않게 자리를 비운다
  const lanes = { '-1': [], 1: [] }, laneOf = new Map(), links = rows.filter(r => r[e.source] !== hub && r[e.target] !== hub && r[e.source] !== r[e.target]).map(r => ({ r, a: at[r[e.source]], b: at[r[e.target]] })).sort((p, q) => Math.abs(p.a.a - p.b.a) - Math.abs(q.a.a - q.b.a));
  links.forEach(p => { const { a, b } = p; if (a.k !== b.k || Math.abs(a.i - b.i) === 1) return; const lo = Math.min(a.a, b.a), hi = Math.max(a.a, b.a), own = lanes[a.k]; let k = 0; while (own.some(q => q.k === k && q.lo < hi && q.hi > lo)) k++; own.push({ k, lo, hi }); laneOf.set(p, k); });
  const deep = Math.max(-1, ...laneOf.values()) + 1, first = tall ? 7 : 16, wish = deep ? first + (deep - 1) * (tall ? 9 : 13) + edge : tall ? 6 : 10, reach = Math.min(cross / 2 - out / 2 - Math.max(wish, tall ? 20 : 0), tall ? 999 : 104 + band / 2), keep = Math.max(reach, band / 2 + out / 2 + (tall ? 18 : 30)), pitch = deep > 1 ? Math.max(1.5, Math.min(tall ? 9 : 13, (cross / 2 - keep - out / 2 - first - edge) / (deep - 1))) : 0;
  names.filter(n => n !== hub).forEach(n => { at[n].d = at[n].k * keep; });
  c.key(['red', `${hub}에 바로 이어진 연결${e.value ? `(${u.trim()})` : ''}`], ['line-edge', '그 밖의 연결'], e.value && rows.some(r => r[e.value] == null) && ['none', '점선은 값이 자료 없음']);
  const thick = v => v == null || !max ? 2 : Math.max(1.5, v / max * 12), plates = [];
  let svg = near.map(n => {
    const p = at[n], r = tie(hub, n), v = r[e.value], t = thick(v), [x1, y1] = P(p.a, p.k * band / 2), [x2, y2] = P(p.a, p.d), gone = e.value && v == null;
    if (v != null && e.value) plates.push([...P(p.a, p.k * (band / 2 + keep - (tall ? out : bh) / 2) / 2), num(v), t]);
    return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${K.red}" stroke-width="${t.toFixed(1)}"${gone ? ' stroke-dasharray="4 4"' : ''}${tip(`${josa(hub, '과', '와')} ${n}|${e.value ? num(v, u) : '연결'}`)}/>`;
  }).join('');
  links.forEach(p => {
    const { r, a, b } = p;
    const v = r[e.value], t = thick(v), s = Math.abs(a.a - b.a) < 1 ? 0 : Math.sign(b.a - a.a), next = a.k === b.k && Math.abs(a.i - b.i) === 1, note = tip(`${josa(r[e.source], '과', '와')} ${r[e.target]}|${e.value ? num(v, u) : '연결'}`), dash = e.value && v == null ? ' stroke-dasharray="4 4"' : '';
    // 옆자리면 곧게 잇고, 떨어져 있으면 바깥으로 돌아간다
    const lane = a.k * (keep + out / 2 + first + (laneOf.get(p) ?? 0) * pitch), way = a.k !== b.k ? [P(a.a, a.d), P(b.a, b.d)] : next ? [P(a.a, a.d), P(b.a, b.d)] : tall ? [P(a.a + s * 5, a.d), P(a.a + s * 5, lane), P(b.a - s * 5, lane), P(b.a - s * 5, b.d)] : [P(a.a + s * 8, a.d), P(a.a + s * 8, lane), P(b.a - s * 8, lane), P(b.a - s * 8, b.d)];
    svg += `<path d="${points(way)}" fill="none" stroke="${K.edge}" stroke-width="${t.toFixed(1)}" stroke-linejoin="round"${dash}${note}/>`;
  });
  const [hx, hy] = P(0, -band / 2);
  svg += box(hx, hy, tall ? band : w, tall ? h : band, 'red', `${hub}|연결 ${degree(hub)}개`) + near.map(n => { const p = at[n], [x, y] = P(p.a, p.k * band / 2); return `<rect x="${(x - 5).toFixed(1)}" y="${(y - 5).toFixed(1)}" width="10" height="10" fill="${K.paper}" stroke="${K.ink}"/>`; }).join('') + text(...P(along / 2, 0), tall ? wrap(hub, band - 6, 13, 800, 2).concat('연결', `${degree(hub)}개`) : `${hub} 연결 ${degree(hub)}개`, { size: tall ? 13 : 17, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' });
  return svg + plates.map(([x, y, s, t]) => text(x, y, s, { size: 12, weight: 800, at: 'middle', halo: true })).join('') + names.filter(n => n !== hub).map(n => { const p = at[n], [x, y] = P(p.a, p.d), bw = tall ? out : Math.min(p.room - 8, textWidth(n, size, 800) + 22); return box(x - bw / 2, y - bh / 2, bw, bh, near.includes(n) ? 'sand' : 'paper', `${n}|연결 ${degree(n)}개`) + text(x, y, wrap(n, bw - 6, size, 700, tall ? 2 : 1), { size, weight: 700, at: 'middle' }); }).join('');
}

/** 평행 좌표. 축마다 눈금을 새긴 자를 세운다. 위가 유리한 쪽이고 양 끝에 실제 값을 적는다. */
export function parallel(c) { return race(c) ?? parallelAxes(c); }

/** 경주로. 지표마다 레인을 하나씩 깔고 유리한 쪽 끝에 결승선을 세운다. 후보 하나를 강조했고 빈 값이 없을 때만 그린다. */
export function race(c) {
  const { w, h, rows, e, o } = c, dims = o.dimensions, star = rows.find(r => hot(c, r[e.label])), wide = w >= 480;
  if (!star || rows.filter(r => hot(c, r[e.label])).length > 1 || rows.length < 2 || rows.length > 7 || dims.length > 8 || rows.some(r => dims.some(d => !(r[d] > 0)))) return null;
  const label = d => o.dimensionLabels?.[d] ?? d, turn = d => (o.invert ?? []).includes(d), left = wide ? Math.min(150, Math.max(...dims.map(d => textWidth(label(d), 13, 700))) + 14) : 0, right = dims.some(d => rows.some(r => r !== star && r[d] === star[d])) ? 72 : 52, a = wide ? left + 10 : 2, b = w - right - 20, say = (r, d) => `${r[e.label]} ${num(r[d])}`;
  if (!wide) c.room(dims.length * 78 + 4);
  const step = h / dims.length, big = wide ? 8 : 7, small = wide ? 5 : 4;
  const rank = d => rows.filter(r => turn(d) ? r[d] < star[d] : r[d] > star[d]).length + 1, tie = d => rows.some(r => r !== star && r[d] === star[d]);
  // 모든 줄이 1위를 100으로 한 같은 눈금을 쓴다. 낮을수록 유리한 지표는 1위 값을 제 값으로 나눈다
  const rel = (d, q) => { const v = rows.map(r => r[d]); return (turn(d) ? Math.min(...v) / q : q / Math.max(...v)) * 100; }, at = scale(0, 100, a, b), notch = [20, 40, 60, 80];
  // 이름과 값을 한 덩어리로 묶어, 1위부터 차례로 위와 아래에 번갈아 놓는다. 좁아서 밀리면 가는 선으로 제 점에 잇는다
  const places2 = d => { const l = rows.map(r => ({ r, X: at(rel(d, r[d])), w: textWidth(say(r, d), 12, 800) + 1 })).sort((p, q) => q.X - p.X), n = l.findIndex(p => p.r === star), row = [l.filter((_, i) => (i - n) % 2 === 0), l.filter((_, i) => (i - n) % 2 !== 0)]; return row.map(s => total(s.map(p => p.w)) + 9 * (s.length - 1) > b + 18 - (wide ? left : 0) ? null : apart(s.map(p => ({ ...p, x: p.X })), wide ? left : 0, b + 18, 9)); };
  if (dims.some(d => places2(d).some(s => !s))) return null;
  c.key(['note', wide ? '막대의 왼쪽 끝이 0%, 깃발이 1위의 값(100%). 모든 줄이 같은 눈금' : '왼쪽 끝 0%, 깃발이 1위의 값(100%)'], dims.some(d => rank(d) === 1 && !tie(d)) && ['red', `${star[e.label]}이 2위를 앞선 폭`.replace(/^(.*?)이 /, (_, s) => `${josa(s, '이', '가')} `)], dims.some(d => rank(d) > 1) && ['hatch', '1위까지 남은 폭']);
  return dims.map((d, i) => {
    const y = step * (i + .5) + (wide ? 0 : 12), far = step < 58 && wide ? 17 : 20, v = rows.map(r => r[d]), x = q => at(rel(d, q)), X = x(star[d]), k = rank(d), t = tie(d), rest = rows.filter(r => r !== star).map(r => x(r[d])), next = Math.max(...rest.filter(q => q < X - .1), -1), best = Math.max(...v.map(x));
    const seats = places2(d).flatMap((l, q) => l.map(p => ({ ...p, up: q ? 1 : -1 }))), s = `${t ? '공동 ' : ''}${k}위`, tw = Math.max(34, textWidth(s, 13, 800) + 10);
    const track = `<rect x="${a.toFixed(1)}" y="${(y - 6).toFixed(1)}" width="${(b - a).toFixed(1)}" height="12" fill="${K.sand}" stroke="${K.edge}"/>` + notch.map(q => line(at(q), y - 6, at(q), y + 6, K.edge, 1)).join('');
    const flagEnd = Array.from({ length: 15 }, (_, q) => q).filter(q => q % 2 === 0).map(q => `<rect x="${(b + (q % 3) * 5).toFixed(1)}" y="${(y - 10 + Math.floor(q / 3) * 4).toFixed(1)}" width="5" height="4" fill="${K.ink}"/>`).join('') + `<rect x="${b.toFixed(1)}" y="${(y - 10).toFixed(1)}" width="15" height="20" fill="none" stroke="${K.ink}"/>`;
    const lead = k === 1 && !t && next >= 0 ? box(next, y - 6, X - next, 12, 'red', `${label(d)}|2위와의 간격`) : k > 1 ? box(X, y - 6, best - X, 12, 'hatch', `${label(d)}|1위까지 남은 폭`) : '';
    return (i ? line(0, step * i, w, step * i, K.cross) : '')
      + (wide ? text(0, y - 8, wrap(label(d), left - 6, 13, 700, 1), { weight: 700 }) + text(0, y + 9, `${turn(d) ? '낮' : '높'}을수록 유리`, { size: 12, fill: K.sub }) : text(0, y - 38, label(d), { weight: 700 }) + text(textWidth(label(d), 13, 700) + 8, y - 38, `${turn(d) ? '낮' : '높'}을수록 유리`, { size: 12, fill: K.sub }))
      + track + lead + flagEnd
      + seats.map(p => { const on = p.r === star; return (Math.abs(p.x - p.X) > 6 ? line(p.X, y + p.up * 4, p.x + Math.max(-p.w / 2 + 4, Math.min(p.w / 2 - 4, p.X - p.x)), y + p.up * (far - 7), on ? K.red : K.ink, .9) : '') + text(p.x, y + p.up * far, say(p.r, d), { size: 12, weight: on ? 800 : 600, at: 'middle', fill: on ? K.red : K.ink }); }).join('')
      + [...rows].sort((p, q) => (p === star) - (q === star)).map(r => `<circle cx="${x(r[d]).toFixed(1)}" cy="${y.toFixed(1)}" r="${r === star ? big : small}" fill="${r === star ? K.red : K.paper}" stroke="${r === star ? K.paper : K.ink}" stroke-width="${r === star ? 2 : 1.6}"${tip(`${r[e.label]} ${label(d)}|${num(r[d])}`)}/>`).join('')
      + `<rect x="${(w - tw).toFixed(1)}" y="${(y - 11).toFixed(1)}" width="${tw.toFixed(1)}" height="22" fill="${k === 1 ? K.red : K.paper}" stroke="${k === 1 ? K.red : K.edge}"/>` + text(w - tw / 2, y, s, { weight: 800, at: 'middle', fill: k === 1 ? 'var(--sc-on-red)' : K.ink });
  }).join('');
}

export function parallelAxes(c) {
  const { w, h, rows, e, o } = c, dims = o.dimensions, right = Math.min(w * .28, Math.max(...rows.map(r => textWidth(r[e.label], 14, 800)))) + 24, side = w < 480 ? 34 : 52, x = i => side + (w - side - right) * i / (dims.length - 1), top = 92, low = h - (c.o.highlight != null ? 48 : 22), lost = rows.flatMap(r => dims.filter(d => r[d] == null).map(d => `${r[e.label]} ${d}`));
  const at = dims.map(d => { const v = rows.map(r => r[d]).filter(q => q != null); if (!v.length) throw new Error(`자료 없음: ${d} 값이 하나도 없습니다. dimensions에서 빼 주세요.`); const a = Math.min(...v), b = Math.max(...v), turn = (o.invert ?? []).includes(d); return { best: turn ? a : b, worst: turn ? b : a, y: a === b ? () => (top + low) / 2 : scale(turn ? b : a, turn ? a : b, low - 8, top + 8) }; });
  // 축은 위로 향한 화살이다. 낮을수록 좋은 지표는 뒤집어 세우고 그렇다고 적는다.
  const pitch = (w - side - right) / (dims.length - 1 || 1) - 4, fair = dims.map(d => { const s = (o.invert ?? []).includes(d) ? '낮' : '높'; return [`${s}을수록 유리`, `${s}은 쪽`].find(q => textWidth(q, 12, 600) < pitch) ?? (say.words ? '' : s); });
  c.key(['note', '화살 쪽이 유리']);
  if (lost.length) c.key(['none', `선이 끊긴 곳은 자료 없음: ${lost.slice(0, 2).join(', ')}${lost.length > 2 ? ` 외 ${lost.length - 2}건` : ''}`]);
  let out = dims.map((d, i) => `<rect x="${(x(i) - 7).toFixed(1)}" y="${top}" width="14" height="${(low - top).toFixed(1)}" fill="${K.sand}" stroke="${K.edge}"/><path d="${Array.from({ length: 19 }, (_, k) => `M${(x(i) - 7).toFixed(1)} ${(top + (low - top) * (k + 1) / 20).toFixed(1)}h${k % 5 === 4 ? 14 : 5}`).join('')}" stroke="${K.edge}"/>` + text(x(i), 24, (o.dimensionLabels?.[d] ?? d).split(/(?=\()/).flatMap(s => wrap(s, Math.min(120, (w - right) / dims.length - 2), 12, 700)), { size: 12, weight: 700, at: 'middle' }) + `<path d="${points([[x(i) - 11, top], [x(i), top - 13], [x(i) + 11, top]], true)}" fill="${K.ink}"/>` + text(x(i), 53, fair[i], { size: 12, weight: 600, at: 'middle', fill: K.sub }) + text(x(i), top - 23, num(at[i].best), { size: 12, at: 'middle', fill: K.sub }) + text(x(i), low + 12, num(at[i].worst), { size: 12, at: 'middle', fill: K.sub })).join('');
  [...rows].sort((a, b) => hot(c, a[e.label]) - hot(c, b[e.label])).forEach(r => { const on = hot(c, r[e.label]), p = dims.map((d, i) => [x(i), r[d] == null ? null : at[i].y(r[d])]); out += trail(p, on ? K.red : c.o.highlight == null ? K.ink : K.edge, on ? 5 : 1.5) + p.map(([X, Y], i) => Y == null ? '' : `<rect x="${(X - 5).toFixed(1)}" y="${(Y - 5).toFixed(1)}" width="10" height="10" fill="${on ? K.red : K.paper}" stroke="${on ? K.red : K.ink}" stroke-width="1.5"${tip(`${r[e.label]} ${dims[i]}|${num(r[dims[i]])}`)}/>`).join(''); });
  const star = rows.find(r => hot(c, r[e.label])), first = [];
  // 순위를 축 아래에 표로 달아, 선을 좇지 않고 몇 번 1위인지 센다
  if (star) out += dims.map((d, i) => { const v = star[d]; if (v == null) return text(x(i), h - 9, '자료 없음', { size: 12, at: 'middle', fill: K.sub }); const Y = at[i].y(v), ahead = rows.filter(r => r[d] != null && at[i].y(r[d]) < Y - .01).length, tie = rows.filter(r => r !== star && r[d] === v).length, next = rows.filter(r => r !== star && r[d] != null).map(r => at[i].y(r[d])).filter(q => q > Y + .01).sort((a, b) => a - b)[0], s = `${tie ? '공동 ' : ''}${ahead + 1}위`, tw = textWidth(s, 13, 800) + 12; if (!ahead && !tie) first.push(d); return (!ahead && !tie && next ? `<rect x="${(x(i) - 7).toFixed(1)}" y="${Y.toFixed(1)}" width="14" height="${Math.max(1, next - Y - 7).toFixed(1)}" fill="${K.red}"${tip(`${d}|2위와의 간격`)}/>` : '') + `<rect x="${(x(i) - tw / 2).toFixed(1)}" y="${h - 20}" width="${tw.toFixed(1)}" height="20" fill="${ahead ? K.paper : K.red}" stroke="${ahead ? K.edge : K.red}"/>` + text(x(i), h - 9.5, s, { weight: 800, at: 'middle', fill: ahead ? K.ink : 'var(--sc-on-red)' }); }).join('');
  if (star) c.key(['line-red', `${star[e.label]}, 축 아래는 순위`], first.length && ['red', `1위인 축에서 2위와 벌어진 폭`]);
  return out + spread(rows.map(r => ({ s: r[e.label], y: r[dims.at(-1)] == null ? low : at.at(-1).y(r[dims.at(-1)]) })), 19, top, low).map(p => text(w - right + 18, p.y, wrap(p.s, right - 18, 14, 800, 1), { size: 14, weight: hot(c, p.s) ? 800 : 600 })).join('');
}

export function sankey(c) { return drapes(c) ?? layered(c); }

/** 늘어진 천. 폭은 건수이고 길이는 어디까지 갔는지다. 일찍 떠난 몫은 짧게 끊기고, 끝까지 간 몫만 바닥에 닿는다. 모든 흐름이 한 줄기로 모였다가 갈라질 때만 그린다. */
export function drapes(c) {
  const { w, h, e, u, o } = c, rows = c.rows.filter(r => r[e.value] > 0), ends = uniq(rows.flatMap(r => [r[e.source], r[e.target]])), into = n => rows.filter(r => r[e.target] === n), from = n => rows.filter(r => r[e.source] === n), sum = l => total(l.map(r => r[e.value])), small = w < 480, trunk = [];
  if (rows.length !== c.rows.length) return null;
  const mids = ends.filter(n => into(n).length && from(n).length), roots = ends.filter(n => !into(n).length);
  let now = mids.find(n => into(n).every(r => roots.includes(r[e.source])));
  while (now && !trunk.includes(now)) { trunk.push(now); const next = from(now).map(r => r[e.target]).filter(n => mids.includes(n)); if (next.length > 1) return null; now = next[0]; }
  const all = trunk.length ? sum(into(trunk[0])) : 0, stop = n => [].concat(o.stop ?? []).includes(n), star = ends.filter(n => hot(c, n));
  if (!trunk.length || trunk.length > 4 || trunk.length !== mids.length || roots.some(n => from(n).length !== 1 || from(n)[0][e.target] !== trunk[0]) || trunk.some((n, i) => (i && into(n).length !== 1) || Math.abs(sum(into(n)) - sum(from(n))) > all * .001) || star.length !== 1 || !from(trunk.at(-1)).some(r => r[e.target] === star[0]) || rows.some(r => !roots.includes(r[e.source]) && !mids.includes(r[e.target]) && into(r[e.target]).length > 1)) return null;
  const stage = (o.layers ?? []).slice(0, trunk.length + 2), L = stage.length && !small ? Math.max(...stage.map(s => textWidth(s, 13, 700))) + 14 : 0, unit = (w - L - 1) / all, beam = small ? 26 : 28, pct = v => num(v / all * 100, '%', v / all < .01 ? 1 : 0), amount = v => `${num(v, u)}(${pct(v)})`;
  const src = roots.map(n => ({ n, v: sum(from(n)) })), srcTags = src.map(q => [q.n, num(q.v, u)]), srcW = srcTags.map(l => Math.max(...l.map(s => textWidth(s, 12, 700))));
  if (total(srcW.map(q => q + 8)) > w - L) return null;
  // 단마다 천의 길이를 똑같이 끊어, 넓이가 건수와 어긋나지 않게 한다
  const T = trunk.length, top = 38, seg = 16, y0 = top + seg, foot = small ? 58 : 62, D = Math.min(small ? 64 : 96, (h - 3 - y0 - foot) / T - beam), Y = i => y0 + (beam + D) * i;
  c.room(y0 + foot + 4 + T * (beam + 60));
  if (D < 40) return null;
  let out = '', run = L, bad = false, busy = false;
  const tags = src.map((q, i) => { const a = run; run += q.v * unit; out += box(a, top, q.v * unit, seg, 'sand', `${q.n}|${num(q.v, u)}`); return { x: a + q.v * unit / 2, own: a + q.v * unit / 2, w: srcW[i], l: srcTags[i] }; });
  out += apart(tags, L, w, 8).map(p => text(p.x, 8, p.l[0], { size: 12, weight: 600, at: 'middle' }) + text(p.x, 24, p.l[1], { size: 12, weight: 800, at: 'middle' })).join('');
  // 떠난 몫은 아래쪽을 찢어, 다음 단으로 이어지지 않음을 보인다
  const ripped = (a, b, y1, y2, tone, name) => { const n = Math.max(2, Math.round((b - a) / 14)) * 2; return shape([[a, y1], [b, y1], ...Array.from({ length: n + 1 }, (_, k) => [b - (b - a) * k / n, y2 - (k % 2 ? 7 : 0)])], tone, name); };
  trunk.forEach((n, i) => {
    const yb = Y(i), low = yb + beam, end = low + D, last = i === T - 1, W = sum(into(n)) * unit, rank = q => mids.includes(q.n) ? 0 : star[0] === q.n ? 1 : 2, row = from(n).map(r => ({ n: r[e.target], v: r[e.value] })).sort((a, b) => rank(a) - rank(b) || b.v - a.v), aside = [];
    let x = L;
    row.forEach(q => {
      const bw = q.v * unit, a = x, k = rank(q), kind = stop(q.n) ? 'hatch' : 'sand'; x += bw;
      if (!k) { out += `<rect x="${a.toFixed(1)}" y="${low.toFixed(1)}" width="${bw.toFixed(1)}" height="${D.toFixed(1)}" fill="${K.sand}" stroke="${K.edge}"${tip(`${q.n}|${amount(q.v)}`)}/>`; return; }
      if (k === 1) { const s = pct(q.v), big = small ? 30 : 34; out += box(a, low, bw, D, 'red', `${q.n}|${amount(q.v)}`) + text(a, end + 15, `${q.n} ${num(q.v, u)}`, { size: 15, weight: 800 }) + text(a, end + 41, s, { size: big, weight: 800, fill: K.red }); return; }
      out += stop(q.n) ? ripped(a, a + bw, low, end, 'hatch', `${q.n}|${amount(q.v)}`) : box(a, low, bw, D, 'sand', `${q.n}|${amount(q.v)}`);
      const two = [q.n, amount(q.v)], size = [18, 15, 13, 12].find(f => Math.max(...two.map(s => textWidth(s, f, 800))) < bw - 12);
      if (size) out += text(a + bw / 2, low + D / 2 - 3, two, { size, weight: 800, at: 'middle', halo: stop(q.n) }); else aside.push({ ...q, kind });
    });
    // 칸에 안 들어가는 이름은 줄기가 가늘어져 빈 오른쪽에 적는다
    const X = last ? L + W + 12 : L + row[0].v * unit + 12, said = aside.map(q => `${q.n} ${amount(q.v)}`), gapY = 22, mid = last ? low + D / 2 - (aside.length - 1) * gapY / 2 : end + beam / 2;
    if (busy && !last) bad = true;
    if (aside.length && (said.some(s => X + 18 + textWidth(s, 13, 700) > w) || aside.length * gapY > (last ? D : beam))) bad = true;
    busy = !last && aside.length > 0;
    out += aside.map((q, j) => box(X, mid + j * gapY - 6, 12, 12, q.kind) + text(X + 18, mid + j * gapY, said[j], { size: 13, weight: 700 })).join('');
    const t = [`${n} ${amount(sum(into(n)))}`, `${n} ${num(sum(into(n)), u)}`].find(s => textWidth(s, 14, 800) < W - 14), out1 = !t && textWidth(n, 14, 800) < W - 14 && L + W + 8 + textWidth(amount(sum(into(n))), 14, 800) < w;
    if (!t && !out1 || out1 && i && from(trunk[i - 1]).length > 2) bad = true;
    out += box(L, yb, W, beam, 'ink', `${n}|${amount(sum(into(n)))}`) + text(L + 9, yb + beam / 2, t ?? n, { size: 14, weight: 800, fill: K.paper }) + (out1 ? text(L + W + 8, yb + beam / 2, amount(sum(into(n))), { size: 14, weight: 800 }) : '');
  });
  if (bad) return null;
  if (L) out += stage.map((s, d) => text(0, d ? d > T ? Y(T - 1) + beam + D / 2 : Y(d - 1) + beam / 2 : top + seg / 2, s, { size: 13, weight: 700, fill: K.sub })).join('');
  c.key(['red', star[0]], rows.some(r => stop(r[e.target])) && ['hatch', '여기서 떠남'], ['note', `폭이 ${e.value} 수`]);
  return out;
}

/** 퍼널. 단계마다 앞 단계에서 남은 사람을 다시 100%로 펼친다. 뒤 단계가 아무리 작아져도 통과율끼리 같은 길이로 견준다. */
export function funnel(c) {
  const { w, h, rows, e, u } = c, v = rows.map(r => r[e.value]), known = v.filter(q => q != null), slim = w < 480;
  if (known.some(q => q < 0) || !known.some(q => q > 0)) throw new Error(known.length ? '단계의 값은 0보다 커야 합니다. 음수가 있거나 모두 0입니다.' : '자료 없음: 그릴 값이 하나도 없습니다.');
  const fs = slim ? 12 : 14, left = Math.min(w * (slim ? .31 : .26), Math.max(...rows.map(r => textWidth(r[e.label], fs, 700)), ...(slim ? known.map(q => textWidth(num(q, u), fs, 800)) : [])) + 14), side = slim ? 0 : 118, right = slim ? 62 : 84 + side, x = scale(0, 100, left, w - right), most = Math.max(...known), two = slim && rows.some(r => wrap(r[e.label], left - 12, fs, 700).length > 1);
  if (slim) c.room(22 + rows.length * (two ? 52 : 46));
  const step = (h - 22) / rows.length, bh = Math.min(34, step * (slim ? .6 : .56)), grew = v.some((q, i) => i && q != null && v[i - 1] != null && q > v[i - 1]), px = w - side + 8, abs = scale(0, most, slim ? left : px, slim ? w - right : w);
  c.key(['sand', '남은 몫'], ['hatch', '앞 단계에서 빠진 몫'], ['note', '막대마다 앞 단계가 100%'], slim && ['note', '아래 가는 막대는 실제 수'], !slim && ['note', '오른쪽 띠는 실제 수'], grew && ['note', '앞 단계보다 늘어난 곳은 통과율을 내지 않음']);
  const rateOf = i => !i || v[i] == null ? null : v[i - 1] ? v[i] > v[i - 1] ? null : v[i] / v[i - 1] * 100 : null;
  let out = text(slim ? w : w - side - 14, 8, '통과율', { size: 12, weight: 700, at: 'end', fill: K.sub }) + (slim ? '' : text(px, 8, '실제 수', { size: 12, weight: 700, fill: K.sub }));
  const hid = [];
  rows.forEach((r, i) => {
    const y = 22 + step * (i + .5), on = hot(c, r[e.label]), before = i ? v[i - 1] : null, rate = rateOf(i), n = num(v[i], u), pen = on ? 'var(--sc-on-red)' : K.ink, lost = before == null || v[i] == null ? null : before - v[i];
    // 앞 막대의 남은 몫이 이 막대의 전체 길이로 펼쳐진다
    if (i && v[i] != null && before) { const p = rateOf(i - 1) ?? 100, y0 = y - step + bh / 2; out += `<path d="${points([[x(0), y0], [x(p), y0], [x(100), y - bh / 2], [x(0), y - bh / 2]], true)}" fill="${K.sand}" fill-opacity=".34" pointer-events="none"/>` + line(x(p), y0, x(100), y - bh / 2, K.edge, 1); }
    out += text(left - 10, y, slim && v[i] != null ? [...wrap(r[e.label], left - 12, fs, 700), n] : wrap(r[e.label], left - 12, fs, 700), { size: fs, weight: on ? 800 : 600, at: 'end' });
    if (v[i] == null) { out += text(left + 9, y, '자료 없음', { fill: K.sub }); return; }
    const end = x(rate ?? 100), away = lost > 0 ? `-${num(lost, u)}` : '', tw = textWidth(n, 14, 800), aw = textWidth(away, 13, on ? 800 : 600), inside = !slim && end - left > tw + 16;
    out += (rate == null ? '' : box(end, y - bh / 2, x(100) - end, bh, 'hatch', `${rows[i - 1][e.label]}에서 빠짐|${num(lost, u)}`)) + ruled(x, 0, rate ?? 100, y - bh / 2, bh, on ? 'red' : 'sand', `${r[e.label]}|${n}${rate == null ? '' : `, 통과율 ${num(rate, '%')}`}`, [25, 50, 75].filter(m => !inside || x(m) > left + tw + 13));
    out += slim ? '' : inside ? text(left + 9, y, n, { size: 14, weight: 800, fill: pen }) : text(end + 7, y, n, { size: 14, weight: 800, halo: true });
    if (away && x(100) - (inside || slim ? end : end + tw + 10) > aw + 14) out += text(x(100) - 8, y, away, { size: 13, weight: on ? 800 : 600, at: 'end', fill: on ? K.red : K.ink, halo: true });
    else if (away) hid.push(`${r[e.label]} ${away}`);
    const say = !i ? '' : rate != null ? num(rate, '%') : before ? '늘어남' : '통과율 없음', at = slim ? w : w - side - 14, sw = textWidth(say, 14, 800) + 14;
    out += on && rate != null ? box(at - sw, y - 13, sw, 26, 'red') + text(at - sw / 2, y, say, { size: 14, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' }) : text(at, y, say, { size: rate == null ? 12 : 14, weight: 700, at: 'end' });
    // 실제 수는 모든 단계가 같은 자를 쓴다. 빗금이 가장 긴 곳에서 가장 많이 빠졌다.
    const ty = y - 7, th = 14;
    if (slim) out += `<rect x="${left}" y="${(y + bh / 2 + 3).toFixed(1)}" width="${Math.max(1.5, abs(v[i]) - left).toFixed(1)}" height="5" fill="${on ? K.red : K.ink}"${tip(`${r[e.label]}, 실제 수|${n}`)}/>`;
    if (!slim) out += (lost > 0 ? box(abs(v[i]), ty, abs(before) - abs(v[i]), th, 'hatch', `${r[e.label]}에서 빠진 수|${num(lost, u)}`) : '') + box(abs(0), ty, Math.max(1, abs(v[i]) - abs(0)), th, on ? 'red' : 'ink', `${r[e.label]}|${n}`);
  });
  if (hid.length) c.key(['note', `막대에 못 적은 빠진 수: ${hid.join(', ')}`]);
  return out + line(left, 22, left, h - 2, K.ink, 2) + (slim ? '' : line(px, 22, px, h - 2, K.ink, 1.4));
}

export function layered(c) {
  const { w, h, e, u } = c, rows = parts(c, e.value, e.source, '. 흐름에서 뺌').filter(r => r[e.value] > 0), names = uniq(rows.flatMap(r => [r[e.source], r[e.target]])), depth = {};
  const deep = (n, path = []) => { if (path.includes(n)) throw new Error(`흐름이 ${n}(으)로 되돌아옵니다. 되돌아가는 흐름은 빼거나 다른 이름으로 적어 주세요.`); return depth[n] ??= Math.max(0, ...rows.filter(r => r[e.target] === n).map(r => deep(r[e.source], [...path, n]) + 1)); };
  names.forEach(n => deep(n));
  const inn = n => total(rows.filter(r => r[e.target] === n).map(r => r[e.value])), out = n => total(rows.filter(r => r[e.source] === n).map(r => r[e.value])), size = n => Math.max(inn(n), out(n)), cols = Math.max(...Object.values(depth)) + 1, off = names.filter(n => inn(n) && out(n) && Math.abs(inn(n) - out(n)) > size(n) * .001), gone = n => [].concat(c.o.stop ?? []).includes(n);
  // 여러 단을 건너뛰는 흐름은 지나가는 단마다 자리를 비워 둔다
  const hops = [], layers = Array.from({ length: cols }, (_, d) => names.filter(n => depth[n] === d).map(n => ({ id: n, name: n, v: size(n) })));
  rows.forEach((r, i) => { let from = r[e.source]; for (let d = depth[from] + 1; d <= depth[r[e.target]]; d++) { const last = d === depth[r[e.target]], to = last ? r[e.target] : `${i}@${d}`; if (!last) layers[d].push({ id: to, v: r[e.value] }); hops.push({ from, to, d, v: r[e.value], r }); from = to; } });
  // 모든 단이 같은 자를 쓴다. 아래 단은 바로 위 단에서 잘라 낸 자리 밑에 놓인다.
  const most = Math.max(...layers.map(l => total(l.map(n => n.v)))), first = total(layers[0].map(n => n.v)), stage = (c.o.layers ?? []).slice(0, cols), L = stage.length ? Math.max(...stage.map(s => textWidth(s, 12, 700))) + 11 : 1, X = scale(0, most, L, w - 1), unit = X(1) - X(0), top = 48, slim = (h - top - 42 * cols) / cols < 18, fits2 = (h - top - 42 * cols) / cols >= 36, tight = n => { const bw = n.v * unit, s = num(n.v, u); return !!n.name && !(textWidth(`${n.name} ${s}`, 13, 800) < bw - 10) && !(fits2 && textWidth(n.name, 13, 800) < bw - 6 && textWidth(s, 13, 800) < bw - 4); }, gaps = layers.map((l, d) => l.some(tight) ? slim ? 24 : 42 : d < cols - 1 ? 24 : 2), bh = Math.max(slim ? 16 : 20, Math.min(54, (h - top - total(gaps)) / cols)), at = {};
  layers.forEach((l, d) => {
    if (!d) { let p = L; l.forEach(n => { at[n.id] = { a: p, b: p + n.v * unit, k: p, j: p }; p += n.v * unit; }); return; }
    const mid = n => { const q = hops.filter(s => s.to === n.id); return +(total(q.map(s => (at[s.from].a - L) / unit * s.v)) / total(q.map(s => s.v)) / most).toFixed(6); };
    l.map((n, i) => [n, mid(n), i]).sort((p, q) => p[1] - q[1] || p[2] - q[2]).forEach(([n]) => hops.filter(s => s.to === n.id).forEach(s => { s.a = at[s.from].k; at[s.from].k += s.v * unit; }));
    const wish = n => Math.min(...hops.filter(s => s.to === n.id).map(s => s.a)), row = l.map(n => ({ n, a: wish(n) })).sort((p, q) => p.a - q.a);
    let edge = L; row.forEach(p => { p.a = Math.max(p.a, edge); edge = p.a + p.n.v * unit; });
    edge = w - 1; [...row].reverse().forEach(p => { p.a = Math.min(p.a, edge - p.n.v * unit); edge = p.a; });
    row.forEach(p => { at[p.n.id] = { a: p.a, b: p.a + p.n.v * unit, k: p.a, j: p.a }; });
    hops.filter(s => s.d === d).sort((p, q) => p.a - q.a).forEach(s => { s.b = at[s.to].j; at[s.to].j += s.v * unit; });
  });
  const Y = d => top + bh * d + total(gaps.slice(0, d)), lead = r => hot(c, r[e.source]) || hot(c, r[e.target]), key = names.filter(n => hot(c, n)), loose = [];
  c.key(key.length && ['red', key.join(', ')], names.some(gone) && ['hatch', '여기서 멈춤'], off.length && ['none', `들어온 양과 나간 양이 다름: ${off.join(', ')}`]);
  let svg = `<path d="${ticks(0, 100, 20).map(p => `M${X(first * p / 100).toFixed(1)} 34v${p % 25 ? 5 : 10}`).join('')}" stroke="${K.ink}"/>` + line(L, 34, X(first), 34, K.ink, 1.6);
  const spans = key.filter(n => depth[n]).map(n => ({ a: L, b: L + size(n) * unit })), clear = x => !spans.some(p => x > p.a - 30 && x < p.b + 34);
  svg += [0, 25, 50, 75, 100].map(p => clear(X(first * p / 100)) ? text(X(first * p / 100), 23, num(p, '%'), { size: 12, at: p === 0 ? 'start' : p === 100 ? 'end' : 'middle', fill: K.sub }) : '').join('');
  svg += stage.map((s, d) => text(0, Y(d) + bh / 2, s, { size: 12, weight: 700, fill: K.sub })).join('');
  // 단을 건너뛰는 흐름은 그 단에서도 같은 폭으로 이어 그리고, 다른 띠 위에 종이색 테두리를 둘러 얹는다
  const real = s => names.includes(s.from) && names.includes(s.to);
  svg += [...hops].sort((a, b) => real(b) - real(a)).map(s => { const y1 = Y(s.d - 1) + bh, y2 = Y(s.d), on = lead(s.r), W = s.v * unit, skip = !real(s), tail = names.includes(s.to) ? 0 : bh, m = (y1 + y2) / 2, bend = (a, b) => `C${a.toFixed(1)} ${m.toFixed(1)} ${b.toFixed(1)} ${m.toFixed(1)} ${b.toFixed(1)}`, d = `M${s.a.toFixed(1)} ${y1.toFixed(1)}${bend(s.a, s.b)} ${y2.toFixed(1)}v${tail.toFixed(1)}h${W.toFixed(1)}V${y2.toFixed(1)}${bend(s.b + W, s.a + W)} ${y1.toFixed(1)}Z`; return (skip ? `<path d="${d}" fill="${K.paper}" stroke="${K.paper}" stroke-width="5"/>` : '') + `<path d="${d}" fill="${on ? K.rose : K.sand}" fill-opacity="${on ? 1 : skip ? .75 : .42}" stroke="${on ? K.red : K.edge}" stroke-width=".6"${tip(`${s.r[e.source]}에서 ${s.r[e.target]}|${num(s.v, u)}`)}/>`; }).join('');
  layers.forEach((l, d) => l.filter(n => n.name).forEach(n => {
    const { a, b } = at[n.id], y = Y(d), on = hot(c, n.name), t = on ? 'red' : gone(n.name) ? 'hatch' : 'sand', bw = b - a, s = num(n.v, u), one = `${n.name} ${s}`, cuts = Array.from({ length: 21 }, (_, i) => [X(first * i / 20), i]).filter(([x]) => x > a + 2 && x < b - 2);
    svg += box(a, y, bw, bh, t, `${n.name}|${s}`) + `<path pointer-events="none" d="${cuts.map(([x, i]) => `M${x.toFixed(1)} ${y.toFixed(1)}v${i % 5 ? 5 : 9}`).join('')}" stroke="${on ? 'var(--sc-on-red)' : K.ink}"/>`;
    const style = { size: 13, weight: on ? 800 : 700, at: 'middle', fill: on ? 'var(--sc-on-red)' : K.ink, halo: t === 'hatch' }, two = [...wrap(n.name, bw - 6, 13, 800, 1), s];
    if (tight(n)) { const end = gone(n.name) && bw < 14 ? `${s}(멈춤)` : s; loose.push({ d, bw, cy: y + bh / 2 + 4, name: `${n.name} ${end}`, dim: gone(n.name), v: n.v, x: (a + b) / 2, home: (a + b) / 2, w: slim ? textWidth(`${n.name} ${end}`, 12, 800) : Math.max(textWidth(n.name, 12, 800), textWidth(end, 12, 800)), s: slim ? [`${n.name} ${end}`] : [n.name, end], on, y: y + bh }); }
    else if (textWidth(one, 13, 800) < bw - 10 || bh < 36) svg += text((a + b) / 2, y + bh / 2 + 3, one, style);
    else svg += text((a + b) / 2, y + bh / 2 + 5, two, { ...style, size: 12 });
  }));
  // 결론이 처음의 몇 %인지 맨 위의 자에 왼쪽 끝부터 댄다. 점선은 둘째 단부터만 그어 첫 단의 어느 유입에서 왔다고 읽히지 않게 한다
  svg += key.filter(n => depth[n]).map(n => { const { a, b } = at[n], s = num(size(n) / first * 100, '%'), x = Math.max(textWidth(s, 14, 800) / 2 + 5, L + (b - a) / 2); return Array.from({ length: depth[n] - 1 }, (_, k) => k + 1).map(d => [a, b].map(q => line(q, Y(d) + bh, q, Y(d + 1), K.red, 1.6, '3 3') + (bh < 48 ? '' : line(q, Y(d), q, Y(d) + 5, K.red, 1.6) + line(q, Y(d) + bh - 5, q, Y(d) + bh, K.red, 1.6))).join('')).join('') + box(L, 34, b - a, 7, 'red') + `<rect x="${(x - textWidth(s, 14, 800) / 2 - 5).toFixed(1)}" y="8" width="${(textWidth(s, 14, 800) + 10).toFixed(1)}" height="22" fill="${K.red}"/>` + text(x, 19, s, { size: 14, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' }); }).join('');
  // 이름이 제 칸 밑에 온전히 들어가지 않으면 칸에 번호를 적고 범례에서 푼다. 이음선이 다른 글자를 지나가지 않게 한다.
  const moved = [], coded = [];
  layers.forEach((_, d) => { const row = loose.filter(p => p.d === d), seat = apart(row.map(p => ({ ...p })), L - 1, w, 6), away = row.some(p => { const q = seat.find(s => s.name === p.name); return Math.abs(q.x - p.home) > 12; }); row.sort((p, q) => p.home - q.home).forEach(p => { if (p.on || p.bw < 14 || !(away || d < cols - 1 && p.w > p.bw - 2)) return; coded.push(p.name); svg += text(p.home, p.cy, coded.length, { size: 12, weight: 800, at: 'middle', halo: p.dim }); loose.splice(loose.indexOf(p), 1); }); });
  c.room(top + total(gaps) + cols * (coded.length ? 32 : slim ? 16 : 20) + 2);
  if (coded.length) c.key(['note', coded.map((s, i) => `${i + 1} ${s}`).join(', ')]);
  // 한 줄에 다 못 적는 이름은 작은 것부터 범례로 옮긴다
  layers.forEach((_, d) => { const row = loose.filter(p => p.d === d).sort((p, q) => p.on - q.on || p.v - q.v); while (row.length && total(row.map(p => p.w + 8)) > w - L) { const p = row.shift(); moved.push(p.s.join(' ')); loose.splice(loose.indexOf(p), 1); } });
  if (moved.length) c.key(['note', `작은 칸: ${moved.join(', ')}`]);
  layers.forEach((_, d) => { svg += apart(loose.filter(p => p.d === d), L - 1, w, 6).map(p => (Math.abs(p.x - p.home) > 12 ? line(p.home, p.y, p.x, p.y + 6, K.edge) : '') + text(p.x, p.y + (slim ? 12 : 19), p.s, { size: 12, weight: p.on ? 800 : 600, at: 'middle', halo: true })).join(''); });
  if (key.some(n => depth[n] > 1)) c.key(['note', `점선은 ${key[0]}의 폭. 위 칸 가운데 어디서 왔는지는 뜻하지 않음`]);
  return svg;
}

export function chord(c) { return pipes(c) ?? arches(c); }

/** 배관. 보내는 곳에서 관이 가로로 나와, 받는 곳의 위에서 아래로 꺾여 내려간다. 관의 굵기가 금액이고 꺾이는 자리마다 금액을 적어, 모든 거래의 방향과 크기를 읽는다. */
export function pipes(c) {
  const { w, h, e, u } = c, kept = c.rows.filter(r => r[e.value] > 0);
  if (c.rows.some(r => r[e.value] == null || r[e.value] < 0) || kept.some(r => r[e.source] === r[e.target])) return null;
  const sum = (k, n) => total(kept.filter(r => r[e[k]] === n).map(r => r[e.value])), from = uniq(kept.map(r => r[e.source])).sort((a, b) => hot(c, b) - hot(c, a) || sum('source', b) - sum('source', a)), into = uniq(kept.map(r => r[e.target])), small = w < 480, of = (s, t) => total(kept.filter(r => r[e.source] === s && r[e.target] === t).map(r => r[e.value]));
  if (from.length < 2 || into.length < 2 || from.length > 7 || into.length > 6) return null;
  // 가로 관이 세로 관을 건너는 양이 가장 적은 순서로 받는 곳을 세운다
  const orders = l => l.length < 2 ? [l] : l.flatMap((v, i) => orders([...l.slice(0, i), ...l.slice(i + 1)]).map(q => [v, ...q])), cost = l => total(from.map((s, i) => { const last = Math.max(...l.map((t, j) => of(s, t) ? j : -1)); return total(l.slice(0, last).map((t, j) => total(from.slice(0, i).map(q => of(q, t))) * total(l.slice(j + 1).map(q => of(s, q))))); }));
  const cols = orders(into).reduce((a, b) => cost(b) < cost(a) - 1e-9 ? b : a), left = Math.min(w * .3, Math.max(...from.map(n => textWidth(n, 13, 800)), ...from.map(n => textWidth(num(sum('source', n)), 13, 700)), textWidth('보냄', 12, 700)) + 10), vw = Math.max(...kept.map(r => textWidth(num(r[e.value]), 13, 800))) + 8, foot = 54, head = 16;
  if (small) c.room(head + foot + from.length * 58);
  const all = total(kept.map(r => r[e.value])), need = (s, k) => Math.max(sum('source', s) * k + 20, 38), names = cols.map(n => wrap(n, (w - left) / cols.length - 4, 13, 800, 2)), room = w - left - 6 - cols.length * vw;
  let k = Math.min(room, h) / all; while (k > 0 && total(from.map(s => need(s, k))) > h - head - foot) k *= .97;
  if (!(k > 0) || Math.max(...kept.map(r => r[e.value])) * k < 12 || total(from.map(s => need(s, 0))) > h - head - foot || names.some(n => n.some(s => s.includes('…')))) return null;
  const thick = v => Math.max(2.5, v * k), slack = (w - left - 6 - total(cols.map(n => Math.max(sum('target', n) * k, 4) + vw))) / cols.length, spare = (h - head - foot - total(from.map(s => need(s, k)))) / from.length;
  let X = left + 2; const colAt = Object.fromEntries(cols.map(n => { X += vw + slack; const a = X; X += Math.max(sum('target', n) * k, 4); return [n, a]; }));
  let Y = head; const rowAt = Object.fromEntries(from.map(s => { const a = Y; Y += need(s, k) + spare; return [s, a]; })), end = h - foot, put = [], fills = Object.fromEntries(cols.map(n => [n, sum('target', n) * k]));
  from.forEach(s => { let low = rowAt[s] + Math.max(sum('source', s) * k, 4); cols.forEach(t => { const v = of(s, t); if (!v) return; const d = thick(v); low -= v * k; fills[t] -= v * k; put.push({ s, t, v, d, y: low + v * k / 2, x: colAt[t] + fills[t] + v * k / 2, on: hot(c, s) }); }); });
  c.key(from.some(s => hot(c, s)) && ['red', `${from.filter(s => hot(c, s)).join(', ')} 공급, 전체의 ${percent(total(put.filter(p => p.on).map(p => p.v)) / all * 100)}`], ['note', '관의 굵기가 금액. 왼쪽에서 보내고 아래에서 받음']);
  const bent = p => { const r = Math.min(9, p.d) + p.d / 2, low = end - 9; return `M${(left + 2).toFixed(1)} ${p.y.toFixed(1)}H${(p.x - r).toFixed(1)}A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${p.x.toFixed(1)} ${(p.y + r).toFixed(1)}V${low.toFixed(1)}`; };
  const tube = p => `<path d="${bent(p)}" fill="none" stroke="${K.paper}" stroke-width="${(p.d + 3).toFixed(1)}"/><path d="${bent(p)}" fill="none" stroke="${p.on ? K.red : K.edge}" stroke-width="${p.d.toFixed(1)}"${tip(`${p.s}에서 ${p.t}|${num(p.v, u)}`)}/>` + (p.on ? '' : `<path d="${bent(p)}" fill="none" stroke="${K.sand}" stroke-width="${Math.max(.5, p.d - 1.8).toFixed(1)}" pointer-events="none"/>`) + `<path d="${points([[p.x - Math.max(5, p.d / 2 + 1), end - 10], [p.x + Math.max(5, p.d / 2 + 1), end - 10], [p.x, end + 1]], true)}" fill="${p.on ? K.red : K.edge}" stroke="${K.paper}" stroke-width=".8"/>`;
  return [...put].sort((a, b) => a.on - b.on || from.indexOf(b.s) - from.indexOf(a.s) || b.x - a.x).map(tube).join('')
    + put.map(p => { const big = p.d > 20 && p.d > textWidth(num(p.v), 13, 800) + 4; return text(p.x - p.d / 2 - 5, p.y + p.d / 2 + 10, num(p.v), { size: 13, weight: p.on ? 800 : 700, at: 'end', fill: p.on ? K.red : K.ink, halo: true }); }).join('')
    + text(0, 5, '보냄', { size: 12, weight: 700, fill: K.sub }) + from.map(s => { const y = rowAt[s] + Math.max(sum('source', s) * k, 4) / 2, on = hot(c, s), m = Math.max(y, rowAt[s] + 12); return text(0, m, [wrap(s, left - 6, 13, 800, 1)[0], num(sum('source', s))], { size: 13, weight: on ? 800 : 700, fill: on ? K.red : K.ink }); }).join('')
    + text(0, end + 14, '받음', { size: 12, weight: 700, fill: K.sub }) + apart(cols.map((n, i) => ({ n, i, x: colAt[n] + sum('target', n) * k / 2, w: Math.max(...names[i].map(s => textWidth(s, 13, 800)), textWidth(num(sum('target', n)), 13, 600)) })), left - 6, w, 4).map(p => { const l = names[p.i]; return text(p.x, end + 14 + (l.length - 1) * 8, l, { weight: 800, at: 'middle' }) + text(p.x, end + 14 + l.length * 16, num(sum('target', p.n)), { size: 13, weight: 600, at: 'middle' }); }).join('');
}

/** 활. 배관으로 그릴 수 없을 만큼 주체가 많거나 안에서 쓴 양이 있으면 상자를 나란히 세우고 띠로 잇는다. */
export function arches(c) {
  const { w, h, e, u } = c, kept = parts(c, e.value, e.source, ' 거래. 합계에서 뺌').filter(r => r[e.value] > 0), self = kept.filter(r => r[e.source] === r[e.target]).map(r => `${r[e.source]} ${num(r[e.value], u)}`), rows = kept.filter(r => r[e.source] !== r[e.target]), names = uniq(rows.flatMap(r => [r[e.source], r[e.target]])), out = n => total(rows.filter(r => r[e.source] === n).map(r => r[e.value])), sum = n => out(n) + total(rows.filter(r => r[e.target] === n).map(r => r[e.value])), tall = w < 480, picked = names.filter(n => hot(c, n)), rank = Object.fromEntries(names.map((n, i) => [n, i]));
  const idle = uniq(c.rows.flatMap(r => [r[e.source], r[e.target]])).filter(n => !names.includes(n) && c.rows.every(r => (r[e.source] !== n && r[e.target] !== n) || r[e.value] === 0));
  // 참여자를 자 하나에 나란히 세운다. 결론에 해당하는 공급은 자의 한쪽에, 나머지는 반대쪽에 띠로 넘긴다.
  const side = r => picked.length ? hot(c, r[e.source]) : rank[r[e.source]] < rank[r[e.target]], along = tall ? h : w, band = tall ? 84 : names.some(n => textWidth(n, 13, 800) > 78) ? 82 : 68, says = n => [`보냄 ${num(out(n))}`, `받음 ${num(sum(n) - out(n))}`], mid = tall ? w * .5 : h * (picked.length ? .6 : .5), full = Object.fromEntries(names.map(n => [n, wrap(n, tall ? band - 6 : 78, 13, 800, 2)])), packed = tall && total(names.map(n => full[n].length * 16 + 42)) > along * .8, labels = packed ? Object.fromEntries(names.map(n => [n, wrap(n, band - 6, 13, 800, 1)])) : full, dense = !tall && total(names.map(n => Math.max(...labels[n].map(s => textWidth(s, 13, 800)), ...says(n).map(s => textWidth(s, 12, 600))) + 20)) > along, need = n => packed ? Math.min(20, (along - 8 * (names.length - 1)) * .7 / names.length) : tall ? labels[n].length * 16 + 34 : Math.max(...labels[n].map(s => textWidth(s, 13, 800)), ...(dense ? [] : says(n).map(s => textWidth(s, 12, 600)))) + 12;
  let unit = (along - 8 * (names.length - 1)) / total(names.map(sum));
  for (let i = 0; i < 6; i++) { const small = names.filter(n => sum(n) * unit < need(n)); unit = (along - 8 * (names.length - 1) - total(small.map(need))) / (total(names.filter(n => !small.includes(n)).map(sum)) || 1); }
  unit = Math.max(unit, along * .02 / total(names.map(sum)));
  const at = {}; let p = 0;
  names.forEach(n => { const s = sum(n) * unit, cell = Math.max(s, need(n)); at[n] = { a: p, b: p + cell, m: p + cell / 2, s }; p += cell + 8; });
  const every = total(rows.map(r => r[e.value]));
  if (tall) c.room(names.length * 78);
  c.key(picked.length ? ['red', `${picked.join(', ')} 공급, 전체의 ${percent(total(picked.map(out)) / every * 100)}`] : ['sand', '한쪽은 앞에서 뒤로, 다른 쪽은 뒤에서 앞으로'], ['note', '띠의 뾰족한 끝이 받는 쪽'], self.length && ['note', `안에서 쓴 양: ${self.join(', ')}`], idle.length && ['note', `거래 없음: ${idle.join(', ')}`]);
  // 띠가 서로 엇갈리지 않게 왼쪽 상대는 가까운 순서로, 오른쪽 상대는 먼 순서로 자리를 준다
  const ends = new Map(rows.map(r => [r, {}]));
  [true, false].forEach(up => names.forEach(n => {
    const list = rows.filter(r => !!side(r) === up && (r[e.source] === n || r[e.target] === n)).map(r => ({ r, i: rows.indexOf(r), from: r[e.source] === n, o: rank[r[e.source] === n ? r[e.target] : r[e.source]] })), left = list.filter(q => q.o < rank[n]).sort((a, b) => b.o - a.o || b.i - a.i), right = list.filter(q => q.o > rank[n]).sort((a, b) => b.o - a.o || a.i - b.i);
    let k = at[n].m - total(list.map(q => q.r[e.value])) * unit / 2;
    [...left, ...right].forEach(q => { const t = q.r[e.value] * unit; ends.get(q.r)[q.from ? 's' : 't'] = [k, k + t]; k += t; });
  }));
  const bands = rows.filter(r => r[e.source] !== r[e.target]).map(r => { const { s, t } = ends.get(r), [L, Q] = s[0] < t[0] ? [s, t] : [t, s]; return { r, s, t, L, Q, up: !!side(r), rad: (Q[1] - L[0]) / 2 }; }), room = up => up ? mid - band / 2 - 16 : (tall ? w : h) - mid - band / 2 - 16, P = (a, d, up) => { const q = up ? mid - band / 2 - d : mid + band / 2 + d; return tall ? [q, a] : [a, q]; };
  const tags = [], larger = rows.filter(r => !side(r)).sort((a, b) => b[e.value] - a[e.value]).slice(0, 3);
  let svg = [...bands].sort((a, b) => b.rad - a.rad).map(q => {
    const { L, Q, up, r, t } = q, k = room(up) / Math.max(...bands.filter(x => x.up === up).map(x => x.rad)), f = Math.min(k, 1.15), o = [(Q[1] - L[0]) / 2, 0], i = [Math.max(.1, (Q[0] - L[1]) / 2), 0], xy = a => P(a, 0, up).map(v => v.toFixed(3)).join(' '), arc = (rad, turn) => { const [rx, ry] = tall ? [rad * f, rad] : [rad, rad * f]; return `A${(rx * .9999).toFixed(3)} ${(ry * .9999).toFixed(3)} 0 0 ${turn}`; }, sweep = up !== tall ? 1 : 0, note = `${r[e.source]}에서 ${r[e.target]}|${num(r[e.value], u)}`, on = picked.length ? up : false, th = t[1] - t[0], tipH = Math.min(7, 3 + th * .3), M = (t[0] + t[1]) / 2;
    // 강조가 있으면 그 띠와, 나머지 가운데 큰 세 개에 숫자를 적는다
    if (on || (!picked.length && th > 5) || (picked.length && larger.includes(r))) tags.push({ r, a: (L[0] + Q[1]) / 2, d: tall ? Math.min((o[0] + i[0]) / 2 * f, Math.max(o[0] * f - textWidth(num(r[e.value]), 14, 800) / 2 - 5, 0)) + (th * f > 30 ? 0 : 4) : (o[0] + i[0]) / 2 * f, up, s: num(r[e.value]), on, th: (o[0] - i[0]) * f });
    return `<path d="M${xy(L[0])}${arc(o[0], sweep)} ${xy(Q[1])}L${xy(Q[0])}${arc(i[0], 1 - sweep)} ${xy(L[1])}Z" fill="${on ? K.red : K.sand}" fill-opacity="${picked.length && !on ? .6 : .9}" stroke="${on ? K.paper : K.edge}" stroke-width=".9"${tip(note)}/>`
      + [t[0], t[1]].map(x => `<path d="${points([P(x + (x < M ? -.8 : .8), -.5, up), P(M, -.5, up), P(x + (x < M ? -.8 : .8), tipH, up)], true)}" fill="${K.paper}"/>`).join('');
  }).join('');
  svg += names.map(n => {
    const { a, b, m } = at[n], on = hot(c, n), [x, y] = P(a, 0, true), [tx, ty] = tall ? [mid, m] : [m, mid], cell = b - a, list = dense ? says(n).every(s => textWidth(s, 12, 600) < cell - 6) ? says(n) : [] : !packed || cell >= labels[n].length * 16 + 32 ? says(n) : [], k = labels[n].length * 16, z = ty - (k + list.length * 15) / 2, pen = on ? 'var(--sc-on-red)' : K.ink;
    return box(x, y, tall ? band : cell, tall ? cell : band, on ? 'red' : 'paper', `${n}|보냄 ${num(out(n), u)}, 받음 ${num(sum(n) - out(n), u)}`) + text(tx, z + k / 2, labels[n], { size: 13, weight: 800, at: 'middle', fill: pen }) + (list.length ? text(tx, z + k + list.length * 7.5, list, { size: 12, weight: 600, at: 'middle', fill: pen }) : '');
  }).join('');
  // 숫자가 서로 겹치면 띠를 따라 옆으로 비켜 적고, 그래도 겹치면 굵은 띠의 숫자만 남긴다
  const put = [];
  tags.sort((a, b) => b.on - a.on || b.th - a.th).forEach(q => { const tw = textWidth(q.s, 14, 800), ok = [0, -20, 20, -34, 34].map(d => P(q.a + d, Math.max(q.d - (d ? Math.abs(d) * .08 : 0), tall ? tw / 2 + 9 : 9), q.up)).find(([x, y]) => !put.some(p => Math.abs(p.x - x) < (p.w + tw) / 2 + 2 && Math.abs(p.y - y) < 15)); if (ok) put.push({ ...q, x: ok[0], y: ok[1], w: tw }); });
  const mute = bands.filter(q => (!picked.length || q.up) && !put.some(p => p.r === q.r));
  if (mute.length) c.key(['note', tall && mute.length > 2 ? `작은 거래 ${mute.length}건의 값은 띠를 누르면 보임` : `숫자를 못 적은 거래: ${mute.slice(0, 2).map(q => `${q.r[e.source]}에서 ${q.r[e.target]} ${num(q.r[e.value])}`).join(', ')}${mute.length > 2 ? ` 외 ${mute.length - 2}건` : ''}`]);
  return svg + put.map(q => { const { x, y } = q, inside = q.th > (tall ? q.w + 4 : 17); return text(x, y, q.s, { size: q.on ? 14 : 12, weight: q.on ? 800 : 600, at: 'middle', fill: q.on && inside ? 'var(--sc-on-red)' : K.ink, halo: !(q.on && inside) }); }).join('');
}

export function riskMatrix(c) { return sheets(c) ?? riskBoard(c); }

/** 겹친 종이. 가로가 가능성, 세로가 영향인 종이를 한 모서리에 맞춰 겹친다. 종이의 넓이가 곧 점수이고, 대응 뒤의 점수를 받으면 줄어든 종이를 함께 그린다. */
export function sheets(c) {
  const { w, h, rows, e, o } = c, limit = o.limit ?? 15, ok = v => v >= 1 && v <= 5 && Number.isInteger(v), small = w < 480, score = r => r[e.x] * r[e.y];
  if (rows.some(r => !ok(r[e.x]) || !ok(r[e.y])) || rows.length > 12) return null;
  c.room(small ? 5 * 64 + 46 : w < 600 ? 5 * 58 + 46 : 5 * 50 + 46);
  const left = 34, foot = 40, cw = (w - left - 2) / 5, ch = (h - foot - 6) / 5, x = v => left + cw * v, y = v => 6 + ch * (5 - v), size = w < 600 ? 12 : 13, spots = uniq(rows.map(r => `${r[e.x]}-${r[e.y]}`)).map(k => ({ i: +k[0], j: +k[2], l: rows.filter(r => `${r[e.x]}-${r[e.y]}` === k) })).sort((a, b) => b.i * b.j - a.i * a.j), used = (i, j) => spots.some(s => s.i === i && s.j === j);
  const after = rows.filter(r => e.x2 && ok(r[e.x2]) && ok(r[e.y2]) && r[e.x2] * r[e.y2] < score(r)), calm = after.find(r => score(r) >= limit) ?? after[0], hero = calm ? spots.find(s => s.l.includes(calm)) : spots[0], over = s => s.i * s.j >= limit;
  // 이름은 저마다 제 칸 안에 적는다. 하나라도 안 들어가면 번호를 쓰는 표로 바꾼다
  const notes = spots.map(s => ({ s, list: s.l.flatMap(r => wrap(r[e.label], cw - 8, size, 700, 3)) })), last = s => s === hero ? size + 5 : size;
  if (notes.some(({ s, list }) => list.some(q => q.includes('…') || textWidth(q, size, 800) > cw - 6) || (list.length * size + last(s)) * 1.25 > ch - 5)) return null;
  // 화살표가 다른 위험의 칸을 지나가도 표로 바꾼다
  const mid = (i, j) => [x(i - .5), y(j - .5)], way = calm ? Array.from({ length: 41 }, (_, k) => [calm[e.x] - .5 + (calm[e.x2] - calm[e.x]) * k / 40, calm[e.y] - .5 + (calm[e.y2] - calm[e.y]) * k / 40].map(v => Math.floor(v) + 1)) : [];
  if (calm && (used(calm[e.x2], calm[e.y2]) || way.some(([i, j]) => used(i, j) && !(i === hero.i && j === hero.j)))) return null;
  const half = e.x2 ? rows.filter(r => (r[e.x2] == null) !== (r[e.y2] == null)) : [];
  if (half.length) c.key(['none', `자료 없음: ${half.map(r => r[e.label]).join(', ')}`]);
  c.key(limit < 25 && ['line-gold', `이 선부터 대응(${limit}점 이상)`], ['note', '빨간 테두리 안의 칸 수가 점수']);
  const five = [1, 2, 3, 4, 5], inner = (i, j) => i <= hero.i && j <= hero.j;
  let out = five.flatMap(i => five.map(j => { return `<rect x="${(x(i - 1) + 1.5).toFixed(1)}" y="${(y(j) + 1.5).toFixed(1)}" width="${(cw - 3).toFixed(1)}" height="${(ch - 3).toFixed(1)}" fill="${i * j >= limit ? K.rose : K.paper}" fill-opacity=".55" stroke="${inner(i, j) ? K.edge : K.cross}"/>`; })).join('');
  const frame = (i, j, dash) => `<rect x="${x(0).toFixed(1)}" y="${y(j).toFixed(1)}" width="${(cw * i).toFixed(1)}" height="${(ch * j).toFixed(1)}" fill="none" stroke="${over(hero) ? K.red : K.ink}" stroke-width="2.4"${dash ? ' stroke-dasharray="7 4"' : ''}/>`;
  out += frame(hero.i, hero.j, !!calm) + (calm ? frame(calm[e.x2], calm[e.y2]) : '');
  // 대응선은 기준을 넘는 칸의 둘레를 따라 계단으로 긋는다
  const stairs = five.map(i => [i, Math.ceil(limit / i)]).filter(q => q[1] <= 5).flatMap(([i, j], k) => [...(k ? [] : [[x(i - 1), y(5)]]), [x(i - 1), y(j - 1)], [x(i), y(j - 1)]]);
  if (limit < 25) out += trail(stairs, K.gold, 7) + trail(stairs, K.ink, 1.5);
  if (calm) {
    const a = mid(calm[e.x], calm[e.y]), b = mid(calm[e.x2], calm[e.y2]), own = notes.find(t => t.s === hero).list.length * size * 1.25, dir = Math.sign(b[0] - a[0]), wide = v => textWidth(`${v}점`, size + 5, 800) / 2 + 7, p = dir ? [a[0] + dir * wide(score(calm)), a[1] + own / 2 + 3] : [a[0], a[1] + own / 2 + 13], q = dir ? [b[0] - dir * Math.max(wide(calm[e.x2] * calm[e.y2]), textWidth('대응 뒤', size, 700) / 2 + 5), b[1] + 6] : [b[0], b[1] - 20], over = small && dir && b[1] > a[1] ? q.splice(0, 2, b[0] + dir * 0, b[1] - 20) : 0, len = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, ux = (q[0] - p[0]) / len, uy = (q[1] - p[1]) / len;
    if (len > 24) out += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="${K.red}"/>` + line(p[0], p[1], q[0] - ux * 9, q[1] - uy * 9, K.red, 3) + `<path d="${points([q, [q[0] - ux * 13 - uy * 7, q[1] - uy * 13 + ux * 7], [q[0] - ux * 13 + uy * 7, q[1] - uy * 13 - ux * 7]], true)}" fill="${K.red}"/>`;
    out += text(b[0], b[1] - 9, '대응 뒤', { size, weight: 700, at: 'middle' }) + text(b[0], b[1] + 9, `${calm[e.x2] * calm[e.y2]}점`, { size: size + 5, weight: 800, at: 'middle', fill: K.red });
  }
  out += notes.map(({ s, list }) => { const step = size * 1.25, end = last(s) * 1.2, [X, Y] = mid(s.i, s.j), from = Y - (list.length * step + end) / 2; return text(X, from + list.length * step / 2, list, { size, weight: s === hero ? 800 : 700, at: 'middle' }) + text(X, from + list.length * step + end / 2, `${s.i * s.j}점`, { size: last(s), weight: 800, at: 'middle', fill: over(s) ? K.red : K.sub }) + `<rect x="${x(s.i - 1).toFixed(1)}" y="${y(s.j).toFixed(1)}" width="${cw.toFixed(1)}" height="${ch.toFixed(1)}" fill="transparent"${tip(`${s.l.map(r => r[e.label]).join(', ')}|${s.i * s.j}점`)}/>`; }).join('');
  out += five.map(v => text(x(v - .5), h - 28, v, { size: 12, at: 'middle', fill: K.sub }) + text(left - 9, y(v - .5), v, { size: 12, at: 'middle', fill: K.sub })).join('') + line(x(0), y(5), x(0), y(0), K.ink, 2.4) + line(x(0), y(0), x(5), y(0), K.ink, 2.4);
  return out + text(x(2.5), h - 9, e.x, { size: 13, weight: 700, at: 'middle' }) + `<text transform="translate(7 ${y(2.5).toFixed(1)}) rotate(-90)" dy=".35em" style="font-size:13px;font-weight:700;text-anchor:middle;fill:${K.ink}">${esc(e.y)}</text>`;
}

/** 위험 지도. 가능성과 영향을 두 변으로 하는 네모를 펼쳐 넓이로 점수를 읽고, 대응 기준 곡선을 뚫고 나간 넓이만 칠한다. */
export function riskBoard(c) {
  const { w, h, rows, e, o } = c, limit = o.limit ?? 15, score = r => r[e.x] == null || r[e.y] == null ? null : r[e.x] * r[e.y], list = [...rows].sort((a, b) => (score(b) ?? -1) - (score(a) ?? -1)), wrong = rows.find(r => [r[e.x], r[e.y]].some(v => v != null && !(v >= 1 && v <= 5 && Number.isInteger(v))));
  if (wrong) throw new Error(`${wrong[e.label]}의 점수를 확인하세요. 가능성과 영향은 1부터 5까지의 정수로 적습니다.`);
  // 대응 뒤의 점수는 칸에 겹쳐 그릴 수 없으므로 범례에 적는다
  const half = e.x2 ? rows.filter(r => (r[e.x2] == null) !== (r[e.y2] == null)) : [], calm = e.x2 ? rows.filter(r => r[e.x2] * r[e.y2] > 0) : [];
  c.key(half.length && ['none', `자료 없음: ${half.map(r => r[e.label]).join(', ')}`], calm.length && ['note', `대응 뒤 ${calm.map(r => `${r[e.label]} ${r[e.x2] * r[e.y2]}점`).join(', ')}`]);
  const left = 34, side = w < 560 ? 0 : Math.min(300, w * .4), brief = side ? null : roster(list.map((r, i) => ({ n: i + 1, s: r[e.label], v: score(r) == null ? '없음' : num(score(r)), on: score(r) >= limit })), w), under = side ? 0 : (c.room(brief.h + 42 + 5 * 42), brief.h), cw = (w - left - side - (side ? 26 : 0)) / 5, ch = (h - 42 - under) / 5, x = v => left + cw * (v - 1), y = v => ch * (5 - v), five = [1, 2, 3, 4, 5];
  let out = '', marks = '';
  five.forEach(i => five.forEach(j => {
    const s = i * j, over = s >= limit, here = over && list.some(r => r[e.x] === i && r[e.y] === j);
    out += `<rect x="${x(i).toFixed(1)}" y="${y(j).toFixed(1)}" width="${cw.toFixed(1)}" height="${ch.toFixed(1)}" fill="${here ? K.red : over ? K.rose : K.paper}" stroke="${K.cross}"/>`;
    marks += ch < 34 && list.filter(r => r[e.x] === i && r[e.y] === j).length > 1 ? '' : text(x(i) + cw - 5, y(j) + 12, s, { size: 12, at: 'end', weight: over ? 800 : 500, fill: here ? 'var(--sc-on-red)' : over ? K.ink : K.sub });
  }));
  // 대응 기준은 점수가 기준에 닿는 칸을 따라 계단으로 긋는다
  const px = v => left + cw * v, py = v => ch * (5 - v), known = list.filter(r => score(r) != null), above = known.filter(r => score(r) >= limit), first = known[0], steps = five.map(i => five.find(j => i * j >= limit) ?? 6);
  out += marks + line(px(0), 0, px(0), py(0), K.ink, 2.4) + line(px(0), py(0), px(5), py(0), K.ink, 2.4);
  if (steps.some(j => j < 6)) { const from = steps.findIndex(j => j < 6), way = [[px(from), 0], ...five.slice(from).flatMap((_, k) => [[px(from + k), py(steps[from + k] - 1)], [px(from + k + 1), py(steps[from + k] - 1)]])]; out += `<path d="${points(way)}" stroke="${K.gold}" stroke-width="7" fill="none"/><path d="${points(way)}" stroke="${K.ink}" stroke-width="1.5" fill="none"/>`; }
  c.key(['line-gold', `이 선부터 대응(${limit}점)`], first && ['note', `칸의 숫자는 두 점수의 곱. 1번은 ${first[e.x]}×${first[e.y]}=${score(first)}`], !side && ['note', '이름 옆 숫자는 점수']);
  five.forEach(i => { out += text(x(i) + cw / 2, ch * 5 + 11, i, { size: 12, at: 'middle', fill: K.sub }) + text(left - 9, y(i) + ch / 2, i, { size: 12, at: 'middle', fill: K.sub }); });
  out += text(x(3) + cw / 2, ch * 5 + 28, e.x, { size: 12, weight: 700, at: 'middle' }) + `<text transform="translate(7 ${(ch * 2.5).toFixed(1)}) rotate(-90)" dy=".35em" style="font-size:12px;font-weight:700;text-anchor:middle;fill:${K.ink}">${esc(e.y)}</text>`;
  uniq(list.filter(r => score(r) != null).map(r => r[e.x] + '-' + r[e.y])).forEach(key => {
    const same = list.filter(r => r[e.x] + '-' + r[e.y] === key), x0 = x(+key[0]) + 4, y0 = y(+key[2]) + 3, bw = cw - 29, bh = ch - 6;
    let r = Math.max(8, Math.min(13, Math.floor(bh / 2))); while (r > 7 && Math.max(1, Math.floor(bw / (r * 2 + 2))) * Math.max(1, Math.floor(bh / (r * 2 + 2))) < same.length) r--;
    // 한 칸에 다 안 들어가면 점수 아래 칸 전체 너비를 쓴다
    if (Math.max(1, Math.floor(bw / (r * 2 + 2))) * Math.max(1, Math.floor(bh / (r * 2 + 2))) < same.length) { const q = Math.min(8, (cw - 4) / same.length / 2 - .5, ch / 2 - 3); if (q < 7) { const on = score(same[0]) >= limit, X = x(+key[0]) + cw / 2, Y = y(+key[2]) + ch / 2 + 2, nos = same.map(s => list.indexOf(s) + 1), run = nos.every((v, k) => !k || v === nos[k - 1] + 1) && nos.length > 2 ? `${nos[0]}~${nos.at(-1)}번` : `${nos.length}건`, tw = Math.min(cw - 6, textWidth(run, 12, 800) + 10); out += `<rect x="${(X - tw / 2).toFixed(1)}" y="${(Y - 9).toFixed(1)}" width="${tw.toFixed(1)}" height="18" fill="${on ? K.paper : K.ink}" stroke="${on ? K.red : K.paper}" stroke-width="${on ? 2 : 0}"${tip(`${same.length}건|${same.map(s => s[e.label]).join(', ')}`)}/>` + text(X, Y, run, { size: 12, weight: 800, at: 'middle', fill: on ? K.red : K.paper }); return; } out += same.map((s, k) => { const on = score(s) >= limit, X = x(+key[0]) + cw / 2 + (k - (same.length - 1) / 2) * (q * 2 + 1), Y = y(+key[2]) + ch - 4 - q; return `<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="${q.toFixed(1)}" fill="${on ? K.paper : K.ink}" stroke="${on ? K.red : K.paper}" stroke-width="${on ? 2 : 0}"${tip(`${s[e.label]}|${score(s)}점`)}/>` + text(X, Y, list.indexOf(s) + 1, { size: 12, weight: 800, at: 'middle', fill: on ? K.red : K.paper }); }).join(''); return; }
    const per = Math.min(same.length, Math.max(1, Math.floor(bw / (r * 2 + 2)))), lines = Math.ceil(same.length / per);
    same.forEach((q, k) => { const on = score(q) >= limit, X = x0 + bw / 2 + ((k % per) - (per - 1) / 2) * (r * 2 + 2), Y = y0 + bh / 2 + (Math.floor(k / per) - (lines - 1) / 2) * (r * 2 + 2); out += `<circle cx="${X.toFixed(1)}" cy="${Y.toFixed(1)}" r="${r}" fill="${on ? K.paper : K.ink}" stroke="${on ? K.red : K.paper}" stroke-width="${on ? 2 : 0}"${tip(`${q[e.label]}|${score(q)}점`)}/>` + text(X, Y, list.indexOf(q) + 1, { size: r < 10 ? 12 : 14, weight: 800, at: 'middle', fill: on ? K.red : K.paper }); });
  });
  const lx = side ? w - side : 0, top = side ? 0 : ch * 5 + 42, step = side ? Math.min(44, h / list.length) : under / list.length;
  if (!side) return out + brief.draw(top - 4);
  return out + list.map((r, i) => { const Y = top + step * (i + .5), s = score(r), on = s >= limit; return text(lx, Y, i + 1, { size: 14, weight: 800, fill: on ? K.red : K.ink }) + text(lx + 24, Y, side && step >= 32 ? (l => l[0].includes('…') ? wrap(r[e.label], w - lx - 80, 12, 700, 2) : l)(wrap(r[e.label], w - lx - 80, 14, 700, 1)) : wrap(r[e.label], w - lx - 70, step < 19 ? 12 : 13, 700, 1), { size: side && step >= 32 && textWidth(r[e.label], 14, 700) <= w - lx - 80 ? 14 : step < 19 || side && step >= 32 ? 12 : 13, weight: on ? 800 : 600 }) + text(w, Y, num(s, s == null ? '' : '점'), { size: s == null ? 12 : 14, weight: on ? 800 : 500, at: 'end' }) + (step < 19 ? '' : line(lx, Y + step / 2, w, Y + step / 2, K.cross)); }).join('');
}

/** 트리맵. 묶음마다 서랍장 하나를 세우고 항목을 서랍처럼 쌓는다. 결론 서랍에만 넓이가 전체의 1%인 가로줄을 그어 몫을 센다. 이름이 안 들어가는 작은 서랍은 범례에 적는다. */
export function treemap(c) { return shelves(c) ?? drawers(c); }

/** 진열 선반. 묶음마다 선반 하나를 놓고 항목을 상자로 올린다. 모든 선반의 상자 높이가 같아, 폭과 넓이가 모두 값에 비례한다. 빈 선반은 가장 큰 묶음에 모자란 만큼이다. */
export function shelves(c) {
  const { w, h, e, u } = c, rows = c.rows.filter(r => r[e.value] > 0), sum = g => total(rows.filter(r => r[e.group] === g).map(r => r[e.value])), groups = uniq(rows.map(r => r[e.group])).sort((a, b) => sum(b) - sum(a)), small = w < 480;
  if (c.rows.some(r => !(r[e.value] > 0)) || groups.length < 2 || groups.length > 6) return null;
  const all = total(rows.map(r => r[e.value])), left = small ? 0 : Math.min(130, Math.max(...groups.map(g => Math.max(textWidth(g, 14, 800), textWidth(num(sum(g), u), 13, 600)))) + 18), head = small ? 22 : 0, k = (w - left) / sum(groups[0]), full = r => `${r[e.label]} ${num(r[e.value])}`;
  const upright = rows.filter(r => Math.max(...r[e.label].split(' ').map(s => textWidth(s, 13, 800))) + 15 > r[e.value] * k || textWidth(num(r[e.value]), 13, 700) + 12 > r[e.value] * k);
  if (upright.some(r => r[e.value] * k < 8)) return null;
  // 이름이 상자보다 길면 선반 아래에 적고 상자와 이음선으로 잇는다
  const below = g => upright.filter(r => r[e.group] === g).sort((a, b) => b[e.value] - a[e.value]), foot = upright.length ? 22 : 0, tallest = small ? 58 : 44;
  if (groups.some(g => total(below(g).map(r => textWidth(full(r), 12, 700) + 10)) > w - left)) return null;
  c.room(groups.length * (tallest + head + foot + 14));
  const step = h / groups.length, bh = Math.min(step - head - foot - 12, small ? 72 : 96);
  if (bh < (small ? 20 : tallest - 1)) return null;
  const rank = [...rows].sort((a, b) => b[e.value] - a[e.value]), star = hot(c, rank[0][e.label]) && rank[1] && !hot(c, rank[1][e.label]) && rank[0][e.value] > rank[1][e.value];
  const pick = rows.filter(r => hot(c, r[e.label]))[0], under = pick && groups.filter(g => g !== pick[e.group] && sum(g) < pick[e.value])[0];
  c.key(['note', '상자의 폭이 매출. 모든 선반이 같은 자'.replace('매출', () => e.value)], under && ['note', `${josa(pick[e.label], '은', '는')} ${under} 전체보다 ${num(pick[e.value] - sum(under), u)} 큼`]);
  // 가장 큰 상자의 폭을 견줄 선반에 점선으로 대어, 선반 하나가 상자 하나에 모자란 만큼을 비워 보인다
  const lone = under && pick === rows.filter(r => r[e.group] === pick[e.group]).sort((a, b) => b[e.value] - a[e.value])[0], gapV = lone ? pick[e.value] - sum(under) : 0;
  return groups.map((g, i) => {
    const y = step * i + (step - head - foot - bh - 8) / 2, top = y + head, low = top + bh, items = rows.filter(r => r[e.group] === g).sort((a, b) => b[e.value] - a[e.value]), lead = items.some(r => hot(c, r[e.label])), pct = num(sum(g) / all * 100, '%', 0);
    const tags = [];
    let x = left, out = small ? text(0, y + 9, `${g} ${pct}`, { size: 14, weight: 800 }) + text(w, y + 9, num(sum(g), u), { size: 13, at: 'end' }) : text(0, top + bh / 2, [wrap(g, left - 8, 14, 800, 1)[0], pct], { size: 14, weight: lead ? 800 : 700 }) + text(0, top + bh / 2 + 28, num(sum(g), u), { size: 12, fill: K.sub });
    items.forEach(r => {
      const bw = r[e.value] * k, on = hot(c, r[e.label]), X = x + 1.5, W = bw - 3, pen = on ? 'var(--sc-on-red)' : K.ink; x += bw;
      out += box(X, top, W, bh, on ? 'red' : 'sand', `${r[e.label]}|${num(r[e.value], u)} (${num(r[e.value] / all * 100, '%')})`);
      if (W > 64) out += `<path d="M${(X + W / 2 - 7).toFixed(1)} ${top.toFixed(1)}v7h14v-7" fill="${on ? 'none' : K.paper}" stroke="${on ? 'var(--sc-on-red)' : K.edge}" pointer-events="none"/>`;
      if (upright.includes(r)) { tags.push({ r, m: X + W / 2, x: X + W / 2, w: textWidth(full(r), 12, 700) }); return; }
      const span = W, fs = textWidth(r[e.label], 15, 800) < span - 14 ? 15 : 13, l = wrap(r[e.label], span - 10, fs, 800, 2), v = textWidth(num(r[e.value], u), 13, 600) < span - 12 ? num(r[e.value], u) : num(r[e.value]), m = top + bh / 2 + 3;
      out += text(X + 7, m - 9 - (l.length - 1) * (l.length > 1 ? 4 : 0), l, { size: fs, weight: on ? 800 : 700, fill: pen }) + text(X + 7, m + (l.length > 1 ? 17 : 11), v, { size: 13, weight: 600, fill: pen });
    });
    if (lone && g === under && gapV * k > 6) { const a = left + sum(g) * k, z = left + pick[e.value] * k, s = [`+${num(gapV, u)}`, `+${num(gapV)}`].find((q, i) => i || textWidth(q, 14, 800) + 8 < z - a); out += `<rect x="${(a + 1.5).toFixed(1)}" y="${top.toFixed(1)}" width="${(z - a - 3).toFixed(1)}" height="${bh.toFixed(1)}" fill="${K.rose}" fill-opacity=".5" stroke="${K.red}" stroke-width="1.8" stroke-dasharray="5 3"${tip(`${pick[e.label]}보다 모자란 몫|${num(gapV, u)}`)}/>` + (textWidth(s, 14, 800) + 8 < z - a ? text((a + z) / 2, top + bh / 2, s, { size: 14, weight: 800, at: 'middle', fill: K.red }) : '') + (textWidth(`${pick[e.label]}의 폭`, 12, 700) < w - z - 8 ? text(z + 8, top + bh / 2, `${pick[e.label]}의 폭`, { size: 12, weight: 700, fill: K.red }) : ''); }
    return out + line(left, low + 3, w, low + 3, K.ink, 4) + apart(tags, left, w, 10).map(t => line(t.m, low - 6, t.m, low, K.ink, 1.4) + line(t.m, low + 5, t.x, low + 11, K.edge, 1.2) + text(t.x, low + 19, full(t.r), { size: 12, weight: hot(c, t.r[e.label]) ? 800 : 600, at: 'middle' })).join('');
  }).join('');
}

/** 서랍장. 항목이 너무 많거나 작아 선반에 올릴 수 없으면 묶음마다 서랍장 하나를 세우고 항목을 서랍처럼 쌓는다. */
export function drawers(c) {
  const { w, h, e, u } = c, rows = parts(c, e.value, e.label).filter(r => r[e.value] > 0), all = total(rows.map(r => r[e.value])), sum = g => total(rows.filter(r => r[e.group] === g).map(r => r[e.value])), groups = uniq(rows.map(r => r[e.group])).sort((a, b) => sum(b) - sum(a)), tall = w < 480 && h > w * .6, long = tall ? h - 26 * groups.length + 6 : w - 6 * (groups.length - 1), tiny = [];
  let at = 0, out = '';
  let mark = 0;
  if (w < 480) c.room(Math.min(520, 26 * groups.length + Math.max(230, rows.length * 24)));
  const cutoff = [], zero = c.rows.filter(r => r[e.value] === 0).map(r => r[e.label]), rank = [...rows].sort((a, b) => b[e.value] - a[e.value]), beat = rank.length > 1 && hot(c, rank[0][e.label]) && !hot(c, rank[1][e.label]) && rank[0][e.value] > rank[1][e.value] ? rank[1] : null;
  // 가로줄은 결론 서랍에만 긋는다. 결론이 없으면 가장 큰 서랍에 긋는다.
  const lined = rows.filter(r => hot(c, r[e.label])).sort((a, b) => b[e.value] - a[e.value])[0] ?? rank[0];
  groups.forEach(g => {
    const size = sum(g) / all * long, items = rows.filter(r => r[e.group] === g).sort((a, b) => b[e.value] - a[e.value]), lead = items.some(r => hot(c, r[e.label])), head = tall ? 20 : 40, X = tall ? 0 : at, Y = tall ? at : 0, pct = num(sum(g) / all * 100, '%', 0);
    out += tall ? text(X, Y + 9, `${g} ${pct}`, { size: 13, weight: 800 }) : text(X, 9, textWidth(g, 13, 800) > size + 4 ? (cutoff.push(`${g} ${pct}`), '') : g, { size: 13, weight: 800 }) + text(X, 27, textWidth(pct, 14, 800) > size + 2 ? '' : pct, { size: 14, weight: lead ? 800 : 500 });
    let k = 0;
    const percent1 = (tall ? w : h - head) / (sum(g) / all * 100);
    items.forEach(r => {
      const part = r[e.value] / sum(g), on = hot(c, r[e.label]), bw = tall ? part * w : size, bh = tall ? size : part * (h - head), x = tall ? k : X, y = tall ? Y + head : head + k, ink = on && !beat ? 'var(--sc-on-red)' : K.ink, value = num(r[e.value], u); k += tall ? bw : bh;
      out += box(x + 1, y + 1, bw - 2, bh - 2, on ? beat ? 'rose' : 'red' : 'sand', `${r[e.label]}|${value} (${num(r[e.value] / all * 100, '%')})`);
      if (on && beat) { const over = 1 - beat[e.value] / r[e.value]; out += tall ? box(x + 1 + (bw - 2) * (1 - over), y + 1, (bw - 2) * over, bh - 2, 'red') : box(x + 1, y + 1 + (bh - 2) * (1 - over), bw - 2, (bh - 2) * over, 'red'); }
      if (lined === r && percent1 > 3.5) out += `<path pointer-events="none" d="${Array.from({ length: Math.ceil(k / percent1) }, (_, i) => i + 1).filter(i => i * percent1 > k - (tall ? bw : bh) + 2 && i * percent1 < k - 2).map(i => { const p = (tall ? X : Y + head) + i * percent1; return tall ? `M${p.toFixed(1)} ${(y + 2).toFixed(1)}v${(bh - 4).toFixed(1)}` : `M${(x + 2).toFixed(1)} ${p.toFixed(1)}h${(bw - 4).toFixed(1)}`; }).join('')}" stroke="${on && !beat ? 'var(--sc-on-red)' : K.paper}" stroke-width="1.6"/>`;
      const wide = s => Math.max(...r[e.label].split(' ').map(q => textWidth(q, s, 800))) <= bw - 14, fs = bw > 130 && bh > 60 ? 16 : wide(13) ? 13 : 12, lh = fs * 1.25, most = Math.min(bh < 58 ? 1 : 3, Math.floor((bh - 8) / lh)), name = most > 0 && bw > 34 ? wrap(r[e.label], bw - 13, fs, 800, most) : [], fits = name.length && wide(fs) && !name.some(s => s.includes('…')) && Math.max(...name.map(s => textWidth(s, fs, 800))) <= bw - 8;
      // 이름 뒤로 선반 줄이 지나가지 않게 같은 색을 깐다
      const back = (a, m, s, size, weight, at = 'start') => { if (r !== lined || (on && beat)) return text(a, m, s, { size, weight, at, fill: ink }); const l = [].concat(s), tw = Math.max(...l.map(q => textWidth(q, size, 800))) + 4, hh = l.length * size * 1.25; return `<rect x="${(at === 'end' ? a - tw + 2 : at === 'middle' ? a - tw / 2 : a - 2).toFixed(1)}" y="${(m - hh / 2).toFixed(1)}" width="${tw.toFixed(1)}" height="${hh.toFixed(1)}" fill="${on ? K.red : K.sand}" pointer-events="none"/>` + text(a, m, s, { size, weight, at, fill: ink }); };
      if (!fits) { const shown = bw > textWidth(mark + 1, 12, 800) + 4 && bh > 13; tiny.push([shown ? `${r[e.label]} ${value}` : `${r[e.label]}(${g}) ${value}`, shown && ++mark]); if (shown) out += back(x + bw / 2, y + bh / 2, mark, 12, 800, 'middle'); return; }
      const one = name.length === 1 && textWidth(name[0], fs, 800) + textWidth(value, 13, 500) < bw - 26, below = bh > name.length * lh + 24, short = textWidth(value, 13, 500) <= bw - 14 ? value : num(r[e.value]);
      if (!one && !below) { tiny.push([`${r[e.label]} ${value}`]); }
      const board = r === lined && bw > 96 && bh > 62 && below, pw = Math.max(...name.map(s => textWidth(s, fs, 800)), textWidth(short, 13, 500)) + 18;
      if (board && pw <= bw - 12) { out += `<rect x="${(x + 8).toFixed(1)}" y="${(y + 8).toFixed(1)}" width="${pw.toFixed(1)}" height="${(name.length * lh + 26).toFixed(1)}" fill="${K.paper}" stroke="${on ? K.paper : K.ink}" pointer-events="none"/>` + text(x + 17, y + 12 + name.length * lh / 2, name, { size: fs, weight: on ? 800 : 700 }) + text(x + 17, y + name.length * lh + 21, short, { size: 13 }); return; }
      out += back(x + 8, one && !below ? y + bh / 2 : y + 7 + name.length * lh / 2, name, fs, on ? 800 : 700) + (below ? back(x + 8, y + name.length * lh + 17, short, 13, 500) : one ? back(x + bw - (tall ? 8 : 15), y + bh / 2, value, 13, 500, 'end') : '');
    });
    at += size + (tall ? 26 : 6);
  });
  c.key(beat && ['rose', `2위 ${beat[e.label]}의 크기`], beat && ['red', `${rank[0][e.label]}가 더 큰 몫 ${gap(rank[0][e.value] - beat[e.value], u)}`.replace(/^(.*?)가 /, (_, n) => `${josa(n, '이', '가')} `)], zero.length && ['none', `값이 0이라 칸이 없음: ${zero.slice(0, 3).join(', ')}${zero.length > 3 ? ` 외 ${zero.length - 3}개` : ''}`], tiny.length && ['note', `작은 칸: ${tiny.slice(0, 12).map(([s, n]) => n ? `${n} ${s}` : s).join(', ')}${tiny.length > 12 ? ` 외 ${tiny.length - 12}개` : ''}`], cutoff.length && ['note', `이름이 안 들어간 묶음: ${cutoff.join(', ')}`]);
  return out;
}

/** 조직 트리. 맨 위 막대를 하위 조직의 크기대로 잘라 몫을 보이고, 잘린 자리에서 조직을 매단다. 팀 아래 칸 막대는 모두 같은 자를 쓴다. */
export function tree(c) { return floorPlan(c) ?? treeRows(c); }

/** 평면도. 점 하나가 사람이고, 본부 구역과 팀 방의 넓이가 인원에 비례한다. 방에 이름이 다 들어가는 두 단계 조직만 그린다. */
export function floorPlan(c) {
  const { w, h, rows, e, u } = c, kids = n => rows.filter(r => r[e.parent] === n[e.id]), roots = rows.filter(r => r[e.parent] == null || r[e.parent] === ''), root = roots[0], wide = w >= 480;
  if (roots.length !== 1) return null;
  const tops = kids(root), teams = tops.map(kids), flat = teams.flat(), on = r => hot(c, r[e.id]) || hot(c, r[e.label]), sum = l => total(l.map(r => r[e.value])), all = sum(flat);
  if (tops.length < 2 || teams.some(l => !l.length) || rows.length !== 1 + tops.length + flat.length || flat.some(r => !(r[e.value] > 0) || !Number.isInteger(r[e.value])) || uniq(rows.map(r => r[e.label])).length < rows.length || (c.o.highlight != null && !rows.some(on))) return null;
  const H = wide ? h : Math.max(h, 540), hall = wide ? 28 : 26, head = wide ? 38 : 0, side = wide ? 0 : 74, gapW = wide ? 10 : 8, rooms = [];
  const sayN = r => num(r[e.value], u), one = q => textWidth(`${q.r[e.label]} ${sayN(q.r)}`, 12, 700) < q.w - 10, name = q => wrap(q.r[e.label], q.w - 5, 12, 700, 9), under = q => one(q) ? 22 : 20 + name(q).length * 14;
  // 이름 자리를 뺀 나머지, 곧 점이 들어갈 자리의 넓이를 인원에 맞춘다. 이름의 줄 수는 폭에 달려 있어 몇 번 되풀이해 맞춘다
  let wings = [], plan = tops.map(() => ({ len: ((wide ? w : H - hall) - gapW * (tops.length - 1)) / tops.length, down: true }));
  const run = (wide ? w : H - hall) - gapW * (tops.length - 1), body = H - hall - head;
  const lay = () => { rooms.length = 0; let at = wide ? 0 : hall; wings = tops.map((t, i) => { const n = sum(teams[i]), { len, down, c: k } = plan[i], z = wide ? { x: at, y: hall, w: len, h: H - hall } : { x: 0, y: at, w, h: len }; let p = wide ? hall + head : down ? at : side; at += len + gapW; teams[i].forEach(r => { const q = { r, i, on: on(t) || on(r) }; if (wide || down) { q.x = wide ? z.x : side; q.w = wide ? z.w : w - side; q.y = p; q.h = under(q) + 3 + (k ?? 0) * r[e.value] / q.w; p += q.h; } else { q.x = p; q.y = z.y; q.w = (w - side) * r[e.value] / n; q.h = len; p += q.w; } rooms.push(q); }); return { t, n, on: on(t), ...z }; }); };
  for (let turn = 0; turn < 8; turn++) {
    lay();
    const mine = i => rooms.filter(q => q.i === i), fixed = i => total(mine(i).map(q => under(q) + 3));
    if (wide) { const need = tops.map((_, i) => wings[i].n / Math.max(20, body - fixed(i))), k = run / total(need); plan = need.map(q => ({ len: q * k, down: true, c: k })); }
    else { const downs = tops.map((_, i) => teams[i].some(r => (w - side) * r[e.value] / wings[i].n < 62) && teams[i].length > 1 && wings[i].n / all > .3), base = tops.map((_, i) => plan[i].down === downs[i] ? downs[i] ? fixed(i) : Math.max(...mine(i).map(under)) + 3 : downs[i] ? 25 * teams[i].length : 39), k = (run - total(base)) / all; plan = tops.map((_, i) => ({ len: base[i] + k * wings[i].n, down: downs[i], c: k * (w - side) })); }
  }
  lay();
  if (rooms.some(q => { const l = name(q); return q.h < under(q) + 7 || l.length > (q.r[e.label].includes(' ') ? 2 : 1) || l.some(s => textWidth(s, 12, 700) > q.w - 5) || textWidth(sayN(q.r), 12, 700) > q.w - 5; }) || wings.some(z => { const l = wrap(z.t[e.label], (wide ? z.w : side) - 8, 13, 800, 9); return l.length > 2 || (!wide && z.h < 44) || l.some(s => textWidth(s, 13, 800) > (wide ? z.w : side) - 4); })) return null;
  // 점 하나가 뜻하는 인원은 모든 방에 똑같이 적용한다
  const seats = (q, k, p) => { const top = q.y + under(q), cols = Math.floor((q.w - 6) / p), lines = Math.floor((q.y + q.h - 3 - top) / p); return cols * lines >= Math.ceil(q.r[e.value] / k); };
  const unit = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000].find(k => rooms.every(q => seats(q, k, 7))), pitch = unit && Array.from({ length: 29 }, (_, i) => 14 - i * .25).find(p => rooms.every(q => seats(q, unit, p)));
  if (!pitch || rooms.some(q => q.r[e.value] < unit)) return null;
  if (!wide) c.room(540);
  c.key(['note', `점 하나가 ${num(unit, u)}, 모든 방에 같은 간격`]);
  // 점의 크기와 간격은 어느 방이나 같다. 점이 차지한 넓이가 그대로 인원이다
  const dots = q => { const k = q.r[e.value] / unit, cols = Math.floor((q.w - 6) / pitch), x = q.x + (q.w - cols * pitch) / 2, top = q.y + under(q); return Array.from({ length: Math.ceil(k - 1e-9) }, (_, j) => `<circle cx="${(x + pitch * (j % cols + .5)).toFixed(1)}" cy="${(top + pitch * (Math.floor(j / cols) + .5)).toFixed(1)}" r="${(pitch * .36 * Math.sqrt(Math.min(1, k - j))).toFixed(1)}" fill="${q.on ? K.red : K.ink}"/>`).join(''); };
  const total0 = `${root[e.label]} 산하 ${num(all, u)}`;
  return text(0, 10, total0, { size: 14, weight: 800 })
    + rooms.map(q => `<g${tip(`${q.r[e.label]}|${sayN(q.r)}`)}><rect x="${q.x.toFixed(1)}" y="${q.y.toFixed(1)}" width="${q.w.toFixed(1)}" height="${q.h.toFixed(1)}" fill="${q.on ? K.rose : K.paper}" stroke="${K.edge}"/>` + (one(q) ? text(q.x + 4, q.y + 12, q.r[e.label], { size: 12, weight: 700 }) + text(q.x + 8 + textWidth(q.r[e.label], 12, 700), q.y + 12, sayN(q.r), { size: 12, weight: 600, fill: K.sub }) : name(q).map((s, j) => text(q.x + 4, q.y + 11 + j * 14, s, { size: 12, weight: 700 })).join('') + text(q.x + 4, q.y + 11 + name(q).length * 14, sayN(q.r), { size: 12, weight: 600, fill: K.sub })) + dots(q) + '</g>').join('')
    + wings.map(z => { const W = wide ? z.w : side, T = wide ? head : z.h, l = wrap(z.t[e.label], W - 8, 13, 800, 2), s = num(z.n, u), flatName = wide && l.length === 1; return box(z.x, z.y, W, T, z.on ? 'red' : 'sand', `${z.t[e.label]}|${s}`) + text(z.x + W / 2, z.y + T / 2, flatName || !wide ? [...l, s] : [l[0], `${l[1]} ${s}`], { size: 13, weight: 800, at: 'middle', fill: z.on ? 'var(--sc-on-red)' : K.ink }) + `<rect x="${z.x.toFixed(1)}" y="${z.y.toFixed(1)}" width="${z.w.toFixed(1)}" height="${z.h.toFixed(1)}" fill="none" stroke="${z.on ? K.red : K.ink}" stroke-width="3" pointer-events="none"/>`; }).join('');
}

export function treeRows(c) {
  const { w, h, rows, e, u } = c, kids = n => rows.filter(r => r[e.parent] === n), roots = rows.filter(r => r[e.parent] == null || r[e.parent] === ''), root = roots[0], ids = rows.map(r => r[e.id]), stray = rows.find(r => r[e.parent] && !ids.includes(r[e.parent]));
  if (roots.length !== 1 || stray) throw new Error(stray ? `${stray[e.label]}의 상위 조직 ${stray[e.parent]}이(가) 자료에 없습니다.` : `상위가 비어 있는 조직이 ${roots.length}개입니다. 맨 위 조직 하나만 비워 주세요.`);
  const tops = kids(root[e.id]), leaves = n => { const k = kids(n[e.id]); return k.length ? k.flatMap(leaves) : [n]; }, below = n => kids(n[e.id]).flatMap(k => [k, ...below(k)]), sum = n => total(leaves(n).map(k => k[e.value])), size = n => { const v = leaves(n).map(k => k[e.value]), known = v.filter(q => q != null); return known.length ? num(total(known), u) + (known.length < v.length ? ' 이상' : '') : '자료 없음'; }, hidden = total(tops.flatMap(t => kids(t[e.id])).map(k => below(k).length));
  if (rows.some(r => r[e.value] < 0)) throw new Error('인원에 음수가 있습니다. 숫자를 확인하세요.');
  if (!tops.length) throw new Error('맨 위 조직 아래에 조직이 없습니다. 상위 칸의 이름을 확인하세요.');
  const pick = k => hot(c, k[e.id]) || hot(c, k[e.label]), nobody = c.o.highlight != null && !rows.some(pick);
  if (nobody) c.key(['none', `강조할 조직을 찾지 못함: ${[].concat(c.o.highlight).join(', ')}`]);
  const twice = uniq(rows.map(r => r[e.label]).filter((n, i, l) => l.indexOf(n) !== i));
  const all = sum(root), teams = tops.flatMap(t => kids(t[e.id])), most = Math.max(...teams.map(sum), 0), marks = ticks(0, most, 7), unit = marks[1] - marks[0], tall = w < 480, bar = tall ? 22 : 26, cut = X => { let run = 0; return tops.map(t => { const a = X(run); run += sum(t); return [a, X(run)]; }); };
  c.key(most > 0 && ['sand', `칸 하나가 ${num(unit, u)}`], hidden && ['sand', `팀 아래 조직 ${hidden}개는 팀에 더함`], leaves(root).some(k => k[e.value] == null) && ['none', '자료 없음인 팀은 합계에서 뺌'], twice.length && ['note', `이름이 같은 조직은 따로 더함: ${twice.join(', ')}`]);
  const head = `${root[e.label]} 산하 ${size(root)}`, slices = all ? cut(scale(0, all, 0, w)) : [];
  let out = text(0, 8, head, { size: 14, weight: 800 }) + (all ? slices.map(([a, b], i) => { const on = hot(c, tops[i][e.id]) || hot(c, tops[i][e.label]), s = num(sum(tops[i]) / all * 100, '%', 0); return box(a, 20, b - a, bar, on ? 'red' : 'sand', `${tops[i][e.label]}|${size(tops[i])}`) + (b - a > textWidth(s, 13, 800) + 6 ? text((a + b) / 2, 20 + bar / 2, s, { weight: 800, at: 'middle', fill: on ? 'var(--sc-on-red)' : K.ink }) : ''); }).join('') : line(0, 32, w, 32, K.ink, 2));
  const cells = (x, y, v, on, room) => { const k = room / Math.max(most, 1); return v ? box(x, y, v * k, 8, on ? 'red' : 'sand') + `<path pointer-events="none" d="${marks.filter(m => m > 0 && m < v).map(m => `M${(x + m * k).toFixed(1)} ${y}v8`).join('')}" stroke="${K.paper}" stroke-width="1.5"/>` : ''; };
  if (tall) {
    c.room(54 + tops.length * (Math.max(...tops.map(t => Math.min(6, kids(t[e.id]).length)), 2) * 18 + 10));
    const Y = 20 + bar + 12, step = (h - Y) / tops.length, bw = Math.min(122, w * .38);
    return out + tops.map((t, i) => {
      const on = (hot(c, t[e.id]) || hot(c, t[e.label])), y = Y + step * i, list = kids(t[e.id]), room = Math.min(20, (step - 10) / Math.max(1, list.length)), fits = room > 13, tx = bw + 12, nw = Math.min(96, Math.max(...teams.map(k => textWidth(k[e.label], 12, 600))) + 6), vw = Math.max(...teams.map(k => textWidth(size(k), 12, 600)), 0) + 6;
      return box(0, y + 3, bw, step - 8, on ? 'red' : 'sand', `${t[e.label]}|${size(t)}`) + text(bw / 2, y + step / 2 - 1, [...wrap(t[e.label], bw - 8, 13, 800, step > 60 ? 2 : 1), size(t)], { size: 13, weight: 800, at: 'middle', fill: on ? 'var(--sc-on-red)' : K.ink })
        + (fits ? list.map((k, j) => { const q = y + 3 + (step - 8) / 2 + (j - (list.length - 1) / 2) * room, len = w - tx - nw - vw; return text(tx, q, wrap(k[e.label], nw - 4, 12, 600, 1), { size: 12, weight: pick(k) ? 800 : on ? 700 : 500, fill: pick(k) ? K.red : K.ink }) + cells(tx + nw, q - 4, sum(k), on || pick(k), len) + text(w, q, size(k), { size: 12, weight: on || pick(k) ? 700 : 500, at: 'end' }); }).join('') : text(tx, y + step / 2, `팀 ${list.length}개`, { size: 12 }));
    }).join('');
  }
  c.room(88 + 64 + Math.max(1, ...tops.map(t => kids(t[e.id]).length)) * 28);
  const cw = w / tops.length, bh = 50, y1 = 88, deep = Math.max(1, ...tops.map(t => kids(t[e.id]).length)), step = Math.min(56, (h - y1 - bh - 14) / deep);
  tops.forEach((t, i) => {
    const on = (hot(c, t[e.id]) || hot(c, t[e.label])), x = cw * i + 4, bw = cw - 8, mid = x + bw / 2, list = kids(t[e.id]), color = on ? K.red : K.ink;
    if (all) { const [a, b] = slices[i]; out += `<path d="${points([[a + 1, 20 + bar], [b - 1, 20 + bar], [x + bw, y1], [x, y1]], true)}" fill="${on ? K.rose : K.sand}" fill-opacity="${on ? .9 : .32}"/>`; } else out += line(mid, 32, mid, y1, color, 2);
    out += box(x, y1, bw, bh, on ? 'red' : 'sand', `${t[e.label]}|${size(t)}`) + text(mid, y1 + bh / 2, [...wrap(t[e.label], bw - 6, 14, 800, 2), size(t)], { size: wrap(t[e.label], bw - 6, 14, 800, 2).length > 1 ? 12 : 14, weight: 800, at: 'middle', fill: on ? 'var(--sc-on-red)' : K.ink });
    list.forEach((k, j) => {
      const y = y1 + bh + 12 + step * (j + .5), s = size(k), fs = cw > textWidth(k[e.label] + s, 14, 700) + 24 ? 14 : 12, room = bw - 6;
      out += text(x + 3, y - (step > 26 ? 7 : 0), wrap(k[e.label], bw - textWidth(s, fs, 700) - 12, fs, 700, 1), { size: fs, weight: pick(k) ? 800 : on ? 700 : 500, fill: pick(k) ? K.red : K.ink }) + text(x + bw - 3, y - (step > 26 ? 7 : 0), s, { size: fs, weight: 700, at: 'end' }) + (step > 26 ? cells(x + 3, +(y + 4).toFixed(1), sum(k), on || pick(k), room) : '');
    });
  });
  return out;
}

/** 선버스트. 결론 묶음의 고리를 테이프처럼 풀어 곧게 편다. 둘레의 길이가 그대로 띠의 길이라 안에 든 항목을 자로 재듯 견준다. 원에는 풀려 나간 자리가 빈 홈으로 남는다. */
export function sunburst(c) {
  const { w, h, e, u } = c, rows = parts(c, e.value, e.label).filter(r => r[e.value] > 0), all = total(rows.map(r => r[e.value])), given = uniq(rows.map(r => r[e.group])), of = g => rows.filter(r => r[e.group] === g).sort((a, b) => b[e.value] - a[e.value]), sum = g => total(of(g).map(r => r[e.value])), pct = v => percent(v / all * 100), narrow = w < 480;
  const one = given.find(g => hot(c, g)) ?? [...given].sort((a, b) => sum(b) - sum(a))[0], on = hot(c, one), rest = given.filter(g => g !== one).sort((a, b) => sum(b) - sum(a)), team = of(one), share = sum(one) / all, tail = given.length > 1 ? given.reduce((a, b) => { while (a && !b.endsWith(a)) a = a.slice(1); return a; }) : '', short = g => tail.length > 1 && g !== tail ? g.slice(0, -tail.length).trim() || g : g;
  const rowsUp = team.length + rest.length, list = narrow ? 22 + rowsUp * 19 + (rest.length ? 8 : 0) : 0;
  if (narrow) c.room(list + 200);
  const R = Math.max(36, Math.min((h - list - 6) / 2, (w - 8) / (1 + Math.PI * 2 * share), narrow ? 99 : w * .3)), cx = R + 2, cy = R + 3, r0 = R * .62, t = R - r0, long = Math.PI * 2 * R * share, tape = t * (R + r0) / 2 / R, desk = !narrow && w - cx - R > 300, fill = i => on ? [K.red, 'var(--sc-s4)', K.rose][i % 3] : K.sand;
  const p = (a, r) => `${(cx + Math.cos(a) * r).toFixed(1)} ${(cy + Math.sin(a) * r).toFixed(1)}`, wedge = (a, b, style, name) => { if (b - a > 6.282) b = a + 6.282; const big = b - a > Math.PI ? 1 : 0; return `<path d="M${p(a, r0)}L${p(a, R)}A${R.toFixed(1)} ${R.toFixed(1)} 0 ${big} 1 ${p(b, R)}L${p(b, r0)}A${r0.toFixed(1)} ${r0.toFixed(1)} 0 ${big} 0 ${p(a, r0)}Z" ${style}${tip(name)}/>`; };
  const from = -Math.PI / 2, to = from + share * Math.PI * 2;
  let out = '', a = to, marks = [];
  rest.forEach((g, i) => {
    const b = a + sum(g) / all * Math.PI * 2, m = (a + b) / 2, r = (r0 + R) / 2, X = cx + Math.cos(m) * r, Y = cy + Math.sin(m) * r, arc = (b - a) * r, s = pct(sum(g)), fits = !narrow && Math.min(t + 14, arc) > Math.max(textWidth(short(g), 13, 800), textWidth(s, 13, 600)) && arc > 40;
    out += wedge(a, b, `fill="${K.sand}" stroke="${K.ink}"`, `${g}|${num(sum(g), u)} (${s})`);
    // 팀 사이의 금은 바깥 둘레에만 짧게 긋는다
    let k = a; out += of(g).slice(0, -1).map(q => { k += q[e.value] / all * Math.PI * 2; return `<path d="M${p(k, R)}L${p(k, R - t * .22)}" stroke="${K.ink}"/>`; }).join('');
    if (fits) out += text(X, Y - 8, short(g), { size: 13, weight: 800, at: 'middle' }) + text(X, Y + 9, s, { size: 13, weight: 600, at: 'middle' }); else if (arc > 13) { marks.push(g); out += text(X, Y, String(i + 1), { size: 12, weight: 800, at: 'middle' }); } else marks.push(g);
    a = b;
  });
  // 풀어낸 띠. 12시에서 접선 방향으로 뻗는다
  let run = cx;
  const top = cy - R, segs = team.map((q, i) => { const s = q[e.value] / all * Math.PI * 2 * R, x0 = run; run += s; return { q, i, x0, s, m: x0 + s / 2 }; }), say = q => `${q[e.label]}|${num(q[e.value], u)} (${pct(q[e.value])})`;
  out += segs.map(g => `<rect x="${g.x0.toFixed(1)}" y="${top.toFixed(1)}" width="${g.s.toFixed(1)}" height="${tape.toFixed(1)}" fill="${fill(g.i)}" stroke="${on ? K.paper : K.ink}" stroke-width="1.5"${tip(say(g.q))}/>`).join('') + segs.map(g => `<path pointer-events="none" d="${Array.from({ length: Math.floor(share * 100 + 1e-6) + 1 }, (_, i) => [i, cx + i / 100 * Math.PI * 2 * R]).filter(([i, X]) => i && i < share * 100 - .3 && X >= g.x0 && X < g.x0 + g.s).map(([i, X]) => `M${X.toFixed(1)} ${(top + 1).toFixed(1)}v${i % 10 ? i % 5 ? 5 : 8 : 13}`).join('')}" stroke="${on && g.i % 3 < 2 ? 'var(--sc-on-red)' : K.ink}"/>`).join('');
  const fs = Math.min(R * .4, 40), mid = pct(sum(one)), under = `${num(sum(one))} / ${num(all, u)}`;
  out += text(cx, cy - 4, mid, { size: Math.min(fs, r0 * 1.6 / textWidth(mid, 10, 800) * 10), weight: 800, at: 'middle', fill: on ? K.red : K.ink }) + (textWidth(under, 12, 600) < r0 * 1.75 ? text(cx, cy + Math.min(fs, 34) * .5 + 10, under, { size: 12, weight: 600, at: 'middle', fill: K.sub }) : '');
  c.key(['note', `풀어낸 띠는 고리와 넓이가 같고 눈금 한 칸이 1%`], !narrow && marks.length && ['note', marks.map(g => `${rest.indexOf(g) + 1} ${g} ${pct(sum(g))}`).join(', ')]);
  // 풀려 나간 자리. 띠 아래에 이름을 적을 때는 이름을 지난 곳부터 긋는다
  const roomy = tape > 48 && segs.every(g => g.s > Math.max(textWidth(g.q[e.label], 13, 700), textWidth(num(g.q[e.value], u), 13, 800)) + 10), skip = narrow || roomy ? from : from + Math.acos(Math.max(-1, Math.min(1, (R - tape - 54) / R)));
  if (skip < to - .2) out = wedge(skip, to, `fill="none" stroke="${on ? K.red : K.edge}" stroke-width="1.3" stroke-dasharray="4 4"`) + out;
  if (narrow) {
    let y = h - list + 12;
    out += text(0, y, `${one} ${num(sum(one), u)}`, { size: 14, weight: 800, fill: on ? K.red : K.ink }); y += 20;
    out += segs.map(g => { const s = `${num(g.q[e.value], u)} (${pct(g.q[e.value])})`, Y = y; y += 19; return box(0, Y - 5, 10, 10, fill(g.i)) + text(18, Y, wrap(g.q[e.label], w - 26 - textWidth(s, 13, 700), 13, 700, 1), { weight: 700 }) + text(w, Y, s, { weight: 700, at: 'end' }); }).join(''); y += 8;
    return out + rest.map((g, i) => { const s = `${num(sum(g), u)} (${pct(sum(g))})`, Y = y; y += 19; return text(0, Y, String(i + 1), { size: 12, weight: 800 }) + text(18, Y, wrap(g, w - 26 - textWidth(s, 13, 500), 13, 500, 1), {}) + text(w, Y, s, { at: 'end' }); }).join('');
  }
  // 이름이 띠의 칸보다 길면 서로 밀어내고 이음선으로 잇는다
  const tags = segs.map(g => ({ ...g, x: g.m, l: [wrap(g.q[e.label], 130, 13, 700, 1)[0], num(g.q[e.value], u)] })).map(g => ({ ...g, w: Math.max(textWidth(g.l[0], 13, 700), textWidth(g.l[1], 13, 800)) })), line1 = total(tags.map(g => g.w + 10)) < w - cx - r0 * .2 && long > R * 1.6, base = top + tape;
  const inner = roomy;
  if (inner) out += segs.map(g => { const color = on && !(g.i % 3) ? 'var(--sc-on-red)' : K.ink; return text(g.m, base - 28, g.q[e.label], { size: 13, weight: 700, at: 'middle', fill: color }) + text(g.m, base - 11, num(g.q[e.value], u), { size: 13, weight: 800, at: 'middle', fill: color }); }).join('');
  else if (line1) out += apart(tags, cx + 4, w, 10).map(g => line(g.m, base, g.x, base + 12, K.edge, 1) + text(g.x, base + 22, g.l[0], { size: 13, weight: 700, at: 'middle', halo: true }) + text(g.x, base + 40, g.l[1], { size: 13, weight: 800, at: 'middle', fill: on ? K.red : K.ink, halo: true })).join('');
  else { const X = cx + R + 26, st = Math.min(22, (h - base - 20) / segs.length); out += segs.map((g, i) => { const s = num(g.q[e.value], u), Y = base + 18 + st * i; return box(X, Y - 5, 10, 10, fill(i)) + text(X + 18, Y, wrap(g.q[e.label], w - X - 26 - textWidth(s, 13, 800), 13, 700, 1), { weight: 700 }) + text(w, Y, s, { weight: 800, at: 'end' }); }).join(''); }
  // 오른쪽 아래 빈자리에는 묶음마다 금액을 막대로 견준다
  if (desk && (inner || line1)) { const X = cx + R * 1.12 + 56, all1 = [one, ...rest].slice(0, 7), y0 = base + (inner ? 34 : 62), st = Math.min(46, (h - y0) / all1.length), room = Math.max(...all1.map(g => textWidth(num(sum(g), u), 14, 800))) + 8, lab = Math.max(...all1.map(g => textWidth(g, 13, 700))) + 12, len = w - X - lab - room; if (st > 21 && len > 60) out += all1.map((g, i) => { const Y = y0 + st * (i + .5), L = len * sum(g) / Math.max(...all1.map(sum)), me = g === one && on; return text(X, Y, g, { size: 13, weight: me ? 800 : 600 }) + box(X + lab, Y - Math.min(9, st * .3), L, Math.min(18, st * .6), me ? 'red' : 'sand', `${g}|${num(sum(g), u)} (${pct(sum(g))})`) + text(X + lab + L + 7, Y, num(sum(g), u), { size: 14, weight: me ? 800 : 600, fill: me ? K.red : K.ink }); }).join(''); }
  return out;
}

/** 시도 이름을 지도에 있는 이름으로 바꾼다 */
export function sido(name) { const n = String(name).trim(), cut = n.replace(/(특별자치도|특별자치시|통합특별시|특별시|광역시|도|시)$/, ''); return SIDO_ALIAS[n] ?? SIDO_ALIAS[cut] ?? (KOREA[n] ? n : cut); }

/** 우리나라 바탕 지도. 위경도를 화면 좌표로 바꾸는 함수와 시도 윤곽을 함께 돌려준다. */
export function korea(w, h, x0 = 0, fill = () => K.sand, note = () => '', view = [125.9, 130.45, 33.1, 38.65]) {
  const lon = view.slice(0, 2), lat = view.slice(2), k = Math.min(w / ((lon[1] - lon[0]) * .806), h / (lat[1] - lat[0])), dx = x0 + (w - (lon[1] - lon[0]) * .806 * k) / 2, at = (a, b) => [dx + (a - lon[0]) * .806 * k, (lat[1] - b) * k];
  const zoomed = view[2] > 33.2, sea = r => { const X = r.map(p => p[0]), Y = r.map(p => p[1]); return Math.min(Math.max(...X) - Math.min(...X), Math.max(...Y) - Math.min(...Y)) < 46; };
  // 확대한 지도는 자잘한 섬을 빼고 해안선의 모서리를 둥글린다
  const coast = r => { const l = r.map(p => at(...p)), q = l.filter((p, i) => !i || Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) > .5), m = q.map((p, i) => { const z = q[(i + 1) % q.length]; return [(p[0] + z[0]) / 2, (p[1] + z[1]) / 2]; }), f = p => p.map(v => v.toFixed(1)).join(' '); return `M${f(m.at(-1))}` + q.map((p, i) => `Q${f(p)} ${f(m[i])}`).join('') + 'Z'; };
  const svg = Object.entries(KOREA).sort((a, b) => b[1][0].length - a[1][0].length).map(([n, rings]) => `<path d="${zoomed ? rings.filter((r, i) => !i || !sea(r.map(p => at(...p)))).map(coast).join('') : rings.map(r => points(r.map(p => at(...p)), true)).join('')}" fill="${fill(n)}" stroke="${K.paper}" stroke-width="2" stroke-linejoin="round"${tip(note(n))}/>`).join('');
  const [ix, iy] = at(129.75, 37.75), far = .7 * .806 * k, tall = .7 * k, [[a0, b0], [a1, b1]] = ISLETS, islets = `<g${tip(note('경북') || '울릉도와 독도')}><rect x="${ix.toFixed(1)}" y="${iy.toFixed(1)}" width="${far.toFixed(1)}" height="${tall.toFixed(1)}" fill="none" stroke="${K.edge}" stroke-width=".8"/>` + [[.3, .3, 6], [.3 + (a1 - a0) * .4, .3 + (b0 - b1) * 1.6, 4]].map(([u, v, s]) => `<path d="${points([[-.5, -.1], [-.1, -.5], [.45, -.3], [.5, .2], [0, .5]].map(([a, b]) => [ix + far * u + a * s * 1.3, iy + tall * v + b * s * 1.3]), true)}" fill="${fill('경북')}" stroke="${K.edge}" stroke-width=".8"/>`).join('') + '</g>'; // 울릉도와 독도는 본토 가까이 옮긴 칸 안에 그린다
  const nudge = q => { const up = q > iy - 5 && q < iy + tall + 5 ? q > iy + tall / 2 ? q - 6 - iy - tall : q + 6 - iy : 0; return iy + up < 0 ? q + 6 - iy : up; };
  const middle = n => { const r = KOREA[n][0], X = r.map(p => p[0]), Y = r.map(p => p[1]); return at((Math.min(...X) + Math.max(...X)) / 2, (Math.min(...Y) + Math.max(...Y)) / 2); };
  return { at, svg: view[2] > 33.2 ? `<svg x="0" y="0" width="${w.toFixed(1)}" height="${h.toFixed(1)}" style="overflow:hidden">${svg}<rect x=".5" y=".5" width="${(w - 1).toFixed(1)}" height="${(h - 1).toFixed(1)}" fill="none" stroke="${K.edge}" stroke-dasharray="3 4"/></svg>` : svg + islets, middle, clear: q => svg + islets.replace('<g', `<g transform="translate(0 ${nudge(q).toFixed(1)})"`) };
}

/** 단계 구분도. 지도를 평균에서 두 쪽으로 가른다. 왼쪽 지도에는 평균을 넘은 시도만, 오른쪽 지도에는 못 미친 시도만 남고, 옮겨 간 자리는 빈 홈으로 남는다. */
export function choropleth(c) {
  const { w, h, u } = c, rows = regions(c), known = rows.filter(r => r.v != null).sort((a, b) => b.v - a.v), v = known.map(r => r.v), [lo, hi] = bounds(v), lead = [].concat(c.o.highlight ?? []).map(sido), mean = c.o.average ?? total(v) / v.length, dp = places(v), narrow = w < 480, sides = [known.filter(r => r.v >= mean - 1e-9), known.filter(r => r.v < mean - 1e-9)], most = Math.max(...sides.map(l => l.length), 1), G = narrow ? 14 : 24, half = (w - G) / 2;
  const top = narrow ? 34 : 60, row = narrow ? 19 : Math.min(26, (h - top) / most), lw = narrow ? half : Math.max(...rows.map(r => textWidth(r.n, 13, 800))) + Math.max(...v.map(q => textWidth(num(q, u, dp, true), 13, 800))) + 30, wide = !narrow && most < 11 ? 36 : 0, mw = narrow ? half : half - lw - 14 + wide;
  if (narrow) c.room(top + 200 + most * row);
  // 색은 평균에서 갈린다. 평균 이상은 진한 두 단계, 아래는 옅은 두 단계
  const tint = q => q >= mean - 1e-9 ? shade(.6 + .4 * (q - mean) / (hi - mean || 1), 0, 1) : shade(.39 * (q - lo) / (mean - lo || 1), 0, 1);
  const mh = narrow ? h - top - most * row : h, name = c.o.average != null ? c.o.averageLabel ?? '전국 평균' : v.length >= 16 ? '시도 단순 평균' : `${v.length}곳 단순 평균`;
  c.key(['line-gold', `${name} ${num(mean, u, dp)}`], ['note', hi > mean && mean > lo ? `네모가 지도의 색. ${[lo + (mean - lo) * .513, mean, (mean + hi) / 2].map(q => num(+q.toFixed(Math.max(1, dp)), u)).join(', ')}에서 갈림` : '네모가 지도의 색. 진하면 평균 이상, 옅으면 아래'], w > 700 && ['note', '점선은 다른 쪽 지도로 옮겨 간 시도']);
  const X0 = i => i ? half + G : narrow ? 0 : lw + 14, maps = sides.map((l, i) => {
    const has = n => l.find(r => r.n === n), empty = n => !known.some(r => r.n === n), map = korea(mw, Math.max(60, mh), X0(i), n => has(n) ? tint(has(n).v).fill : !i && empty(n) ? K.hatch : 'none', n => has(n) ? `${n}|${num(has(n).v, u)}` : ''), ring = (n, style) => `<path d="${KOREA[n].map(r => points(r.map(p => map.at(...p)), true)).join('')}" fill="none" ${style} stroke-linejoin="round" pointer-events="none"/>`;
    const lx = narrow ? X0(i) : i ? w - lw : 0, ly = k => (narrow ? h - most * row : h - l.length * row) + row * (k + .5);
    const said = l.find(r => lead.includes(r.n)), land = said && !narrow ? map.clear(map.middle(said.n)[1]) : map.svg;
    let out = (has('경북') ? land : land.replace(/<g[^>]*>.*<\/g>$/, '')) + Object.keys(KOREA).filter(n => !has(n) && (i || !empty(n))).map(n => ring(n, `stroke="${K.edge}" stroke-width=".9" stroke-dasharray="2 3"`)).join('');
    out += l.map((r, k) => { const on = lead.includes(r.n); return `<rect x="${lx.toFixed(1)}" y="${(ly(k) - 5.5).toFixed(1)}" width="11" height="11" fill="${tint(r.v).fill}" stroke="${K.edge}" stroke-width=".8"/>` + text(lx + 16, ly(k), r.n, { size: 13, weight: on ? 800 : 500, fill: on ? K.red : K.ink }) + text(lx + lw, ly(k), num(r.v, u, dp, true), { size: 13, weight: on ? 800 : 500, at: 'end', fill: on ? K.red : K.ink }); }).join('');
    out += l.map((r, k) => { if (!lead.includes(r.n)) return ''; const [px, py] = map.middle(r.n), edge = i ? lx - 5 : lx + lw + 5; return ring(r.n, `stroke="${K.red}" stroke-width="3"`) + `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="4.5" fill="${K.red}" stroke="${K.paper}" stroke-width="1.5"/>` + (narrow ? '' : `<path d="${points([[px, py], [edge - (i ? 8 : -8), py], [edge - (i ? 8 : -8), ly(k)], [edge, ly(k)]])}" fill="none" stroke="${K.red}" stroke-width="1.8"/>`); }).join('');
    // 가장 높은 곳은 지도에서 작아도 찾을 수 있게 목록과 이어 준다
    if (!i && l.length && !lead.includes(l[0].n)) { const [px, py] = map.middle(l[0].n), ex = lx + lw + 5; const tw = textWidth(l[0].n, 12, 800), B = KOREA[l[0].n][0].map(p => map.at(...p)[0]), near = (Math.max(...B) - Math.min(...B)) / 2 + 1; out += narrow ? line(px + near, py, half - tw - 9, py, K.ink, 1.2) + ring(l[0].n, `stroke="${K.ink}" stroke-width=".8"`) + text(half - 6, py, l[0].n, { size: 12, weight: 800, at: 'end' }) : `<path d="${points([[px - near, py], [ex + 8, py], [ex + 8, ly(0)], [ex, ly(0)]])}" fill="none" stroke="${K.ink}" stroke-width="1.4"/>` + ring(l[0].n, `stroke="${K.ink}" stroke-width=".8"`) + (near < 11 && px - near - ex > 58 ? `<circle cx="${(ex + 32).toFixed(1)}" cy="${py.toFixed(1)}" r="17" fill="${K.paper}" stroke="${K.ink}" stroke-width="1.4"/><path d="${points(KOREA[l[0].n][0].map(p => map.at(...p)).map(([a, b]) => [ex + 32 + (a - px) * 11 / near, py + (b - py) * 11 / near]), true)}" fill="${tint(l[0].v).fill}" pointer-events="none"/>` : ''); }
    const fit = q => textWidth(q, 14, 800) < lw + (!narrow ? w < 640 ? -30 : -12 : 20), long = `평균 이상 ${most}곳`, s = (i ? '평균 아래' : '평균 이상') + (fit(long) ? ` ${l.length}곳` : '');
    return out + text(i ? narrow ? lx : w : 0, (narrow ? h - most * row : h - l.length * row) - 12, s, { size: 14, weight: 800, at: i && !narrow ? 'end' : 'start' });
  });
  return maps.join('') + ruler(half + G / 2, 34, half + G / 2, narrow ? h - most * row - 26 : h, `평균 ${num(mean, u, dp)}`, w);
}

/** 기호 지도. 거점 자리에 벽돌 탑을 세우고, 목록에는 같은 벽돌을 바닥을 맞춰 눕혀 멀리 떨어진 거점끼리도 길이로 견준다. */
export function symbolMap(c) { return compass(c) ?? drawnOut(c) ?? towers(c); }

/** 컴퍼스 지도. 결론 거점을 모두 품는 가장 작은 원의 중심에서 거리를 재어, 그 거리만큼 아래에서 시작하는 띠를 내린다. 띠의 폭은 양이다. 왼쪽 위에 넓은 띠가 몰릴수록 한곳에 모여 있다. */
export function compass(c) {
  const { w, h, e, u } = c, small = w < 480, rows = c.rows.filter(r => r[e.size] > 0), picks = rows.filter(r => hot(c, r[e.label]));
  inKorea(c.rows.map(r => [r[e.label], r[e.lon], r[e.lat]]));
  if (rows.length !== c.rows.length || rows.length > 12 || picks.length < 2 || picks.length > 6 || picks.length === rows.length) return null;
  if (small) c.room(290);
  const head = small ? 50 : 0, mw = small ? w * .46 : Math.min(w * .44, h * .661), mh = Math.min(h - head, mw / .661), map = korea(mw, mh), k = map.at(127, 36)[1] - map.at(127, 37)[1], off = head + (small ? 14 : (h - mh) / 2), at = r => { const [a, b] = map.at(r[e.lon], r[e.lat]); return [a, b + off]; }, pts = picks.map(at), far = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  // 두 점이나 세 점이 정하는 원 가운데 결론 거점을 모두 품는 가장 작은 원
  const rounds = pts.flatMap((p, i) => pts.slice(i + 1).flatMap((q, j) => [[(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], ...pts.slice(i + j + 2).map(s => { const d = 2 * (p[0] * (q[1] - s[1]) + q[0] * (s[1] - p[1]) + s[0] * (p[1] - q[1])), g = z => z[0] ** 2 + z[1] ** 2; return d ? [(g(p) * (q[1] - s[1]) + g(q) * (s[1] - p[1]) + g(s) * (p[1] - q[1])) / d, (g(p) * (s[0] - q[0]) + g(q) * (p[0] - s[0]) + g(s) * (q[0] - p[0])) / d] : null; })])).filter(Boolean), [cx, cy] = rounds.map(z => [z, Math.max(...pts.map(p => far(z, p)))]).sort((a, b) => a[1] - b[1])[0][0], R = Math.max(...pts.map(p => far([cx, cy], p))), km = px => px / k * 111.2;
  const list = rows.map(r => { const p = at(r); return { r, p, d: far([cx, cy], p), v: r[e.size], on: picks.includes(r), n: r[e.label] }; }).sort((a, b) => b.on - a.on || (a.on ? b.v - a.v : a.d - b.d)), all = total(list.map(q => q.v)), near = list.filter(q => !q.on), last = list.at(-1);
  if (km(R) > 130 || near.some(q => q.d <= R) || last.d < R * 1.6) return null;
  // 막대의 길이가 양이고 높낮이는 거리다. 결론 거점은 원 높이에서 한 줄로 잇는다
  const X0 = mw + (small ? 12 : 34), sw = w - X0 - 2, thick = small ? 26 : 44, T = 15, top = cy + thick / 2 + 8 + T / 2, most = total(picks.map(r => r[e.size])), long = v => v / most * sw, km2 = q => `(${num(km(q.d), 'km', 0)})`, plain = q => `${q.n} ${num(q.v, u)}`, tight = small && near.every(q => long(q.v) + 6 + textWidth(`${q.n} ${num(q.v)}${km2(q)}`, 12, 700) < sw), say = q => tight ? `${q.n} ${num(q.v)}${km2(q)}` : plain(q);
  if (sw < 100 || near.some(q => long(q.v) + 6 + textWidth(say(q), tight ? 12 : 13, 700) > sw)) return null;
  let edge = top - T - 5; if (small) near.forEach((q, i) => { q.y = top + 4 + i * Math.min(26, (h - top - T / 2 - 5) / Math.max(1, near.length - 1)); }); else near.forEach(q => { q.y = Math.max(cy + q.d, edge + T + 5); edge = q.y; });
  edge = h - T / 2 - 1; if (!small) [...near].reverse().forEach(q => { q.y = Math.min(q.y, edge); edge = q.y - T - 5; });
  if (near[0].y < top - 1) return null;
  const ring = d => `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${d.toFixed(1)}" fill="none" stroke="${K.cross}" stroke-width="1" stroke-dasharray="2 4"/>`, hundreds = [100, 200, 300, 400].map(q => q / 111.2 * k).filter(d => d > R * 1.3 && d < last.d + 8);
  let out = `<g transform="translate(0 ${off.toFixed(1)})">${map.clear(cy - off).replaceAll(`fill="${K.sand}"`, `fill="${K.cross}" fill-opacity=".6"`)}</g>` + `<svg x="0" y="${head}" width="${(mw + 4).toFixed(1)}" height="${(h - head).toFixed(1)}" viewBox="0 ${head} ${(mw + 4).toFixed(1)} ${(h - head).toFixed(1)}" style="overflow:hidden">${hundreds.map(ring).join('')}</svg>`;
  if (!small) out += near.map(q => `<path d="M${q.p.map(v => v.toFixed(1)).join(' ')}A${q.d.toFixed(1)} ${q.d.toFixed(1)} 0 0 ${q.p[0] > cx ? 1 : 0} ${cx.toFixed(1)} ${(cy + q.d).toFixed(1)}H${(X0 - (small ? 10 : 24)).toFixed(1)}L${X0.toFixed(1)} ${q.y.toFixed(1)}" fill="none" stroke="${K.edge}" stroke-width="1"/>`).join('') + line(cx, cy, cx, cy + last.d, K.edge, 1.2);
  out += `<path d="M${cx.toFixed(1)} ${cy.toFixed(1)}H${X0.toFixed(1)}" stroke="${K.red}" stroke-width="1.8"/><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${R.toFixed(1)}" fill="${K.rose}" fill-opacity=".75" stroke="${K.red}" stroke-width="2.4"/>`;
  out += list.map(q => `<circle cx="${q.p[0].toFixed(1)}" cy="${q.p[1].toFixed(1)}" r="${q.on ? 4.5 : 3.8}" fill="${q.on ? K.red : K.ink}" stroke="${K.paper}" stroke-width="1.3"${tip(`${q.n}|${num(q.v, u)}, 중심에서 ${num(km(q.d), 'km', 0)}`)}/>`).join('');
  if (small) { const spots = near.map((q, i) => ({ i, a: q.p[0], b: q.p[1] })); for (let t = 0; t < 40; t++) spots.forEach((p, i) => { const push = (a, b, room) => { const dx = p.a - a, dy = p.b - b, l = Math.hypot(dx, dy) || 1; if (l < room) { p.a += dx / l * (room - l) / 2; p.b += (dy || 1) / l * (room - l) / 2; } }; spots.forEach((o, j) => { if (j !== i) push(o.a, o.b, 18); }); push(cx, cy, R + 11); p.a = Math.max(9, Math.min(X0 - 24, p.a)); p.b = Math.min(h - 9, p.b); }); out += [...spots.map(p => [p.a, p.b, p.i]), ...near.map((q, i) => [X0 - 11, q.y, i])].map(([a, b, i]) => `<circle cx="${a.toFixed(1)}" cy="${b.toFixed(1)}" r="8.5" fill="${K.ink}" stroke="${K.paper}" stroke-width="1.2"/>` + text(a, b, String(i + 1), { size: 12, weight: 800, at: 'middle', fill: K.paper })).join(''); }
  out += line(cx - 5, cy, cx + 5, cy, K.ink, 2) + line(cx, cy - 5, cx, cy + 5, K.ink, 2);
  // 거리 글자는 저마다 제 원 위에 놓는다. 점이나 호에 닿으면 뺀다
  out += hundreds.map(d => { const s = num(km(d), 'km', 0); if (small) return ''; const lx = cx - 5 - textWidth(s, 12, 500); const free = cy + d < h - 6 && near.every(q => Math.abs(q.d - d) > 12 && !(q.p[0] < cx + 50 && q.p[0] > cx - 6 && Math.abs(q.p[1] - cy - d) < 13)); return lx < 0 && free ? text(cx + 5, cy + d, s, { size: 12, fill: K.sub, halo: true }) : lx < 0 || cy + d > h - 6 || near.some(q => (q.p[0] < cx && Math.abs(q.d - d) < 13) || (q.p[0] > lx - 6 && q.p[0] < cx + 4 && Math.abs(q.p[1] - cy - d) < 13)) ? '' : text(cx - 5, cy + d, s, { size: 12, at: 'end', fill: K.sub, halo: true }); }).join('');
  let run = X0; const join = list.filter(q => q.on).map(q => { q.x = run; q.w = long(q.v); run += q.w; return q; }), y0 = cy - thick / 2, share = most / all, title = `반경 ${num(km(R), 'km', 0)} 안 ${picks.length}곳`, roomy = join.every(q => textWidth(q.n, 13, 800) < q.w - 4);
  out += join.map(q => box(q.x, y0, q.w, thick, 'red', `${q.n}|${num(q.v, u)} (${percent(q.v / all * 100)})`)).join('') + join.slice(1).map(q => line(q.x, y0, q.x, y0 + thick, K.paper, 1.4)).join('');
  if (roomy) out += join.map(q => text(q.x + q.w / 2, cy, !small && thick > 38 && textWidth(num(q.v, u), 13, 800) < q.w - 4 ? [q.n, num(q.v, u)] : q.n, { size: 13, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' })).join('');
  out += near.map(q => box(X0, q.y - T / 2, long(q.v), T, 'sand', `${q.n}|${num(q.v, u)} (${percent(q.v / all * 100)}), 중심에서 ${num(km(q.d), 'km', 0)}`) + text(X0 + long(q.v) + 6, q.y, say(q), { size: tight ? 12 : 13, weight: 700 }) + (s => near.every(z => long(z.v) + 14 + textWidth(say(z), 13, 700) + textWidth(num(km(z.d), 'km', 0), 12, 500) < sw) ? text(w, q.y, s, { size: 12, at: 'end', fill: K.sub }) : '')(num(km(q.d), 'km', 0))).join('') + line(X0, y0, X0, near.at(-1).y + T / 2, K.ink, 1.6);
  const big = small ? 26 : Math.max(22, Math.min(38, y0 - 4)), pc = percent(share * 100), pw = textWidth(pc, big, 800);
  if (y0 - big < (small ? head - 14 : 0)) return null;
  c.key(['note', `막대 길이는 ${e.size}`], ['note', small ? '번호는 중심에서 가까운 차례, 점선은 100km마다' : '지도의 점을 중심에서 먼 만큼 아래로 돌려 내림'], ['note', `+ 표시는 ${picks.length}곳을 감싼 원의 중심`]);
  const rest = `${title}, ${num(most, u)}`, fits = pw + 10 + textWidth(rest, 14, 800) < sw;
  out += text(X0, y0 - 6 - big * .5, pc, { size: big, weight: 800, fill: K.red });
  return out + (small ? text(0, 10, wrap(rest, w, 14, 800, 1), { size: 14, weight: 800, fill: K.red }) + text(0, 30, wrap(join.map(q => `${q.n} ${num(q.v)}`).join(', '), w, 13, 700, 1), { size: 13, weight: 700 }) : fits ? text(X0 + pw + 10, y0 - 14, rest, { size: 14, weight: 800 }) : '');
}

/** 지도에서 뽑아낸 벽돌 줄. 거점을 북쪽부터 줄로 세우고, 지도의 제자리에서 그 줄까지 선을 끌어낸다. 번호를 맞춰 보지 않고도 어디의 양인지 읽는다. */
export function drawnOut(c) {
  const { w, h, e, u } = c, small = w < 480;
  inKorea(c.rows.map(r => [r[e.label], r[e.lon], r[e.lat]]));
  if (c.rows.length > 24 || c.rows.some(r => r[e.size] < 0)) return null;
  const rows = [...c.rows].sort((a, b) => b[e.lat] - a[e.lat] || a[e.lon] - b[e.lon]), picks = rows.filter(r => hot(c, r[e.label])), every = total(rows.map(r => r[e.size])), top = Math.max(...rows.map(r => r[e.size] ?? 0)), say = r => r[e.size] == null ? '자료 없음' : num(r[e.size], u);
  if (!top) return null;
  c.room(26 + rows.length * (small ? 40 : 21));
  const share = picks.length && picks.length < rows.length ? total(picks.map(r => r[e.size])) / every * 100 : 0, head = share ? 28 : 4, step = (h - head) / rows.length;
  if (step < (small ? 34 : 19)) return null;
  const mw = small ? w * .36 : Math.min(w * .36, h * .662), map = korea(mw, Math.min(h - (small ? 40 : 0), mw / .661)), x0 = mw + (small ? 18 : 34), nw = small ? 0 : Math.min(110, Math.max(...rows.map(r => textWidth(r[e.label], 14, 800))) + 12), xb = x0 + nw, vw = Math.max(...rows.map(r => textWidth(say(r), 14, 800))) + 10, t = ticks(0, top, small ? 12 : 20), unit = t[1] - t[0], long = w - xb - (small ? 0 : vw), cell = Math.min(long / (top / unit), 18), bh = Math.min(small ? 12 : 18, step * .56), dy = (h - Math.min(h, mw / .661)) / 2;
  if (long < 60 || rows.some(r => textWidth(r[e.label], 14, 800) > (small ? w - x0 - vw : nw))) return null;
  c.key(['sand', `벽돌 하나가 ${num(unit, u)}`], ['note', '위에서부터 북쪽']);
  const spot = rows.map((r, i) => { const [x, y] = map.at(r[e.lon], r[e.lat]); return { r, x, y: y + dy, Y: head + step * (i + .5) + (small ? 8 : 0), on: hot(c, r[e.label]) }; });
  const lead = p => `<path d="${points([[p.x, p.y], [mw + 4, p.Y], [x0 - 5, p.Y]])}" fill="none" stroke="${p.on ? K.red : K.edge}" stroke-width="${p.on ? 2 : 1.2}" pointer-events="none"/>`;
  return `<g transform="translate(0 ${dy.toFixed(1)})">${map.svg.replaceAll(`fill="${K.sand}"`, `fill="${K.cross}" fill-opacity=".55"`)}</g>` + spot.filter(p => !p.on).map(lead).join('') + spot.filter(p => p.on).map(lead).join('')
    + spot.map(p => `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.on ? 5 : 3.5}" fill="${p.on ? K.red : K.ink}" stroke="${K.paper}" stroke-width="1.5"/>`).join('')
    + (share ? text(x0, 9, wrap(`${picks.length > 1 ? `빨간 ${picks.length}곳이` : josa(picks[0][e.label], '이', '가')} 전체의 ${percent(share)}`, w - x0, 15, 800, 1), { size: 15, weight: 800, fill: K.red }) : '')
    + spot.map(({ r, Y, on }) => { const n = (r[e.size] ?? 0) / unit, y = Y - bh / 2; return `<g${tip(`${r[e.label]}|${say(r)}`)}>` + Array.from({ length: Math.ceil(n - 1e-9) }, (_, i) => `<rect x="${(xb + cell * i).toFixed(1)}" y="${y.toFixed(1)}" width="${(Math.min(1, n - i) * cell).toFixed(1)}" height="${bh.toFixed(1)}" fill="${on ? K.red : K.sand}" stroke="${on ? K.paper : K.edge}"/>`).join('') + '</g>' + (small ? text(x0, Y - 17, r[e.label], { size: 14, weight: on ? 800 : 700 }) + text(w, Y - 17, say(r), { size: 14, weight: on ? 800 : 500, at: 'end' }) : text(x0, Y, r[e.label], { size: 14, weight: on ? 800 : 700, fill: on ? K.red : K.ink }) + text(xb + n * cell + 8, Y, say(r), { size: 14, weight: on ? 800 : 600 })); }).join('');
}

/** 벽돌 탑. 거점이 많아 한 줄씩 세울 높이가 없으면 지도 위에 탑을 세우고 번호로 목록과 잇는다. */
export function towers(c) {
  const { w, h, e, u } = c;
  inKorea(c.rows.map(r => [r[e.label], r[e.lon], r[e.lat]]));
  if (c.rows.some(r => r[e.size] < 0)) throw new Error('음수는 벽돌로 쌓을 수 없습니다. 막대 차트를 쓰세요.');
  const rows = [...c.rows].sort((a, b) => (b[e.size] ?? -1) - (a[e.size] ?? -1)), tall = w < 480, vs = tall && textWidth(num(rows[0][e.size]), 14, 800) > 62 ? 12 : 14, side = tall ? w * (vs < 14 ? .52 : .4) : Math.min(250, w * .38), mw = w - side - 14, map = korea(mw, h), top = rows[0][e.size] || 1, t = ticks(0, top, w < 480 ? 14 : 20), unit = t[1] - t[0], cell = Math.min(w < 480 ? 7 : 9, h * .22 / Math.ceil(top / unit / 2)), picks = rows.filter(q => hot(c, q[e.label])), every = total(rows.map(q => q[e.size])), share = picks.length && picks.length < rows.length ? total(picks.map(q => q[e.size])) / every * 100 : 0, head = share > 0 ? 26 : 0, step = Math.min(44, (h - head) / rows.length), y0 = head + (h - head - step * rows.length) / 2, x0 = w - side, room = c.u, lay = step >= 30, flat = Math.min(9, (side - 22) / (top / unit));
  const spots = rows.map((q, i) => { const [x, y] = map.at(q[e.lon], q[e.lat]), v = q[e.size]; return { q, i, x, y, X: x, v, bw: Math.max(cell * 2, textWidth(i + 1, 12, 800) + 6), bh: Math.max(1, Math.ceil((v ?? 0) / unit / 2)) * cell }; });
  // 거점이 몰려 탑이 서로 덮이면, 그 묶음만 옆의 확대 창에 한 바닥으로 나란히 세운다
  const tight = (a, b) => Math.abs(a.x - b.x) < (a.bw + b.bw) / 2 + 5 && !(a.y - a.bh > b.y + 18 || b.y - b.bh > a.y + 18), knot = p => { const got = [p]; for (let k = 0; k < got.length; k++) spots.forEach(q => { if (!got.includes(q) && q.v && got[k].v && tight(got[k], q)) got.push(q); }); return got; };
  const crowd = spots.map(knot).reduce((a, b) => b.length > a.length ? b : a, []), lit = crowd.filter(p => hot(c, p.q[e.label])), packed = lit.length > 1 ? lit : crowd, need = total(packed.map(p => p.bw + 8)) + 10, landH = Math.min(h, mw / ((130.45 - 125.9) * .806) * 5.55), landW = landH / 5.55 * (130.45 - 125.9) * .806, high = Math.max(...packed.map(p => p.bh)) + 40, zoom = packed.length < 2 ? null : mw - landW > need + 6 ? { x: 1, y: 1, side: true } : h - landH > high + 4 && mw > need ? { x: (mw - need) / 2, y: h - high - 1 } : null, shift = zoom?.side ? (mw - landW) / 2 : 0;
  if (shift) { map.svg = `<g transform="translate(${shift.toFixed(1)} 0)">${map.svg}</g>`; spots.forEach(p => { p.x += shift; p.X += shift; }); }
  if (tall && packed.length > 1 && !zoom && mw > need) c.room(landH + high + 8);
  let glass = '';
  if (zoom) {
    const foot = zoom.y + high - 20, X0 = Math.min(...packed.map(p => p.x)) - 7, X1 = Math.max(...packed.map(p => p.x)) + 7, Y0 = Math.min(...packed.map(p => p.y)) - 7, Y1 = Math.max(...packed.map(p => p.y)) + 7, frame = (a, b, c1, d) => `<rect x="${a.toFixed(1)}" y="${b.toFixed(1)}" width="${c1.toFixed(1)}" height="${d.toFixed(1)}" fill="none" stroke="${K.ink}" stroke-width="1.2"/>`;
    // 이음선은 다른 거점의 번호에서 가장 멀리 지나는 길을 고른다
    const away = ([a, b, p, q]) => Math.min(99, ...spots.filter(s => !packed.includes(s)).map(s => { const m = [s.x, s.y + 4], L = (p - a) ** 2 + (q - b) ** 2 || 1, t = Math.max(0, Math.min(1, ((m[0] - a) * (p - a) + (m[1] - b) * (q - b)) / L)); return Math.hypot(a + (p - a) * t - m[0], b + (q - b) * t - m[1]); })), lead = zoom.side ? '' : line(...[X0, (X0 + X1) / 2, X1].flatMap(a => [0, .25, .5, .75, 1].map(k => [a, Y1, zoom.x + need * k, zoom.y])).reduce((m, s) => away(s) > away(m) + 1 ? s : m), K.edge, 1.2, '2 4');
    glass = frame(X0, Y0, X1 - X0, Y1 - Y0) + frame(zoom.x, zoom.y, need, high) + (zoom.side ? line(zoom.x + need, zoom.y + high / 2, X0, (Y0 + Y1) / 2, K.ink, 1.2) : lead) + line(zoom.x + 6, foot, zoom.x + need - 6, foot, K.ink, 1.6);
    let run = zoom.x + 9; [...packed].sort((a, b) => a.x - b.x || a.i - b.i).forEach(p => { p.home = [p.x, p.y]; p.X = p.x = run + p.bw / 2; p.y = foot; run += p.bw + 8; });
    if (!zoom.side) c.room(landH + high + 8);
  }
  // 가까운 거점의 탑은 옆으로 비켜 세우고, 실제 자리의 점과 선으로 잇는다
  for (let n = 0; n < 80; n++) spots.forEach(a => spots.forEach(b => { if (a.i >= b.i || a.home || b.home) return; const need = (a.bw + b.bw) / 2 + 5, d = b.X - a.X; if (Math.abs(d) >= need || a.y - a.bh > b.y + 18 || b.y - b.bh > a.y + 18) return; const m = (need - Math.abs(d)) / 2 + .1, s = d < 0 || (!d && b.x < a.x) ? -1 : 1; a.X -= s * m; b.X += s * m; }));
  spots.filter(p => !p.home).forEach(p => { p.X = Math.max(p.bw / 2, Math.min(mw - p.bw / 2, p.X)); });
  c.key(['sand', `벽돌 하나가 ${num(unit, room)}`], rows.some(q => q[e.size] == null) && ['none', '빈 점은 자료 없음']);
  return map.svg.replaceAll(`fill="${K.sand}"`, `fill="${K.cross}" fill-opacity=".5"`) + glass + spots.map(p => Math.abs(p.X - p.x) > 2 ? line(p.x, p.y, p.X, p.y - 1, K.ink, 1) : '').join('') + [...spots].sort((a, b) => a.y - b.y).map(p => { const on = hot(c, p.q[e.label]), tone = on ? 'red' : 'sand'; const [ox, oy] = p.home ?? [p.x, p.y]; return `<circle cx="${ox.toFixed(1)}" cy="${oy.toFixed(1)}" r="2.5" fill="${p.v == null ? K.paper : K.ink}" stroke="${K.ink}"/>` + (p.v ? pile(p.X, p.y - (p.home ? 0 : 2), p.v, unit, cell, tone, `${p.q[e.label]}|${num(p.v, u)}`, 2).svg : '') + text(p.X, p.y + (p.home ? 11 : 9), p.i + 1, { size: 12, weight: 800, at: 'middle', fill: on ? K.red : K.ink, halo: true }); }).join('')
    + (share ? text(x0, y0 - 13, wrap(`${picks.length > 1 ? `빨간 ${picks.length}곳이` : josa(picks[0][e.label], '이', '가')} ${side > 170 ? '전체의 ' : ''}${percent(share)}`, side, 14, 800, 1), { size: 14, weight: 800, fill: K.red }) : '')
    + rows.map((q, i) => { const mid = y0 + step * (i + .5), y = mid - (lay ? 6 : 0), on = hot(c, q[e.label]); return (lay && q[e.size] ? Array.from({ length: Math.ceil(q[e.size] / unit - 1e-9) }, (_, k) => box(x0 + 22 + flat * k, mid + 5, flat * Math.min(1, q[e.size] / unit - k), 7, on ? 'red' : 'sand')).join('').replaceAll(`stroke="${K.red}"`, `stroke="${K.paper}"`) : '') + text(x0, y, i + 1, { size: 14, weight: 800, fill: on ? K.red : K.ink }) + text(x0 + 22, y, wrap(q[e.label], side - 30 - textWidth(num(q[e.size], tall ? '' : u), vs, 800), 14, 700, 1), { size: 14, weight: on ? 800 : 600 }) + text(w, y, num(q[e.size], tall ? '' : u), { size: vs, weight: on ? 800 : 500, at: 'end' }) + line(x0, mid + step / 2, w, mid + step / 2, K.cross); }).join('');
}

/** 타일 격자 지도. 타일마다 평균만큼 담기는 잔을 놓고 값을 붓는다. 넘친 곳과 덜 찬 곳이 지도 위에서 바로 갈린다. 음수가 섞이면 자를 새긴 타일로 그린다. */
export function tileMap(c) {
  const { w, h, u } = c, rows = regions(c), v = rows.map(r => r.v).filter(q => q != null), mean = c.o.average ?? total(v) / v.length;
  if (!v.length || Math.min(...v) < 0 || !(mean > 0) || Math.max(...v) > mean * 4) return dialTiles(c, rows, v);
  if (w < 480) c.room(330);
  const cw = Math.min(w / 4, 196), ch = h / 6, dp = places(v), lead = [].concat(c.o.highlight ?? []).map(sido), max = Math.max(...v, mean), narrow = cw < 110, cup = cw - 7, H = ch - 7, y = q => H * q / max;
  // 남동쪽 빈자리에 가장 높은 곳과 낮은 곳의 차이를 적는다
  const sorted = rows.filter(r => r.v != null).sort((a, b) => b.v - a.v), [best, last] = [sorted[0], sorted.at(-1)], free = w - cw * 1.2, says = last.v > 0 && best.v > last.v ? wrap(`${best.n} ${num(best.v, u, dp, true)}, ${last.n} ${num(last.v, u, dp, true)}의 ${num(best.v / last.v, '배', 1)}`, free, narrow ? 14 : 18, 800, 2) : [];
  c.key(['paper', `칸막이 높이가 ${c.o.average != null ? c.o.averageLabel ?? '전국 평균' : '시도 단순 평균'} ${num(mean, u, Math.max(1, dp))}`], ['ink', '평균을 넘친 몫'], lead.length && ['red', lead.join(', ')], best.v > last.v && ['note', `굵은 테두리는 가장 낮은 ${last.n}`]);
  const aside = (says.length ? text(w, ch * 5 - (says.length - 1) * 11, says, { size: narrow ? 14 : 18, weight: 800, at: 'end', fill: lead.includes(best.n) || lead.includes(last.n) ? K.red : K.ink }) : '') + text(w, ch * 5 + 24, wrap('칸의 자리는 실제 시도의 방향을 따름', free, 12, 600, 2), { size: 12, weight: 600, at: 'end', fill: K.sub });
  // 칸을 맞붙여 지도 꼴을 살리고, 이름과 값은 칸 안에 적는다
  return aside + Object.entries(TILES).map(([n, [i, j]]) => {
    const q = rows.find(r => r.n === n)?.v ?? null, on = lead.includes(n), low = best.v > last.v && n === last.n, x = cw * i + 2, base = ch * (j + 1) - 3, rim = base - y(mean), fs = narrow ? 12 : 14, value = q == null ? '없음' : num(q, '', dp, true), vs = narrow ? 13 : 17, nw = textWidth(n, fs, 700), all = nw + 5 + textWidth(value, vs, 800), one = all < cup - 4, tx = x + (cup - all) / 2, my = one ? base - (narrow ? 10 : 13) : base - y(mean) / 2, name = one ? text(tx, my, n, { size: fs, weight: on || low ? 800 : 600, halo: true }) + text(tx + nw + 5, my, value, { size: vs, weight: 800, fill: on ? K.red : q == null ? K.sub : K.ink, halo: true }) : text(x + cup / 2, my, [n, value], { size: 12, weight: 800, at: 'middle', halo: true });
    if (q == null) return blank(x, rim, cup, base - rim, `${n}|자료 없음`) + name;
    const inside = Math.min(q, mean), more = q - mean;
    return `<rect x="${x.toFixed(1)}" y="${rim.toFixed(1)}" width="${cup.toFixed(1)}" height="${(base - rim).toFixed(1)}" fill="${K.paper}"${tip(`${n}|${num(q, u)}, 평균보다 ${gap(+(q - mean).toFixed(dp + 1), u)}`)}/>` + (q ? `<rect x="${x.toFixed(1)}" y="${(base - y(inside)).toFixed(1)}" width="${cup.toFixed(1)}" height="${y(inside).toFixed(1)}" fill="${on ? more > 0 ? K.rose : K.red : K.sand}" pointer-events="none"/>` : '')
      + (more > 1e-9 ? `<rect x="${(x - 1).toFixed(1)}" y="${(rim - y(more)).toFixed(1)}" width="${(cup + 2).toFixed(1)}" height="${y(more).toFixed(1)}" fill="${on ? K.red : K.ink}" pointer-events="none"/>` : '') + `<path d="M${x.toFixed(1)} ${rim.toFixed(1)}V${base.toFixed(1)}H${(x + cup).toFixed(1)}V${rim.toFixed(1)}" fill="none" stroke="${on ? K.red : K.ink}" stroke-width="${low ? 4 : 1.8}" pointer-events="none"/>` + name;
  }).join('');
}

/** 자를 새긴 타일. 음수가 있거나 한 곳만 유난히 클 때 쓴다. */
export function dialTiles(c, rows, v) {
  const { w, h, u } = c, [lo, hi] = bounds(v), cw = Math.min(w / 4, 150), ch = (h - 40) / 6, x0 = (w - cw * 4) / 2, dp = places(v), lead = [].concat(c.o.highlight ?? []).map(sido), marks = ticks(lo, hi, 4);
  // 눈금의 양 끝 값은 제주 타일에 바로 적는다. 자리가 없으면 범례로 옮긴다.
  const inset = Math.max(textWidth(num(lo), 12, 600), textWidth(num(hi), 12, 600)) + 12, inside = inset < cw * .26 && ch - 4 > 40 && rows.some(r => r.n === '제주' && r.v != null), pad = inside ? inset : 8;
  if (!inside) c.key(['note', `타일 안의 눈금은 왼쪽 끝 ${num(lo, u)}, 오른쪽 끝 ${num(hi, u)}`]);
  return Object.entries(TILES).map(([n, [i, j]]) => {
    const q = rows.find(r => r.n === n)?.v, s = q == null ? { fill: K.hatch, ink: K.ink } : shade(q, lo, hi), x = x0 + i * cw + 2, y = j * ch + 2, tw = cw - 4, th = ch - 4, on = lead.includes(n), say = q == null && cw < 100 ? '없음' : num(q, '', dp, true), size = cw < 100 ? 12 : 14, one = th < 50 && tw > textWidth(n, size, 700) + textWidth(say, size, 800) + 12, X = scale(lo, hi, x + pad, x + tw - pad), base = y + th - 4, mid = y + (th - 12) / 2;
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${tw.toFixed(1)}" height="${th.toFixed(1)}" fill="${s.fill}" stroke="${on ? K.ink : K.edge}" stroke-width="${on ? 4 : .8}"${tip(`${n}|${num(q, u)}`)}/>`
      + (one ? text(x + (cw < 100 ? 5 : 8), mid, n, { size, weight: 700, fill: s.ink, halo: q == null }) + text(x + tw - (cw < 100 ? 5 : 8), mid, say, { size, weight: 800, at: 'end', fill: s.ink, halo: q == null }) : text(x + tw / 2, mid, [n, say], { size: th < 50 ? 12 : 14, weight: 800, at: 'middle', fill: s.ink, halo: q == null }))
      + (q == null ? '' : (inside && n === '제주' ? text(x + pad - 5, base - 5, num(lo), { size: 12, weight: 600, at: 'end', fill: s.ink }) + text(x + tw - pad + 5, base - 5, num(hi), { size: 12, weight: 600, fill: s.ink }) : '') + `<path pointer-events="none" d="M${(x + pad).toFixed(1)} ${base.toFixed(1)}h${(tw - pad * 2).toFixed(1)}${marks.map(m => `M${X(m).toFixed(1)} ${base.toFixed(1)}v-3`).join('')}" stroke="${s.ink}" stroke-width="1"/><path pointer-events="none" d="M${X(q).toFixed(1)} ${(base + 1).toFixed(1)}l-4 -8h8z" fill="${s.ink}"/>`);
  }).join('') + shadeKey(x0, h - 28, lo, hi, u);
}

/** 모든 지점이 들어오는 범위로 지도를 당겨 본다. 제주가 있으면 전국을 그대로 보인다. */
export function closeUp(list, w, h) {
  const X = list.map(p => p[0]), Y = list.map(p => p[1]), full = [125.9, 130.45, 33.1, 38.65];
  if (Math.min(...Y) < 34.3) return full;
  const cx = (Math.min(...X) + Math.max(...X)) / 2, cy = (Math.min(...Y) + Math.max(...Y)) / 2, k = Math.min(w * .74 / ((Math.max(...X) - Math.min(...X) || .5) * .806), h * .74 / (Math.max(...Y) - Math.min(...Y) || .5), w / 1.2), dx = w / k / .806 / 2, dy = h / k / 2;
  return cy - dy < 33.2 ? full : [cx - dx, cx + dx, cy - dy, cy + dy];
}

/** 흐름 지도. 물량만큼 차선을 나란히 깐다. 차선 하나의 양이 정해져 있어 굵기를 어림하지 않고 센다. */
export function flowMap(c) { return closeRoutes(c) ?? lanesMap(c); }

/** 확대한 길. 결론이 되는 구간이 지도에서 짧으면, 그 둘레만 크게 떼어 차선을 세고 전체 지도에는 자리만 남긴다. */
export function closeRoutes(c) {
  const { w, h, e, u, o } = c, small = w < 480, rows = [...c.rows].sort((a, b) => (b[e.value] ?? -1) - (a[e.value] ?? -1)), lead = r => (o.highlight ?? []).some(p => p[0] === r[e.source] && p[1] === r[e.target]), main = rows.filter(lead), spots = uniq(rows.flatMap(r => [r[e.source], r[e.target]]));
  if (!main.length || main.length > 4 || main.length === rows.length || rows.length > 12 || spots.some(n => !o.places?.[n]) || rows.some(r => !(r[e.value] > 0))) return null;
  inKorea(spots.map(n => [n, ...o.places[n]]));
  const near = uniq(main.flatMap(r => [r[e.source], r[e.target]])), reach = l => { const X = l.map(n => o.places[n][0] * .806), Y = l.map(n => o.places[n][1]); return Math.hypot(Math.max(...X) - Math.min(...X), Math.max(...Y) - Math.min(...Y)); };
  if (reach(near) > reach(spots) * .5 || main.some(r => reach([r[e.source], r[e.target]]) < .15)) return null;
  const brief = s => s.replace(/ (공장|센터)$/, ''), gutter = small ? 10 : 16, topH = small ? 250 : h, side = small ? w : Math.min(216, w * .37), mw = small ? w * .4 : (w - side) * .4, zw = (small ? w : w - side) - mw - gutter - (small ? 0 : gutter), org = uniq(main.map(r => r[e.source])), pool = org.length === 1 && uniq(rows.map(r => r[e.source])).length > 1 ? rows.filter(r => r[e.source] === org[0]) : rows, all = total(pool.map(r => r[e.value])), share = total(main.map(r => r[e.value])) / all * 100, bar = share < 99.9 ? 46 : 0;
  if (small) c.room(topH + 14 + bar + rows.length * 28);
  const y0 = small ? topH + 14 : 0, x0 = small ? 0 : w - side, step = Math.min(40, (h - y0 - bar) / rows.length);
  if (step < 22 || zw < 130 || topH < 210) return null;
  const X = near.map(n => o.places[n][0]), Y = near.map(n => o.places[n][1]), k = Math.min(zw * .44 / ((Math.max(...X) - Math.min(...X) || .1) * .806), (topH - 96) / (Math.max(...Y) - Math.min(...Y) || .1)), cx = (Math.max(...X) + Math.min(...X)) / 2, cy = (Math.max(...Y) + Math.min(...Y)) / 2, view = [cx - zw / k / .806 / 2, cx + zw / k / .806 / 2, cy - topH / k / 2, cy + topH / k / 2];
  const land = korea(mw, topH, 0, undefined, undefined, closeUp(spots.map(n => o.places[n]), mw, topH)), wide = { at: (a, b) => { const [p, q] = land.at(a, b); return [p + zw + gutter, q]; }, svg: `<g transform="translate(${(zw + gutter).toFixed(1)} 0)">${land.svg}</g>` }, zoom = korea(zw, topH, 0, undefined, undefined, view), max = Math.max(...main.map(r => r[e.value])), lots = ticks(0, max, 5), lane = lots[1] - lots[0], pitch = Math.min(8, zw * .2 / Math.ceil(max / lane));
  const frame = (x, y, a, b) => `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${a.toFixed(1)}" height="${b.toFixed(1)}" fill="none" stroke="${K.ink}" stroke-width="1.4" pointer-events="none"/>`;
  // 확대 창. 같은 곳에서 나가는 길은 도착지의 방향대로 옆으로 벌린다
  const start = new Map();
  org.forEach(n => { const [a, b] = zoom.at(...o.places[n]), l = main.filter(r => r[e.source] === n).map(r => { const [p, q] = zoom.at(...o.places[r[e.target]]); return { r, t: Math.atan2(p - a, b - q), W: Math.ceil(r[e.value] / lane - 1e-9) * pitch + 8 }; }).sort((p, q) => p.t - q.t); let run = -total(l.map(p => p.W)) / 2; const m = total(l.map(p => p.t)) / l.length; l.forEach(p => { const s = run + p.W / 2; run += p.W; start.set(p.r, l.length > 1 ? [a + Math.cos(m) * s + Math.sin(m) * 12, b + Math.sin(m) * s - Math.cos(m) * 12] : [a, b]); }); });
  // 출발지에서 도착지까지 띠를 잇는다. 폭이 물량이고, 띠 안의 흰 줄이 차선을 가른다
  const roads = main.map(r => { const [a, b] = start.get(r), [p, q] = zoom.at(...o.places[r[e.target]]), L = Math.hypot(p - a, q - b), [ux, uy] = [(p - a) / L, (q - b) / L], n = Math.ceil(r[e.value] / lane - 1e-9), W = r[e.value] / lane * pitch, at = (d, s) => [a + ux * d - uy * s, b + uy * d + ux * s], head = Math.max(8, W / 2 + 5), stop = L - 8 - head * 1.1; return `<g${tip(`${r[e.source]}에서 ${r[e.target]}|${num(r[e.value], u)}`)}><path d="${points([at(2, -W / 2), at(stop + 1, -W / 2), at(stop + 1, W / 2), at(2, W / 2)], true)}" fill="${K.red}"/>` + Array.from({ length: n - 1 }, (_, i) => pitch * (i + 1)).filter(s => W - s > pitch * .3).map(s => `<path d="${points([at(2, s - W / 2), at(stop, s - W / 2)])}" stroke="${K.paper}" stroke-width="1.4"/>`).join('') + `<path d="${points([at(stop, -head), at(stop + head * 1.1, 0), at(stop, head)], true)}" fill="${K.red}"/>` + `</g>`; }).join('');
  const dot = ([x, y], out, s = 1) => out ? `<rect x="${(x - 7 * s).toFixed(1)}" y="${(y - 7 * s).toFixed(1)}" width="${14 * s}" height="${14 * s}" fill="${K.ink}" stroke="${K.paper}" stroke-width="1.5"/>` : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(5.5 * s).toFixed(1)}" fill="${K.paper}" stroke="${K.ink}" stroke-width="2"/>`, out = n => rows.some(r => r[e.source] === n);
  const big = near.map(n => { const [x, y] = zoom.at(...o.places[n]), v = total(main.filter(r => r[e.target] === n).map(r => r[e.value])), s = [brief(n), ...(v ? [num(v)] : [])], tw = Math.max(...s.map(q => textWidth(q, 16, 800))), right = x + 12 + tw < zw - 4, ax = v ? right ? x + 12 : Math.min(x - tw / 2, zw - tw - 6) : Math.max(6, Math.min(zw - tw - 6, x - tw / 2)); return dot([x, y], out(n)) + text(ax, v ? right ? y - 12 : y - 29 : y + 21, s, { size: 16, weight: 800, fill: v ? K.red : K.ink, halo: true }); }).join('');
  // 전체 지도에는 모든 길을 가는 선으로 긋고, 확대한 자리에 네모를 두른다
  const [fx, fy] = wide.at(view[0], view[3]), [gx, gy] = wide.at(view[1], view[2]), bx = Math.max(zw + gutter, fx), by = Math.max(0, fy), edge = [Math.min(gx, zw + gutter + mw - 1), Math.min(gy, topH)], taken = spots.map(n => { const [x, y] = wide.at(...o.places[n]); return [x - 5, y - 5, 10, 10]; }).concat([[edge[0] - 1, by, 2, edge[1] - by], [bx, edge[1] - 1, edge[0] - bx, 2], [bx, by - 1, edge[0] - bx, 2]]);
  const thin = [...rows].reverse().map(r => { const [a, b] = wide.at(...o.places[r[e.source]]), [p, q] = wide.at(...o.places[r[e.target]]), L = Math.hypot(p - a, q - b) || 1, [ux, uy] = [(p - a) / L, (q - b) / L], col = lead(r) ? K.red : K.edge; return `<g${tip(`${r[e.source]}에서 ${r[e.target]}|${num(r[e.value], u)}`)}>` + line(a, b, p - ux * (L < 13 ? 4 : 8), q - uy * (L < 13 ? 4 : 8), col, .8 + 2.2 * r[e.value] / rows[0][e.value]) + (L < 13 ? '' : `<path d="${points([[p - ux * 4, q - uy * 4], [p - ux * (L < 26 ? 9 : 11) - uy * 3.5, q - uy * (L < 26 ? 9 : 11) + ux * 3.5], [p - ux * (L < 26 ? 9 : 11) + uy * 3.5, q - uy * (L < 26 ? 9 : 11) - ux * 3.5]], true)}" fill="${col}"/>`) + `</g>`; }).join('');
  const ways = rows.flatMap(r => { const [a, b] = wide.at(...o.places[r[e.source]]), [p, q] = wide.at(...o.places[r[e.target]]), n = Math.ceil(Math.hypot(p - a, q - b) / 6); return Array.from({ length: n + 1 }, (_, k) => [a + (p - a) * k / n - 1, b + (q - b) * k / n - 1, 2, 2]); });
  const pins = spots.map((n, i) => { const at = wide.at(...o.places[n]); if (mw < 190 && near.includes(n)) return dot(at, out(n), .6); const s = brief(n), tw = textWidth(s, 12, 700), p = seat(...at, 5, tw, taken.concat(ways).filter((_, j) => j !== i), [zw + gutter + 2, 2, zw + gutter + mw - 2, topH - 2]); taken.push([p.a, p.b - 8, tw, 16]); return p.lead + dot(at, out(n), .7) + text(p.a, p.b, s, { size: 12, weight: 700, halo: true }); }).join('');
  c.key(['ink', '출발'], ['mark-circle', '도착'], ['red', `${o.highlightLabel ?? '강조한 흐름'}. ${small ? '' : '폭이 물량, '}차선 하나가 ${num(lane, u)}`]);
  let run = 0; const top = y0 + bar;
  const gauge = !bar ? '' : [...pool].sort((a, b) => lead(b) - lead(a)).map(r => { const t = r[e.value] / all * side, Q = x0 + run; run += t; return box(Q, y0 + 18, t, 14, lead(r) ? 'red' : 'sand', `${r[e.source]}에서 ${r[e.target]}|${num(r[e.value] / all * 100, '%', 0)}`); }).join('') + text(x0, y0 + 8, wrap(`${pool === rows ? '전체' : `${org[0]} 출발`}의 ${percent(share)}`, side, 14, 800, 1), { size: 14, weight: 800, fill: K.red });
  return zoom.svg + roads + big + frame(.7, .7, zw - 1.4, topH - 1.4) + wide.svg + thin + pins + frame(bx, by, Math.min(gx, zw + gutter + mw - 1) - bx, Math.min(gy, topH) - by) + line(zw, .7, bx, by, K.ink, 1) + line(zw, topH - .7, bx, Math.min(gy, topH), K.ink, 1) + gauge
    + rows.map((r, i) => { const y = top + step * (i + .5) - 3, on = lead(r), v = num(r[e.value], small ? '' : u), room = side - textWidth(v, 14, 800) - 8; return text(x0, y, wrap(`${brief(r[e.source])}에서 ${brief(r[e.target])}`, room, 13, 800, 1), { size: 13, weight: on ? 800 : 600 }) + text(x0 + side, y, v, { size: 14, weight: on ? 800 : 500, at: 'end' }) + line(x0, y + step / 2, x0 + side, y + step / 2, K.cross) + box(x0, y + step / 2 - 3, r[e.value] / rows[0][e.value] * side, 4, on ? 'red' : 'sand', `${r[e.source]}에서 ${r[e.target]}|${num(r[e.value], u)}`); }).join('');
}

/** 차선 지도. 결론 구간이 지도에서도 충분히 길거나 강조가 없으면 확대 없이 전체 지도에 차선을 깐다. */
export function lanesMap(c) {
  const { w, h, e, u, o } = c, spots = uniq(c.rows.flatMap(r => [r[e.source], r[e.target]])), lost = spots.filter(n => !o.places?.[n]);
  if (lost.length) throw new Error(`위치를 모르는 곳입니다: ${lost.join(', ')}. options.places에 [경도, 위도]를 적어 주세요.`);
  inKorea(spots.map(n => [n, ...o.places[n]]));
  if (c.rows.some(r => r[e.value] < 0)) throw new Error('음수는 화살의 굵기로 그릴 수 없습니다. 막대 차트를 쓰세요.');
  const rows = [...c.rows].sort((a, b) => (b[e.value] ?? -1) - (a[e.value] ?? -1)), side = w < 480 ? w * .46 : Math.min(290, w * .43), map = korea(w - side - 14, h, 0, undefined, undefined, closeUp(spots.map(n => o.places[n]), w - side - 14, h)), max = rows[0][e.value] || 1, from = uniq(rows.map(r => r[e.source])), lead = r => (o.highlight ?? []).some(p => p[0] === r[e.source] && p[1] === r[e.target]), org = uniq(rows.filter(lead).map(r => r[e.source])), pool = org.length === 1 && from.length > 1 ? rows.filter(r => r[e.source] === org[0]) : rows, all = total(pool.map(r => r[e.value] ?? 0)), share = total(rows.filter(lead).map(r => r[e.value] ?? 0)), bar = share && share < all ? 46 : 0, step = Math.min(46, (h - bar) / rows.length), top = bar + (h - bar - step * rows.length) / 2, x0 = w - side, brief = s => s.replace(/ (공장|센터)$/, '');
  const lots = ticks(0, max, 5), lane = lots[1] - lots[0], lw = w < 480 ? 1.3 : 1.9, pitch = lw + 1;
  // 같은 곳에서 나가는 강조 차선은 출발 자리를 옆으로 벌려 서로 덮지 않게 한다
  const calm = rows.some(lead), fan = new Map();
  org.forEach(n => {
    const [a, b] = map.at(...o.places[n]), list = rows.filter(r => lead(r) && r[e.source] === n && r[e.value]).map(r => { const [p, q] = map.at(...o.places[r[e.target]]), L = Math.hypot(p - a, q - b) || 1; return { r, u: [(p - a) / L, (q - b) / L], W: Math.max(1, Math.ceil(r[e.value] / lane - 1e-9)) * pitch + 5 }; });
    const m = [total(list.map(p => p.u[0])), total(list.map(p => p.u[1]))], M = Math.hypot(...m);
    if (list.length < 2 || M < list.length * .6) return;
    const [mx, my] = [m[0] / M, m[1] / M], side1 = p => p.u[0] * -my + p.u[1] * mx, wide = total(list.map(p => p.W)); let run = -wide / 2;
    list.sort((p, q) => side1(p) - side1(q)).forEach(p => { const s = run + p.W / 2; run += p.W; fan.set(p.r, [a - my * s + mx * 8, b + mx * s + my * 8]); });
  });
  const way = [...rows].reverse().sort((a, b) => lead(a) - lead(b)).map(r => {
    const [a, b] = fan.get(r) ?? map.at(...o.places[r[e.source]]), [p, q] = map.at(...o.places[r[e.target]]), v = r[e.value], L = Math.hypot(p - a, q - b) || 1, [ux, uy] = [(p - a) / L, (q - b) / L];
    if (v == null) return line(a, b, p, q, K.edge, 1.5, '3 4');
    const n = Math.max(1, Math.ceil(v / lane - 1e-9)), wide = n * pitch, tone = lead(r) ? K.red : K.edge, at = (d, s) => [a + ux * d - uy * s, b + uy * d + ux * s], tipLong = Math.min(13, L * .3), stop = L - tipLong - 5;
    return `<g${tip(`${r[e.source]}에서 ${r[e.target]}|${num(v, u)}`)}>` + shape([at(0, -wide / 2 - 1), at(stop, -wide / 2 - 1), at(stop, wide / 2 + 1), at(0, wide / 2 + 1)], K.paper).replace(/stroke="[^"]*"/, '') + (v ? Array.from({ length: n }, (_, k) => { const s = -wide / 2 + pitch * (k + .5), part = Math.min(1, v / lane - k); return `<path d="${points([at(4, s), at(stop, s)])}" stroke="${tone}" stroke-width="${Math.max(.8, lw * part).toFixed(1)}" fill="none"/>`; }).join('') : '') + `<path d="${points([at(stop - 1, -Math.max(5, wide / 2 + 2)), at(L - 5, 0), at(stop - 1, Math.max(5, wide / 2 + 2))], true)}" fill="${tone}"/></g>`;
  });
  const taken = spots.map(n => { const [x, y] = map.at(...o.places[n]); return [x - 7, y - 7, 14, 14]; });
  // 차선이 지나는 자리도 이미 찬 자리로 보아 이름이 피하게 한다
  const lanes = rows.flatMap(r => { const [a, b] = map.at(...o.places[r[e.source]]), [p, q] = map.at(...o.places[r[e.target]]), L = Math.hypot(p - a, q - b) || 1, s = Math.max(5, Math.ceil((r[e.value] ?? 0) / lane) * pitch); return Array.from({ length: Math.floor(L / 9) }, (_, k) => [a + (p - a) * k * 9 / L - s / 2, b + (q - b) * k * 9 / L - s / 2, s, s]); });
  const pins = spots.map((n, i) => { const [x, y] = map.at(...o.places[n]), g = spots.length <= 10 ? total(rows.filter(r => lead(r) && r[e.target] === n).map(r => r[e.value] ?? 0)) : 0, s = wrap(brief(n), w * .2, 12, 700, 1)[0] + (g ? ` ${num(g)}` : ''), tw = textWidth(s, 12, 700), p = seat(x, y, 7, tw, [...taken.filter((_, k) => k !== i), ...lanes], [0, 0, w - side - 10, h]); taken.push([p.a, p.b - 8, tw, 16]); return p.lead + (from.includes(n) ? `<rect x="${(x - 7).toFixed(1)}" y="${(y - 7).toFixed(1)}" width="14" height="14" fill="${K.ink}" stroke="${K.paper}" stroke-width="2"/>` : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="${K.paper}" stroke="${K.ink}" stroke-width="2"/>`) + text(p.a, p.b, s, { size: 12, weight: g ? 800 : 700, halo: true, fill: g ? K.red : K.ink }); }).join('');
  c.key(['ink', '출발'], ['mark-circle', '도착'], ['red', o.highlightLabel ?? '강조한 흐름'], ['note', `차선 하나가 ${num(lane, u)}, 남는 양은 가는 차선`], rows.some(r => r[e.value] == null) && ['none', '점선은 자료 없음']);
  // 좁은 화면에서 출발과 도착이 한 줄에 안 들어가면 카드의 키를 늘려 두 줄로 적는다
  if (w < 480 && rows.some(r => textWidth(`${brief(r[e.source])}에서 ${brief(r[e.target])}`, 13, 800) > side - textWidth(num(r[e.value]), 14, 800) - 8)) c.room(top + rows.length * 36);
  // 목록 위의 자는 전체에서 결론 흐름이 차지하는 몫이다
  let run = 0;
  const gauge = !bar ? '' : [...pool].sort((a, b) => lead(b) - lead(a)).map(r => { const t = (r[e.value] ?? 0) / all * side, X = x0 + run; run += t; return box(X, 18, t, 14, lead(r) ? 'red' : 'sand', `${r[e.source]}에서 ${r[e.target]}|${pool === rows ? '전체' : org[0]}의 ${num((r[e.value] ?? 0) / all * 100, '%', 0)}`); }).join('') + Array.from({ length: 9 }, (_, k) => line(x0 + side * (k + 1) / 10, 32, x0 + side * (k + 1) / 10, k === 4 ? 39 : 36, K.ink)).join('') + text(x0, 8, wrap(`${pool === rows ? '전체' : `${org[0]} 출발`}의 ${percent(share / all * 100)}`, side, 14, 800, 1), { size: 14, weight: 800, fill: K.red });
  return map.svg + way.join('') + pins + gauge + rows.map((r, i) => { const y = top + step * (i + .5) - (step < 34 ? 4 : 5), on = lead(r); const room = side - textWidth(num(r[e.value], w < 480 ? '' : u), 14, 800) - 8; return (step < 34 ? text(x0, y, (all => textWidth(all, 13, 800) <= room ? all : wrap(`${brief(r[e.target])}(으)로`, room, 13, 800, 1))(`${brief(r[e.source])}에서 ${brief(r[e.target])}`), { size: 13, weight: on ? 800 : 600 }) : text(x0, y - 9, wrap(r[e.source], room, 12, 600, 1), { size: 12, fill: K.sub }) + text(x0, y + 6, wrap(r[e.target], room, 14, 800, 1), { size: 14, weight: on ? 800 : 600 })) + text(w, y, num(r[e.value], w < 480 ? '' : u), { size: 14, weight: on ? 800 : 500, at: 'end' }) + line(x0, y + step / 2, w, y + step / 2, K.cross) + (r[e.value] ? ruled(scale(0, max, x0, w), 0, r[e.value], y + step / 2 - 4, 5, on ? 'red' : 'sand', `${r[e.source]}에서 ${r[e.target]}|${num(r[e.value], u)}`, lots) : '') + (on ? `<rect x="${x0 - 9}" y="${(y - step * .34).toFixed(1)}" width="4" height="${(step * .68).toFixed(1)}" fill="${K.red}"/>` : ''); }).join('');
}

/** 원 둘레에서 이름을 놓을 자리를 고른다. 겹치는 것이 가장 적은 곳을 찾고, 멀리 밀려나면 이음선을 긋는다. */
export function seat(X, Y, d, tw, taken, [x0, y0, x1, y1]) {
  const all = [5, 18, 32, 48].flatMap(far => [0, 6, 3, 9, 1, 11, 5, 7, 2, 10, 4, 8].map((k, rank) => {
    const t = k * Math.PI / 6, cos = Math.cos(t), sin = Math.sin(t), a = X + cos * (d + far) - (cos < -.3 ? tw : cos > .3 ? 0 : tw / 2), b = Y + sin * (d + far + (Math.abs(cos) < .3 ? 7 : 0));
    const out = a < x0 || a + tw > x1 || b - 8 < y0 || b + 8 > y1, hits = taken.filter(p => a - 2 < p[0] + p[2] && a + tw + 2 > p[0] && b - 8 < p[1] + p[3] && b + 8 > p[1]).length;
    return { a, b, score: (out ? 60 : 0) + hits * 10 + far * .12 + rank * .05, lead: far > 5 ? line(X + cos * d, Y + sin * d, X + cos * (d + far - 3), Y + sin * (d + far - 3), K.ink, 1) : '' };
  }));
  return all.reduce((m, s) => s.score < m.score ? s : m);
}

/** 좁은 화면에서 이름이 겹칠 때 쓰는 번호 목록. list의 항목은 { n, s, v, on }이고, 목록이 차지할 높이와 그리는 함수를 돌려준다. */
export function roster(list, w) {
  const two = list.every(p => textWidth(`${p.n} ${p.s} ${p.v}`, 12, 700) < w / 2 - 20), cols = two ? 2 : 1, lines = Math.ceil(list.length / cols), cw = w / cols;
  return { h: lines * 17 + 6, draw: y => list.map((p, i) => { const X = Math.floor(i / lines) * cw, Y = y + 12 + (i % lines) * 17, vw = p.v ? textWidth(p.v, 12, 700) + 6 : 0; return text(X, Y, p.n, { size: 12, weight: 800, fill: p.on ? K.red : K.ink }) + text(X + 18, Y, wrap(p.s, cw - 32 - vw, 12, 700, 1), { size: 12, weight: p.on ? 800 : 500 }) + (p.v ? text(X + cw - (two ? 14 : 0), Y, p.v, { size: 12, weight: p.on ? 800 : 600, at: 'end' }) : ''); }).join('') };
}

/** 시도별 값을 지도 이름으로 맞춘다. 지도에 없는 이름과 겹치는 이름은 알린다. */
export function regions(c) {
  const rows = c.rows.map(r => ({ n: sido(r[c.e.region]), v: r[c.e.value] })), lost = rows.filter(r => !KOREA[r.n]).map(r => r.n), twice = uniq(rows.map(r => r.n)).find(n => rows.filter(r => r.n === n).length > 1);
  if (lost.length) throw new Error(`지도에 없는 시도 이름입니다: ${lost.join(', ')}. 시군구나 다른 나라의 값이면 막대 차트를 쓰세요.`);
  if (twice) throw new Error(`${twice}에 값이 둘 이상입니다. ${twice === '전남광주' ? '광주와 전남을 합친 값 하나로 적어 주세요. ' : ''}비율은 단순 평균을 내지 말고 원래 건수로 다시 셈합니다.`);
  if (rows.some(r => r.v == null) || rows.length < Object.keys(KOREA).length) c.key(['none', '빗금은 자료 없음']);
  return rows;
}

/** 위경도가 우리나라 안인지 본다 */
export function inKorea(list) {
  const lost = list.filter(([, a, b]) => !(a > 124 && a < 132 && b > 33 && b < 39)).map(p => p[0]);
  const empty = list.filter(p => p[1] == null || p[2] == null).map(p => p[0]);
  if (empty.length) throw new Error(`위치가 비어 있습니다: ${empty.join(', ')}. 경도와 위도를 적거나 막대 차트를 쓰세요.`);
  if (lost.length) throw new Error(`우리나라 지도에 놓을 수 없는 곳입니다: ${lost.join(', ')}. [경도, 위도] 순서로 적었는지 확인하고, 다른 나라면 막대 차트를 쓰세요.`);
}
