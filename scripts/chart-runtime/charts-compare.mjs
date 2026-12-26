/** 비교와 비율, KPI 차트. 함수마다 c(크기, 자료, 필드 이름, 설정)를 받아 SVG 조각을 돌려준다. */
import { K, esc, num, gap, textWidth, wrap, text, slash, plate, tip, box, line, points, shape, trail, flag, ruler, scale, ticks, tickText, crosses, ruled, spread, places, josa, uniq, total, hot, tones, part, parts, precision, minus, filled, shortDate, timeAxis, apart, percent, other, skipped, runs } from './kit.mjs';

/** 막대와 롤리팝이 함께 쓰는 기준선. options.goal에 값, options.goalLabel에 이름(적지 않으면 목표)을 적는다. */
export function goalOf(c) {
  const goal = c.o.goal ?? null;
  if (goal != null && !Number.isFinite(goal)) throw new Error('options.goal에는 숫자만 적습니다. 예: 100');
  return { goal, name: c.o.goalLabel ?? '목표' }
}
export function goalKey(c, vals, goal, name, hatch) { const v = vals.filter(q => q != null), n = v.filter(q => q >= goal).length; c.key(hatch && ['hatch', `${name}까지 남은 몫`], ['note', `${name} 이상 ${n}개, 미만 ${v.length - n}개`]); }
/** 빨강의 까닭. 손으로 적은 말을 먼저 쓰고, 없으면 기준에 못 미치거나 넘은 항목을 빠짐없이 강조했을 때만 스스로 적는다. */
export function redKey(c, stars, all, goal, name) {
  const same = f => stars.length > 1 && stars.every(v => v != null && f(v)) && all.filter(v => v != null && f(v)).length === stars.length, why = c.o.highlightLabel ?? (goal == null ? '' : same(v => v < goal) ? `${name} 미만` : same(v => v >= goal) ? `${name} 이상` : '');
  if (stars.length && why) c.key(['red', why]);
}

/** 막대. 큰 순서로 세우고 막대마다 바로 위 순위까지 모자란 몫을 빗금으로 잇는다. 계단의 폭으로 순위 사이가 붙어 있는지 벌어졌는지 읽는다. */
export function bar(c) { return relay(c) ?? stairs(c) ?? barRows(c); }

/** 이어 붙인 막대. 작은 항목들을 끝과 끝을 맞대어 이어, 모두 더해도 1위에 닿는지 같은 자 위에서 대어 본다. */
export function relay(c) {
  const { w, h, rows, e, u, o } = c, v = rows.map(r => r[e.value]), names = rows.map(r => r[e.label]), n = rows.length, dp = places(v), say = (q, unit = '') => num(q, unit, dp, dp === 1);
  if (!o.chain || n < 4 || n > 12 || e.low != null || names.some(other) || v.some((q, i) => !(q > 0) || (i && q > v[i - 1])) || !hot(c, names[0])) return null;
  let k = 0, sum = 0;
  while (k < n - 2 && sum + v[n - 1 - k] <= v[0] + 1e-9) { sum = +(sum + v[n - 1 - k]).toFixed(6); k++; }
  const left = Math.min(w * .3, Math.max(...names.map(s => textWidth(s, 14, 800))) + 12), right = textWidth(say(v[0], u), 17, 800) + 12, x = scale(0, v[0], left, w - right), rest = +(v[0] - sum).toFixed(dp), tail = `${say(sum, u)}`, lead = `${k}개를 이으면`;
  if (k < 2 || names.some(s => textWidth(s, 14, 800) > left - 10) || textWidth(say(v[n - 1]), 14, 800) + 8 > x(v[n - 1]) - left || left + Math.max(textWidth(lead, 13, 700), textWidth(tail, 17, 800)) + 14 > x(sum - v[n - 1])) return null;
  c.room(n * 34 + 8);
  c.key(['ink', `작은 쪽 ${k}개를 이어 붙임`]);
  const step = h / n, bh = Math.min(30, step * .7), Y = i => step * (i + .5), from = n - k;
  let run = 0;
  const bars = rows.map((r, i) => {
    const link = i >= from, a = link ? run : 0, on = !i, tone = on ? 'red' : link ? 'ink' : 'sand', X = x(a), end = x(a + v[i]), out = box(X, Y(i) - bh / 2, end - X, bh, tone, `${names[i]}|${num(v[i], u)}`);
    if (link) run += v[i];
    return (link && i > from ? line(X, Y(i - 1) + bh / 2, X, Y(i) - bh / 2, K.ink, 2) : '') + out + text(left - 10, Y(i), names[i], { size: 14, weight: on ? 800 : 600, at: 'end' })
      + (link ? text((X + end) / 2, Y(i), say(v[i]), { size: 14, weight: 800, at: 'middle', fill: K.paper }) : text(end + 8, Y(i), say(v[i], on ? u : ''), { size: on ? 17 : 14, weight: 800, fill: on ? K.red : K.ink }));
  }).join('');
  const X = x(v[0]), Z = Y(n - 1), a = x(sum - v[n - 1]) - 10, miss = [`${say(rest, u)}`, '모자람'];
  // 1위의 끝을 아래까지 내려, 이어 붙인 끝이 어디서 멎는지 본다
  return line(X, Y(0) + bh / 2, X, Z + bh / 2, K.red, 1.8, '4 4') + bars + text(a, Z - 9, lead, { size: 13, weight: 700, at: 'end' }) + text(a, Z + 9, tail, { size: 17, weight: 800, at: 'end' })
    + (rest > 0 ? text(X + 7, Z, miss, { size: 13, weight: 800, fill: K.red }) : text(X + 7, Z, '1위와 같음', { size: 13, weight: 800, fill: K.red }));
}

/** 순위 계단. 막대를 서로 붙여 세워, 디딤판 사이의 높이가 바로 위 순위와의 차이가 되게 한다. 큰 순서로 놓인 3~10개일 때만 그린다. */
export function stairs(c) {
  const { w, h, rows, e, u, o } = c, v = rows.map(r => r[e.value]), names = rows.map(r => r[e.label]), n = rows.length, wide = w >= 480, dp = places(v), stars = rows.filter(r => hot(c, r[e.label]));
  if (n < 3 || n > (wide ? 10 : 9) || o.goal != null || o.max != null || e.low != null || e.high != null || names.some(other) || v.some((q, i) => q == null || q < 0 || (i && q > v[i - 1])) || !v[0]) return null;
  const say = (q, unit = '') => num(q, unit, dp, dp === 1), drop = i => +(v[i - 1] - v[i]).toFixed(dp), lead = o.gap && stars.length === 1 && hot(c, names[0]) && v[0] > v[1], big = lead ? gap(+(v[0] - v[1]).toFixed(dp), u) : '';
  if (wide) {
    const cw = w / n, foot = 40, y = scale(0, v[0], h - foot, 30);
    if (names.some(s => wrap(s, cw - 6, 13, 700, 9).length > 2) || v.some(q => textWidth(say(q), 15, 800) > cw - 6) || (lead && y(v[1]) - y(v[0]) < 26 && textWidth(big, 15, 800) > cw)) return null;
    if (!lead) redKey(c, stars.map(r => r[e.value]), v, null, '');
    c.key(['note', `층마다 적은 숫자는 바로 위 순위와의 차이${u.trim() ? `(${u.trim()})` : ''}. 1위는 2위보다 앞선 몫`]);
    return rows.map((r, i) => {
      const x = cw * i, on = hot(c, names[i]), top = y(v[i]), tall = h - foot - top, cut = lead && !i, mid = x + cw / 2;
      return box(x, top, cw, tall, cut ? 'rose' : on ? 'red' : 'sand', `${names[i]}|${num(v[i], u)}`)
        + (cut ? box(x, top, cw, y(v[1]) - top, 'red', `${names[0]}|${big} 앞섬`) + (y(v[1]) - top >= 24 ? text(mid, (top + y(v[1])) / 2, textWidth(big, 15, 800) < cw - 6 ? big : gap(+(v[0] - v[1]).toFixed(dp)), { size: 15, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' }) : text(mid, y(v[1]) + 13, big, { size: 13, weight: 800, at: 'middle', fill: K.red })) : '')
        + (i && !(lead && i === 1) && tall > 30 ? text(mid, top + 14, drop(i) ? say(-drop(i)) : '같음', { size: 12, weight: 600, at: 'middle', fill: on ? 'var(--sc-on-red)' : K.sub }) : '')
        + text(mid, top - 13, say(v[i]), { size: i ? 15 : 17, weight: 800, at: 'middle' })
        + text(mid, h - foot + 19, wrap(names[i], cw - 6, 13, 700, 2), { size: 13, weight: on ? 800 : 600, at: 'middle' });
    }).join('') + `<path d="M0 ${(h - foot).toFixed(1)}${v.map((q, i) => `V${y(q).toFixed(1)}H${(cw * (i + 1)).toFixed(1)}`).join('')}V${(h - foot).toFixed(1)}" fill="none" stroke="${K.ink}" stroke-width="2.5" pointer-events="none"/>` + line(0, h - foot, w, h - foot, K.ink, 2.5);
  }
  const left = Math.max(...names.map(s => textWidth(s, 13, 700))) + 12, right = Math.max(...v.map(q => textWidth(say(q, u), 13, 800))) + 10;
  if (left > w * .34) return null;
  if (!lead) redKey(c, stars.map(r => r[e.value]), v, null, '');
  c.key(['note', `막대 안의 숫자는 바로 위 순위와의 차이${u.trim() ? `(${u.trim()})` : ''}. 1위는 2위보다 앞선 몫`]);
  c.room(8 + n * 34);
  const x = scale(0, v[0], left, w - right), step = (h - 8) / n;
  return rows.map((r, i) => {
    const t = 4 + step * i, on = hot(c, names[i]), end = x(v[i]), cut = lead && !i, W = end - x(v[1]);
    return box(left, t, end - left, step, cut ? 'rose' : on ? 'red' : 'sand', `${names[i]}|${num(v[i], u)}`)
      + (cut ? box(x(v[1]), t, W, step, 'red', `${names[0]}|${big} 앞섬`) + [big, gap(+(v[0] - v[1]).toFixed(dp))].filter(s => textWidth(s, 13, 800) < W - 6).slice(0, 1).map(s => text(x(v[1]) + W / 2, t + step / 2, s, { size: 13, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' })).join('') : '')
      + (i && !(lead && i === 1) && end - left > 44 ? text(end - 6, t + step / 2, drop(i) ? say(-drop(i)) : '같음', { size: 12, weight: 600, at: 'end', fill: on ? 'var(--sc-on-red)' : K.sub }) : '')
      + text(left - 8, t + step / 2, names[i], { size: 13, weight: on ? 800 : 600, at: 'end' }) + text(end + 7, t + step / 2, say(v[i], u), { size: 13, weight: 800 });
  }).join('') + `<path d="M${left.toFixed(1)} 4${v.map((q, i) => `H${x(q).toFixed(1)}V${(4 + step * (i + 1)).toFixed(1)}`).join('')}H${left.toFixed(1)}" fill="none" stroke="${K.ink}" stroke-width="2" pointer-events="none"/>` + line(left, 4, left, 4 + step * n, K.ink, 2.5);
}

export function barRows(c) {
  const { w, h, e, u } = c, rows = [...c.rows.filter(r => !other(r[c.e.label])), ...c.rows.filter(r => other(r[c.e.label]))], val = r => r[e.value], names = rows.map(r => r[e.label]), d = places(rows.map(val)), say = v => num(v, u, d, d === 1), { goal, name: aim } = goalOf(c), top = goal == null ? 0 : 26, stars = rows.filter(r => hot(c, r[e.label]));
  // 기준선이 있으면 강조한 막대의 값 옆에 기준과의 차이를 적는다
  const tag = r => say(val(r)) + (goal != null && w >= 480 && val(r) != null && hot(c, r[e.label]) ? ` (${gap(+(val(r) - goal).toFixed(d || 1), u)})` : '');
  const cap = Math.min(w * .34, Math.max(...names.map(n => textWidth(n, 14, 700))) + 14), above = stacks(names, cap, w), left = above ? 2 : cap, right = Math.max(...rows.map(r => textWidth(tag(r), 14, 800))) + 14;
  if (w < 480) c.room((top ? 4 : 26) + top + rows.length * (above ? 44 : names.some(n => wrap(n, cap - 12, 14, 700).length > 1) ? 38 : 24));
  const ends = r => [e.low, e.high].map(k => k == null ? null : r[k]), ranged = r => val(r) != null && ends(r).every(v => v != null), edge = rows.filter(ranged).flatMap(ends);
  if (edge.length) c.key(['line-ink', c.o.rangeLabel ?? '95% 범위']);
  const lo = Math.min(0, ...rows.map(val), ...edge, goal ?? 0), hi = Math.max(0, ...rows.map(val), ...edge, c.o.max ?? 0, goal ?? 0), room = lo < 0 ? right : 0;
  const x = scale(lo, hi, left + room, w - right), step = (h - (top ? 4 : 26) - top) / rows.length, bh = above ? Math.min(20, step * (step < 32 ? .3 : .4)) : Math.min(34, step * .64), mid = i => top + step * (i + .5) + (above ? step / 2 - bh / 2 - 3 : 0), marks = ticks(lo, hi, w < 480 ? 4 : 7), size = step < 17 ? 12 : 14;
  // 1위에서 2위를 넘는 만큼만 빨갛게 남긴다
  const a = val(rows[0]), b = Math.max(...rows.slice(1).filter(r => !other(r[e.label]) && val(r) != null).map(val)), second = rows.findIndex((r, i) => i && !other(r[e.label]) && val(r) === b), lead = c.o.gap && goal == null && stars.length === 1 && !edge.length && second > 0 && hot(c, names[0]) && a > b && b >= 0 && x(a) - x(b) > 6;
  if (lead) c.key(['rose', `2위 ${names[second]}만큼`], ['red', `앞선 만큼 ${gap(a - b, u)}`]);
  // 큰 순서로 놓였을 때만 바로 위와의 차이를 잇는다
  const ranks = rows.filter(r => !other(r[e.label])).map(val), stair = goal == null && !edge.length && ranks.length > 2 && ranks.every((v, i) => v != null && v >= 0 && (!i || v <= ranks[i - 1])), up = i => stair && i && !other(names[i]) && !(lead && i === 1) ? val(rows[i - 1]) : null;
  if (stair) c.key(['hatch', '바로 위 순위까지 모자란 몫']);
  const under = r => goal != null && val(r) != null && val(r) < goal && !other(r[e.label]);
  if (goal != null) goalKey(c, rows.filter(r => !other(r[e.label])).map(val), goal, aim, !edge.length && rows.some(r => under(r) && val(r) >= 0));
  if (goal != null && marks.length > 1) c.key(['note', `막대의 한 칸은 ${num(marks[1] - marks[0], u)}`]);
  redKey(c, stars.map(val), rows.filter(r => !other(r[e.label])).map(val), goal, aim);
  let out = '';
  rows.forEach((r, i) => {
    const y = mid(i), v = val(r), on = hot(c, r[e.label]);
    if (above) out += text(6, y - bh / 2 - 9 - (step - bh > 38 ? (wrap(r[e.label], w - 8, 13, 700, 2).length - 1) * 8 : 0), wrap(r[e.label], w - 8, 13, 700, step - bh > 38 ? 2 : 1), { size: step < 32 ? 12 : 13, weight: on ? 800 : 600, halo: true });
    else out += text(left - 10, y, wrap(r[e.label], left - 12, size, 700, step < 34 ? 1 : 2), { size, weight: on ? 800 : 600, at: 'end' });
    if (v == null) { out += text(x(0) + 8, y, '자료 없음', { fill: K.sub }); return; }
    out += ruled(x, 0, v, y - bh / 2, bh, lead && !i ? 'rose' : on ? 'red' : v < 0 ? 'hatch' : 'sand', `${r[e.label]}|${num(v, u)}${ranged(r) ? ` (${num(ends(r)[0])}~${num(ends(r)[1], u)})` : ''}`, marks);
    let far = x(v);
    if (up(i) != null && up(i) > v) { const t = Math.max(5, bh * .28); out += box(far, y - t / 2, x(up(i)) - far, t, 'hatch', `${names[i - 1]}까지|${num(up(i) - v, u)}`); far = x(up(i)); }
    if (under(r) && v >= 0) { const t = Math.max(5, bh * .28); if (!edge.length) out += box(far, y - t / 2, x(goal) - far, t, 'hatch', `${aim}까지|${num(+(goal - v).toFixed(d || 1), u)}`); far = x(goal); }
    if (ranged(r)) { const [a, b] = ends(r).map(x), t = Math.min(8, bh / 3); far = v < 0 ? Math.min(a, far) : Math.max(b, far); out += line(a, y, b, y, K.paper, 5) + [a, b].map(p => line(p, y - t, p, y + t, K.paper, 5)).join('') + line(a, y, b, y, K.ink, 2) + [a, b].map(p => line(p, y - t, p, y + t, K.ink, 2)).join(''); }
    out += text(far + (v < 0 ? -8 : 8), y, tag(r), { size, weight: on ? 800 : 600, at: v < 0 ? 'end' : 'start' });
  });
  if (lead) {
    const t = gap(a - b, u), tw = textWidth(t, 14, 800), W = x(a) - x(b), y = mid(0), inside = tw + 12 < W;
    out += box(x(b), y - bh / 2, W, bh, 'red', `${names[0]}|${num(a - b, u)} 앞섬`) + (second === 1 ? line(x(b), y + bh / 2, x(b), mid(1) - bh / 2, K.red, 1.5, '3 3') : '') + (inside ? text(x(b) + W / 2, y, t, { size: 14, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' }) : '');
  }
  // 너무 짧아 묻히는 막대도 끝이 보이도록 바닥선을 먼저 긋는다
  return line(x(0) - 1, top, x(0) - 1, top + step * rows.length, K.ink, 2) + out + (goal == null ? '' : ruler(x(goal), top, x(goal), top + step * rows.length, `${aim} ${num(goal, u)}`, w)) + (marks.length > 1 && goal == null ? text(w, h - 7, `막대의 한 칸은 ${num(marks[1] - marks[0], u)}`, { size: 12, fill: K.sub, at: 'end' }) : '');
}

/** 좁은 화면에서 이름이 두 줄로도 안 들어가면 막대 위에 한 줄로 올린다 */
export function stacks(names, room, w) { return w < 480 && names.some(n => wrap(n, room - 12, 14, 700, 9).length > 2); }

/** 벽돌담. 한 단의 값이 정해져 있고, 단마다 이음매를 반 장씩 엇갈려 쌓는다. 끝 단은 남은 만큼만 잘라 그린다. */
export function wall(at, from, to, side, size, unit, tone, label, upright) {
  const lo = Math.min(from, to), hi = Math.max(from, to), pen = tone === 'red' ? K.paper : K.edge, first = Math.floor(lo / unit + 1e-9), last = Math.ceil(hi / unit - 1e-9);
  const body = upright ? box(side, Math.min(at(lo), at(hi)), size, Math.abs(at(hi) - at(lo)), tone, label) : box(Math.min(at(lo), at(hi)), side, Math.abs(at(hi) - at(lo)), size, tone, label);
  let d = '';
  for (let k = first; k < last; k++) {
    const a = at(Math.max(lo, k * unit)), b = at(Math.min(hi, (k + 1) * unit)), cuts = k % 2 ? [.25, .75] : [.5];
    if (Math.abs(b - a) > 3) d += cuts.map(q => upright ? `M${(side + size * q).toFixed(1)} ${a.toFixed(1)}V${b.toFixed(1)}` : `M${a.toFixed(1)} ${(side + size * q).toFixed(1)}H${b.toFixed(1)}`).join('');
    if (k > first) d += upright ? `M${side.toFixed(1)} ${a.toFixed(1)}h${size.toFixed(1)}` : `M${a.toFixed(1)} ${side.toFixed(1)}v${size.toFixed(1)}`;
  }
  return body + (d ? `<path pointer-events="none" d="${d}" stroke="${pen}" stroke-width="1" fill="none"/>` : '');
}

/** 계획과 실적처럼 짝을 이룬 두 값. 앞 계열은 빈 틀로 세우고 뒤 계열은 그 틀을 채우는 벽돌로 쌓는다. 틀을 넘친 벽돌과 못 채운 자리가 곧 차이다. */
export function framed(c, { xs, find, base, last, lit, strip, picks }) {
  const { w, h, u } = c, pairs = xs.map(x => ({ x, p: find(x, base) ?? null, v: find(x, last) ?? null, on: lit(x) })), all = pairs.flatMap(q => [q.p, q.v]).filter(v => v != null), lo = Math.min(0, ...all), hi = Math.max(0, ...all), gw = w / xs.length, wide = Math.max(...all.map(v => textWidth(num(v), 14, 800))), diff = c.o.diff !== false, flat = !strip && gw < wide + 8, dv = v => gap(v, u === '%' ? '%' : '');
  const unitFor = px => { const span = hi - lo || 1; for (let k = Math.max(3, Math.floor(px / 13)); k > 2; k--) { const t = ticks(lo, hi, k), s = t[1] - t[0]; if (s / span * px >= 11) return s; } return span; };
  const over = q => q.p == null || q.v == null ? false : q.p * q.v < 0 ? q.v > q.p : Math.abs(q.v) > Math.abs(q.p);
  const draw = (q, at, side, size, unit, upright) => {
    const say = `${q.x} ${last}|${num(q.v, u)}${q.p == null ? '' : `, ${base} ${num(q.p, u)}`}`, same = q.p != null && q.v != null && q.p * q.v >= 0, body = q.on ? 'rose' : 'sand', more = q.on ? 'red' : 'ink', pad = 5, a = at(0), b = at(q.p ?? 0), t0 = Math.min(a, b), len = Math.abs(a - b);
    let out = q.p == null ? '' : `<rect x="${(upright ? side : t0).toFixed(1)}" y="${(upright ? t0 : side).toFixed(1)}" width="${(upright ? size : len).toFixed(1)}" height="${(upright ? len : size).toFixed(1)}" fill="${K.paper}" stroke="${K.ink}" stroke-width="1.6"${tip(`${q.x} ${base}|${num(q.p, u)}`)}/>`;
    if (q.v != null && q.v !== 0) {
      const full = same && over(q);
      out += q.p == null || full || !same ? '' : (() => { const m = at(q.v), n = Math.abs(m - b); return n < 14 ? '' : `<rect x="${(upright ? side + pad : Math.min(m, b) + 2).toFixed(1)}" y="${(upright ? Math.min(m, b) + 2 : side + pad).toFixed(1)}" width="${(upright ? size - pad * 2 : n - 4).toFixed(1)}" height="${(upright ? n - 4 : size - pad * 2).toFixed(1)}" fill="none" stroke="${q.on ? K.red : K.edge}" stroke-width="${q.on ? 2 : 1.3}" stroke-dasharray="4 3" pointer-events="none"/>`; })();
      out += wall(at, 0, full ? q.p : q.v, side + pad, size - pad * 2, unit, same || q.p == null ? body : over(q) ? more : body, say, upright) + (full ? wall(at, q.p, q.v, side + pad, size - pad * 2, unit, more, say, upright) : '');
    }
    // 틀의 끝을 굵게 그어 계획의 자리를 못 박는다
    if (q.p) out += upright ? line(side - 5, b, side + size + 5, b, K.ink, 3) : line(b, side - 4, b, side + size + 4, K.ink, 3);
    return out;
  };
  const key = unit => c.key(['paper', `빈 틀은 ${base}`], ['sand', `벽돌은 ${last}. 한 단이 ${num(unit, u)}`], pairs.some(q => q.on) ? ['red', `${picks.length && pairs.filter(over).every(q => q.on) ? '틀을 넘친 몫' : '강조한 차이'}`] : pairs.some(over) && ['ink', '틀을 넘친 몫']);
  let out = '';
  if (flat) {
    const left = Math.min(w * .3, Math.max(...xs.map(n => textWidth(n, 13, 700))) + 12), room = wide + 12, tail = diff ? Math.max(...pairs.map(q => textWidth(dv(minus(q.v, q.p)), 13, 800))) + 14 : 0, x = scale(lo, hi, left + (lo < 0 ? room : 0), w - room - tail), step = h / xs.length, size = Math.min(34, step - 8), unit = unitFor(Math.abs(x(hi) - x(lo)));
    c.room(xs.length * 34); key(unit);
    if (diff) c.key(['note', `오른쪽 끝은 ${last}에서 ${josa(base, '을', '를')} 뺀 값`]);
    pairs.forEach((q, i) => {
      const y = step * (i + .5), d = minus(q.v, q.p), far = Math.max(q.v ?? 0, q.p ?? 0, 0);
      out += (i ? line(0, step * i, w, step * i, K.cross) : '') + text(left - 8, y, wrap(q.x, left - 10, 13, 700), { weight: hot(c, q.x) ? 800 : 600, at: 'end' }) + draw(q, x, y - size / 2, size, unit, false) + text(q.v == null ? x(far) + 8 : q.v < 0 && far === 0 ? x(Math.min(q.v, q.p ?? 0)) - 8 : x(far) + 8, y, q.v == null ? '자료 없음' : num(q.v), { size: q.v == null ? 12 : 13, weight: q.v == null ? 500 : 800, at: q.v < 0 && far === 0 ? 'end' : 'start', fill: q.v == null ? K.sub : K.ink });
      if (diff && d != null) out += text(w, y, dv(d), { weight: 800, at: 'end', fill: q.on ? K.red : K.sub });
    });
    return out + line(x(0), 0, x(0), h, K.ink, 2);
  }
  const fs = Math.max(...xs.map(x => textWidth(x, 14, 700))) > gw - 6 ? 12 : 14, tight = xs.some(x => String(x).split(' ').some(q => textWidth(q, fs, 700) > gw - 4)), lines = xs.map(x => wrap(tight ? shortDate(x, true) : x, gw - 4, fs, 700, 3)), foot = Math.max(...lines.map(l => l.length)) * fs * 1.25 + (diff ? 30 : 0);
  if (strip) { c.room(strip + foot + 190); out += rateStrip(c, xs, gw, 0, strip); }
  const y = scale(lo, hi, h - 12 - foot - (lo < 0 ? 34 : 0), strip + (c.o.flag ? 46 : 42)), size = Math.max(22, Math.min(104, gw * .66)), unit = unitFor(Math.abs(y(hi) - y(lo))), named = Math.max(...pairs.map(q => textWidth(`${base} ${num(q.p)}`, 12, 500))) < gw - 4;
  key(unit);
  if (!named) c.key(['note', `작은 숫자는 ${base}`]);
  if (diff) c.key(['note', `맨 아래는 ${last}에서 ${josa(base, '을', '를')} 뺀 값`]);
  pairs.forEach((q, i) => {
    const mid = gw * (i + .5), top = y(Math.max(0, q.p ?? 0, q.v ?? 0)), low = y(Math.min(0, q.p ?? 0, q.v ?? 0)), under = Math.max(q.p ?? 0, q.v ?? 0) <= 0 && Math.min(q.p ?? 0, q.v ?? 0) < 0, d = minus(q.v, q.p), plan = q.p == null ? '' : `${named ? `${base} ` : ''}${num(q.p)}`;
    out += draw(q, y, mid - size / 2, size, unit, true);
    if (q.on && c.o.flag && !under) out += flag(mid, top, c.o.flag, w, { pole: 8 }) + (plan ? plate(mid, y(Math.max(0, q.p)) + 16, plan, { size: 12, at: 'middle' }) : '');
    else out += text(mid, under ? low + 13 : top - (plan ? 28 : 13), q.v == null ? (gw < 60 ? '없음' : '자료 없음') : num(q.v), { size: q.v == null || wide > gw - 4 ? 12 : 15, weight: q.v == null ? 500 : 800, at: 'middle', fill: q.v == null ? K.sub : K.ink }) + (plan ? text(mid, under ? low + 28 : top - 12, plan, { size: 12, at: 'middle', fill: K.sub }) : '');
    out += text(mid, h - 2 - foot + lines[i].length * fs * .625, lines[i], { size: fs, weight: hot(c, q.x) ? 800 : 600, at: 'middle' });
    if (diff) out += box(gw * i + 3, h - 25, gw - 6, 24, q.on && d != null && (picks.length || d > 0) ? 'red' : 'paper') + text(mid, h - 12.5, d == null ? (gw < 60 ? '없음' : '자료 없음') : dv(d), { size: gw < 60 ? 12 : 14, weight: 800, at: 'middle', fill: q.on && d != null && (picks.length || d > 0) ? 'var(--sc-on-red)' : K.ink });
  });
  return out + line(0, y(0), w, y(0), K.ink, 2);
}

/** 묶은 막대. 계열이 둘이면 빈 틀과 벽돌로, 셋 이상이면 나란한 막대로 그린다. 좁은 화면에 막대가 많으면 가로로 눕힌다. */
export function groupedBar(c) {
  const { w, h, rows, e, u } = c, xs = uniq(rows.map(r => r[e.x])), ss = e.series ? uniq(rows.map(r => r[e.series])) : [e.y], picks = xs.filter(x => hot(c, x)), star = ss.find(s => hot(c, s)), last = star ?? ss.at(-1), lit = x => picks.length ? hot(c, x) : star != null;
  skipped(c, timeAxis(xs).gone, '막대에 넣지 않음');
  const find = (x, s) => rows.find(r => r[e.x] === x && (!e.series || r[e.series] === s))?.[e.y];
  if (ss.length === 2) return framed(c, { xs, find, base: ss.find(s => s !== last), last, lit, picks, strip: e.rate ? Math.min(84, h * .28) : 0 });
  const all = rows.map(r => r[e.y]).filter(v => v != null), lo = Math.min(0, ...all), hi = Math.max(0, ...all), marks = ticks(lo, hi, 5);
  const tone = s => s === last ? 'sand' : ['hatch', 'ink', 'paper'][ss.indexOf(s) % 3], strip = e.rate ? Math.min(84, h * .28) : 0;
  c.key(...(e.series || c.o.highlight != null ? ss.filter(s => picks.length || s !== star).map(s => [tone(s), s]) : []), c.o.highlight != null && ['red', `${picks.join(', ')} ${last}`.trim()], ss.length > 4 && ['none', '계열이 4개를 넘어 무늬가 되풀이됨']);
  let out = '';
  const wide = Math.max(...all.map(v => textWidth(num(v), 14, 800))), gw = w / xs.length;
  if (!strip && gw * .78 / ss.length < wide * .87 + 5) {
    const left = Math.min(w * .3, Math.max(...xs.map(n => textWidth(n, 13, 700))) + 12), room = wide + 12, x = scale(lo, hi, left + (lo < 0 ? room : 0), w - room), step = h / xs.length, bh = (step - 8) / ss.length;
    xs.forEach((n, i) => {
      const top = step * i + 4;
      out += text(left - 8, top + (step - 8) / 2, wrap(n, left - 10, 13, 700), { weight: hot(c, n) ? 800 : 600, at: 'end' });
      ss.forEach((s, k) => {
        const v = find(n, s), y = top + bh * (k + .5), on = s === last && lit(n);
        if (v == null) { out += bh > 11 ? text(x(0) + 6, y, '자료 없음', { size: 12, fill: K.sub }) : ''; return; }
        out += ruled(x, 0, v, y - bh * .42, bh * .84, on ? 'red' : tone(s), `${n} ${s}|${num(v, u)}`, marks) + (bh > 11 || s === last ? text(x(v) + (v < 0 ? -6 : 6), y, num(v), { size: 12, weight: s === last ? 800 : 500, at: v < 0 ? 'end' : 'start', fill: s === last ? K.ink : K.sub }) : '');
      });
      if (i) out += line(0, step * i, w, step * i, K.cross);
    });
    return out + line(x(0), 0, x(0), h, K.ink, 2);
  }
  const fs = Math.max(...xs.map(x => textWidth(x, 14, 700))) > gw - 6 ? 12 : 14, tight = xs.some(x => String(x).split(' ').some(q => textWidth(q, fs, 700) > gw - 4)), lines = xs.map(x => wrap(tight ? shortDate(x, true) : x, gw - 4, fs, 700, 3)), foot = Math.max(...lines.map(l => l.length)) * fs * 1.25;
  if (strip) c.room(strip + foot + 190);
  const y = scale(lo, hi, h - 12 - foot - (lo < 0 ? 18 : 0), strip + (c.o.flag ? 46 : 26)), bw = Math.min(64, gw * .78 / ss.length), size = wide > bw - 2 ? 12 : 14;
  if (strip) out += rateStrip(c, xs, gw, 0, strip);
  xs.forEach((x, i) => {
    const mid = gw * (i + .5);
    ss.forEach((s, k) => {
      const v = find(x, s), bx = mid + (k - ss.length / 2) * bw, on = s === last && lit(x);
      if (v == null) { out += text(bx + bw / 2, y(0) - 18, bw < 56 ? ['자료', '없음'] : '자료 없음', { size: 12, at: 'middle', fill: K.sub }); return; }
      out += ruled(y, 0, v, bx + 2, bw - 4, on ? 'red' : tone(s), `${x} ${s}|${num(v, u)}`, marks, true);
      out += on && c.o.flag ? flag(bx + bw / 2, y(v), c.o.flag, w, { pole: 8 }) : text(bx + bw / 2, y(v) + (v < 0 ? 12 : -12), num(v), { size, weight: s === last ? 800 : 500, at: 'middle', fill: s === last ? K.ink : K.sub });
    });
    out += text(mid, h - 2 - foot + lines[i].length * fs * .625, lines[i], { size: fs, weight: hot(c, x) ? 800 : 600, at: 'middle' });
  });
  return out + line(0, y(0), w, y(0), K.ink, 2);
}

/** 처음과 마지막 사이에 늘고 준 몫을 막대에서 떼어 0에서 다시 세운다. 넓으면 오른쪽에 세로로, 좁으면 아래에 가로로 놓는다. */
export function growth(c, { moves, ends, tone, x0, y0, w, h }) {
  const v = moves.map(m => m.v), lo = Math.min(0, ...v), hi = Math.max(0, ...v), marks = ticks(lo, hi, 6), big = [...moves].sort((a, b) => b.v - a.v)[0], word = lo < 0 ? hi > 0 ? '늘고 준 몫' : '줄어든 몫' : '늘어난 몫', paint = m => m.on ? 'red' : tone[m.s], tip2 = m => `${m.s}|${ends[0]}에서 ${ends[1]} 사이 ${gap(m.v, c.u)}`;
  if (c.w < 480) {
    const left = Math.max(...moves.map(m => textWidth(m.s, 13, 700))) + 10, vw = Math.max(...moves.map(m => textWidth(gap(m.v), 13, 800))) + 10, x = scale(lo, hi || 1, x0 + left + (lo < 0 ? vw : 0), x0 + w - vw);
    return { svg: text(x0, y0 + 9, `${ends[0]}에서 ${ends[1]} 사이 ${word}(눈금은 따로)`, { weight: 700 }) + moves.map((m, i) => { const y = y0 + 34 + i * 24; return text(x0, y, m.s, { weight: m.on ? 800 : 600 }) + (m.v ? ruled(x, 0, m.v, y - 8, 16, paint(m), tip2(m), marks) : '') + text(x(m.v) + (m.v < 0 ? -6 : 6), y, gap(m.v), { weight: 800, at: m.v < 0 ? 'end' : 'start', fill: m.on ? K.red : K.ink }); }).join('') + line(x(0), y0 + 22, x(0), y0 + 22 + moves.length * 24, K.ink, 2) };
  }
  const slot = w / moves.length, bw = Math.min(52, slot - 12), low = h - 30, y = scale(lo, hi || 1, low - (lo < 0 ? 20 : 0), y0 + 62), names = moves.map(m => wrap(m.s, slot - 4, 12, 700, 1)), star = moves.findIndex(m => m.on), X = i => x0 + slot * (i + .5);
  return { svg: text(x0, y0 + 14, [`${shortDate(ends[0])}에서 ${shortDate(ends[1])} 사이`, `${word}, 눈금은 따로`], { weight: 700 }) + moves.map((m, i) => (m.v ? ruled(y, 0, m.v, X(i) - bw / 2, bw, paint(m), tip2(m), marks, true) : '') + text(X(i), y(m.v) + (m.v < 0 ? 12 : -12), gap(m.v), { size: m === big ? 16 : 13, weight: 800, at: 'middle', fill: m.on ? K.red : K.ink }) + text(X(i), h - 11, names[i], { size: 12, weight: m.on ? 800 : 600, at: 'middle' })).join('') + line(x0, y(0), x0 + w, y(0), K.ink, 2), at: star < 0 ? null : [X(star) - bw / 2, y(moves[star].v), y(0)] };
}

/** 누적 막대. 늘어난 몫이 결론이면 대나무 마디로, 아니면 쌓은 기둥으로 그린다. */
export function stackedBar(c) { return joints(c) ?? piles(c); }

/** 대나무 마디. 첫 시점의 매출은 노란 선 왼쪽에, 그 뒤로 자란 몫은 오른쪽에 시점마다 한 마디씩 잇는다. 맨 아래에서 자란 몫만 한 줄로 모은다. */
export function joints(c) {
  const { w, h, rows, e, u } = c, xs = uniq(rows.map(r => r[e.x])), ss = uniq(rows.map(r => r[e.series])).sort((a, b) => hot(c, b) - hot(c, a)), find = (s, x) => rows.find(r => r[e.x] === x && r[e.series] === s)?.[e.y] ?? null, small = w < 480;
  if (!c.o.grow || xs.length < 3 || xs.length > 6 || ss.length < 2 || ss.length > 5 || !hot(c, ss[0]) || hot(c, ss[1]) || timeAxis(xs).gone.length || ss.some(s => xs.some((x, i) => find(s, x) == null || find(s, x) < (i ? find(s, xs[i - 1]) : 0)))) return null;
  const first = s => find(s, xs[0]), last = s => find(s, xs.at(-1)), up = s => +(last(s) - first(s)).toFixed(6), grown = total(ss.map(up)), sums = xs.map(x => total(ss.map(s => find(s, x)))), share = (s, i) => `${num(find(s, xs[i]) / sums[i] * 100, '%', 0)}`;
  if (!up(ss[0]) || !first(ss[0])) return null;
  const names = xs.map(x => shortDate(x)), tone = Object.fromEntries(ss.map((s, i) => [s, i ? ['hatch', 'sand', 'paper', 'ink'][i - 1] : 'red'])), cap = small ? 0 : Math.min(w * .2, Math.max(...ss.map(s => textWidth(s, 15, 800)), textWidth('늘어난 몫', 13, 700)) + 14), tail = small ? Math.max(...ss.map((s, i) => textWidth(gap(up(s)), i ? 13 : 16, 800)), textWidth(gap(grown), 14, 800)) + 12 : Math.max(...ss.map(s => textWidth(`${names.at(-1)} ${num(last(s), u)}(00%)`, 12, 600)), 60) + 14;
  const k = (w - cap - tail) / (Math.max(...ss.map(first)) + grown), X0 = cap + Math.max(...ss.map(first)) * k, top = small ? 24 : 42, step = (h - top) / (ss.length + 1), bh = small ? Math.min(28, step - 28) : Math.min(50, step * .6);
  if (small) c.room(top + (ss.length + 1) * 62);
  if (k * grown < 60 || bh < 14) return null;
  c.key(['red', `${ss[0]}`], ...ss.slice(1).map(s => [tone[s], s]), small && ['note', `${ss[0]} 마디는 차례로 ${xs.slice(1).map((x, j) => gap(+(find(ss[0], x) - find(ss[0], xs[j])).toFixed(6))).join(', ')}`], ['note', `합계는 ${xs.map((x, i) => `${names[i]} ${num(sums[i])}`).join(', ')}${u}`]);
  let out = text(X0 - 10, 9, `${names[0]} ${e.y}`, { weight: 700, at: 'end' }) + text(X0 + 10, 9, small ? '그 뒤로 늘어난 몫' : `${names[1]}부터 늘어난 몫`, { weight: 700 }), run = 0, knots = '';
  const rowY = i => top + step * i + (small ? 22 : (step - bh) / 2 + (i ? 0 : 4)), floor = rowY(ss.length), ends = [];
  ss.forEach((s, i) => {
    const y = rowY(i), a = X0 - first(s) * k, on = !i, base = `${num(first(s))}(${share(s, 0)})`;
    out += box(a, y, X0 - a, bh, on ? 'rose' : tone[s], `${s} ${names[0]}|${num(first(s), u)}`) + (textWidth(base, 13, 700) + 5 < X0 - a ? text((a + X0) / 2, y + bh / 2, base, { weight: on ? 800 : 600, at: 'middle', halo: tone[s] === 'hatch' }) : (c.key(['note', `${names[0]} ${s} ${base}`]), ''));
    let at = X0;
    xs.slice(1).forEach((x, j) => {
      const v = +(find(s, x) - find(s, xs[j])).toFixed(6), len = v * k; if (!v) return;
      out += box(at, y, len, bh, tone[s], `${s} ${names[j + 1]}에 늘어난 몫|${gap(v, u)}`) + (on && xs.slice(1).every((q, n) => { const t = find(s, q) - find(s, xs[n]); return !t || textWidth(gap(t), small ? 12 : 13, 800) + (small ? 1 : 7) < t * k; }) ? text(at + len / 2, y + bh / 2, gap(v), { size: small ? 12 : 13, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' }) : '') + (on && !small && xs.slice(1).every((q, n) => { const t = find(s, q) - find(s, xs[n]); return !t || textWidth(names[n + 1], 12, 600) + 6 < t * k; }) ? text(at + len / 2, y - 13, names[j + 1], { size: 12, weight: 600, at: 'middle', fill: K.sub }) : '');
      at += len;
      // 시점이 끝나는 자리마다 대나무처럼 마디를 두른다
      if (len > 14 || j === xs.length - 2) knots += `<rect x="${(at - 2).toFixed(1)}" y="${(y - 4).toFixed(1)}" width="4" height="${(bh + 8).toFixed(1)}" fill="${on ? K.red : K.ink}" stroke="${K.paper}" pointer-events="none"/>`;
    });
    const now = `${names.at(-1)} ${num(last(s), small ? '' : u)}(${share(s, xs.length - 1)})`;
    ends.push([at, at + 10 + Math.max(textWidth(now, 12, 600), 50), y + bh]);
    out += small ? text(0, y - 13, wrap(s, w * .4, 13, 800, 1), { weight: on ? 800 : 700 }) + text(w, y - 13, now, { size: 12, at: 'end', fill: K.sub }) + text(at + 7, y + bh / 2, gap(up(s)), { size: on ? 16 : 13, weight: 800, fill: on ? K.red : K.ink }) : text(0, y + bh / 2, wrap(s, cap - 10, 15, 800, 2), { size: 15, weight: on ? 800 : 600 }) + text(at + 10, y + bh / 2 - 9, gap(up(s)), { size: on ? 22 : 15, weight: 800, fill: on ? K.red : K.ink }) + text(at + 10, y + bh / 2 + (on ? 12 : 9), now, { size: 12, weight: 600, fill: K.sub });
    // 자란 몫만 떼어 맨 아래 한 줄에 모은다
    const len = up(s) * k, pct = `${num(up(s) / grown * 100, '%', 0)}`;
    if (len) out += box(X0 + run, floor, len, bh, tone[s], `${s}|${gap(up(s), u)}, 늘어난 몫의 ${pct}`) + (textWidth(pct, on ? 18 : 12, 800) + 6 < len ? text(X0 + run + len / 2, floor + bh / 2, pct, { size: on ? 18 : 12, weight: 800, at: 'middle', fill: on ? 'var(--sc-on-red)' : tone[s] === 'ink' ? K.paper : K.ink, halo: tone[s] === 'hatch' }) : '');
    run += len;
  });
  const cut = X0 + up(ss[0]) * k, clear = Math.max(ends[0][2], ...ends.slice(1).filter(p => cut > p[0] - 4 && cut < p[1] + 4).map(p => p[2]));
  out += (!small && floor - clear > 34 ? line(cut, clear + 6, cut, floor - 4, K.red, 1.5, '4 3') : '') + knots;
  out += small ? text(0, floor - 13, '늘어난 몫 모으기', { weight: 700 }) + text(X0 + run + 7, floor + bh / 2, gap(grown), { size: 14, weight: 800 }) : text(X0 - 12, floor + bh / 2, ['늘어난 몫만', '한 줄로 모으면'], { weight: 700, at: 'end' }) + text(X0 + run + 10, floor + bh / 2, gap(grown, u), { size: 17, weight: 800 });
  // 좁은 화면에서는 줄 위의 글자를 지나지 않게 막대에만 자를 댄다
  return out + (small ? Array.from({ length: ss.length + 1 }, (_, i) => ruler(X0, rowY(i) - 3, X0, rowY(i) + bh + 3, '')).join('') : ruler(X0, 20, X0, h, ''));
}

/** 쌓은 기둥. 결론 계열을 바닥에 깔아 기준선에서 바로 견준다. */
export function piles(c) {
  const { rows, e, u } = c, xs = uniq(rows.map(r => r[e.x]));
  skipped(c, timeAxis(xs).gone, '막대에 넣지 않음');
  parts(c, e.y, null, ', 그 막대의 합계는 확정 전');
  const ss = uniq(rows.map(r => r[e.series])).sort((a, b) => hot(c, b) - hot(c, a)), tone = tones(c, ss), stars = ss.filter(s => hot(c, s));
  // 강조가 둘이면 두 번째는 붉은 줄을 댄 옅은 면으로 갈라 놓는다
  stars.slice(1).forEach(s => { tone[s] = 'rose'; });
  const find = (x, s) => rows.find(r => r[e.x] === x && r[e.series] === s)?.[e.y] ?? null, sums = xs.map(x => total(ss.map(s => find(x, s))));
  // grow를 켜면 처음과 마지막 사이의 변화를 계열마다 떼어 옆 자에 다시 세운다
  const moves = c.o.grow && xs.length > 1 && ss.length > 1 ? ss.map(s => ({ s, on: hot(c, s), v: minus(find(xs.at(-1), s), find(xs[0], s)) })) : [], apart2 = moves.length > 0 && moves.length < 7 && moves.every(m => m.v != null) && moves.some(m => m.v), below = apart2 && c.w < 480, pw = apart2 && !below ? Math.min(230, Math.max(150, c.w * .3)) : 0, ph = below ? 34 + moves.length * 24 : 0, w = pw ? c.w - pw - 34 : c.w, h = c.h - ph;
  if (below) c.room(ph + 270);
  const y = scale(0, Math.max(...sums), h - 30, 26), gw = w / xs.length, bw = Math.min(96, gw * .6);
  // grow를 켜면 마지막 막대에서 첫 막대보다 늘어난 몫만 빨갛게 남긴다
  const ends = [xs[0], xs.at(-1)].map(x => find(x, ss[0])), more = c.o.grow && stars.length === 1 && hot(c, ss[0]) && xs.length > 1 ? minus(ends[1], ends[0]) : null, grown = more > 0 && y(0) - y(more) > 22;
  if (grown || apart2) ss.filter(s => !hot(c, s)).forEach((s, k) => { tone[s] = ['hatch', 'sand', 'ink', 'paper'][k % 4]; });
  const panel = apart2 ? growth(c, { moves, ends: [xs[0], xs.at(-1)], tone, x0: below ? 0 : w + 34, y0: below ? h + 6 : 0, w: below ? c.w : pw, h: c.h }) : null;
  c.key(...ss.map(s => [grown && s === ss[0] ? 'rose' : tone[s], s]), grown && ['red', `${xs[0]}보다 늘어난 몫 ${gap(more, u)}`]);
  let out = '', prev = null;
  const tight = xs.some(x => textWidth(x, 14, 600) > gw - 4), mute = ss.filter((s, k) => k && xs.some(x => { const v = find(x, s); return v && y(0) - y(v) <= 13 && gw - bw <= textWidth(num(v), 12, 500) + 8; }));
  if (mute.length) c.key(['note', `${mute.join(', ')} 숫자는 칸이 얇아 막대를 누르면 보임`]);
  xs.forEach((x, i) => {
    const bx = gw * (i + .5) - bw / 2, whole = ss.every(s => find(x, s) != null);
    let base = 0;
    const aside = [];
    ss.forEach((s, k) => {
      const v = find(x, s);
      if (v == null) { if (!k) prev = null; return; }
      const top = y(base + v), size = y(base) - top, share = whole && sums[i] ? `(${num(v / sums[i] * 100, '%', 0)})` : '';
      const cut = grown && !k && i === xs.length - 1, soft = grown && !k;
      out += box(bx, top, bw, size, soft ? 'rose' : tone[s], `${x} ${s}|${num(v, u)} ${share}`) + ((soft || tone[s] === 'rose') && size > 3 ? line(bx + 2.5, top + 1, bx + 2.5, top + size - 1, K.red, 5) : '') + (cut ? box(bx, top, bw, y(0) - y(more), 'red', `${s}|${xs[0]}보다 ${gap(more, u)}`) + text(bx + bw / 2, top + (y(0) - y(more)) / 2, [18, 14, 12].some(q => textWidth(gap(more), q, 800) < bw - 4) ? gap(more) : '', { size: [18, 14, 12].find(q => textWidth(gap(more), q, 800) < bw - 4) ?? 12, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' }) + line(gw / 2 + bw / 2, y(ends[0]), bx, y(ends[0]), K.red, 1.5, '4 3') + (gw - bw > textWidth(share || num(v), 12, 800) + 11 && size > 50 && y(0) - y(more) > 26 ? line(bx - 4, top, bx - 4, y(ends[0]) - 4, K.ink, 1.4) + text(bx - 8, (top + y(ends[0])) / 2, share ? [num(v), share] : num(v), { size: share ? 12 : 13, weight: 800, at: 'end' }) : (c.key(['note', `${x} ${s} ${num(v, u)}${share && ` ${share}`}`]), '')) : '');
      if (mute.includes(s)) {} else if (size > 20) out += text(bx + bw / 2, soft && v >= ends[0] && y(0) - y(ends[0]) > 20 ? (y(ends[0]) + y(0)) / 2 : top + size / 2, cut && y(0) - y(ends[0]) > 20 ? num(ends[0]) : k || !share ? num(v) : bw < 84 && bw > textWidth(share, 12, 800) + 6 && (soft ? y(0) - y(ends[0]) : size) > 34 ? [num(v), share] : bw < 84 ? num(v) : `${num(v)} ${share}`, { size: w < 480 && !k ? 12 : 13, weight: k ? 500 : 800, at: 'middle', fill: soft ? K.ink : tone[s] === 'red' ? 'var(--sc-on-red)' : tone[s] === 'ink' ? K.paper : K.ink, halo: tone[s] === 'hatch' });
      else if (size > 13) out += text(bx + bw / 2, top + size / 2, num(v), { size: 12, at: 'middle', fill: tone[s] === 'red' && !soft ? 'var(--sc-on-red)' : tone[s] === 'ink' ? K.paper : K.ink, halo: tone[s] === 'hatch' });
      else if (v && (gw - bw) > textWidth(num(v), 12, 500) + 8) aside.push({ x: bx + bw + 4, y: top + size / 2, s: num(v) });
      if (!k) { if (prev && !grown) out += line(prev[0], prev[1], bx, top, K.red, 1.5, '4 3'); prev = [bx + bw, top]; }
      base += v;
    });
    out += spread(aside, 14, 8, h - 38).map(p => text(p.x, p.y, p.s, { size: 12, halo: true })).join('');
    out += text(bx + bw / 2, base ? y(base) - 12 : h - 44, whole ? num(base, w < 480 ? '' : u) : base ? '합계 미정' : '자료 없음', { size: whole ? 14 : 12, weight: whole ? 800 : 600, at: 'middle', fill: whole ? K.ink : K.sub }) + text(bx + bw / 2, h - 11, wrap(tight ? shortDate(x, true) : x, gw + (tight ? 3 : -2), tight ? 12 : 14, 600, 1), { size: tight ? 12 : 14, weight: 600, at: 'middle' });
  });
  // 떼어 낸 자리와 다시 세운 자리를 점선으로 잇는다
  if (panel?.at && grown) { const bx = gw * (xs.length - .5) + bw / 2, [px, top, low] = panel.at; out += line(bx, y(ends[1]), px, top, K.red, 1.3, '4 3') + line(bx, y(ends[0]), px, low, K.red, 1.3, '4 3'); }
  return out + line(0, h - 30, w, h - 30, K.ink, 2) + (panel?.svg ?? '');
}

/** 나비형 막대. 가운데 이름을 두고 두 집단을 좌우로 펼친다. */
export function butterfly(c) {
  const { w, h, rows, e, u } = c, [a, b] = e.y, max = Math.max(...rows.flatMap(r => [r[a], r[b]]));
  if (rows.some(r => r[a] < 0 || r[b] < 0)) throw new Error('음수가 있어 이 차트로 그릴 수 없습니다. 묶은 막대 차트를 쓰세요.');
  const name = Math.max(...rows.map(r => textWidth(r[e.x], 14, 700))) + 22, focus = hot(c, a) ? a : b, slim = w < 520, inner = rows.length < 9 && rows.every(r => r[a] != null && r[b] != null && r[a] + r[b] > 0), pad = inner && !slim ? name : 0, mid = inner ? slim ? 88 : Math.min(170, w * .24) : name, side = pad + (w - pad - mid) / 2, room = Math.max(textWidth(num(max, u), 13, 700), slim ? 30 : 52) + 10;
  if (!inner && rows.every(r => r[a] != null && r[b] != null)) c.key(['note', `빨간 %는 ${focus} 비중`]);
  if (inner && slim) c.room(34 + rows.length * 62);
  const len = scale(0, max, 0, side - pad - room), step = (h - 34) / rows.length, bh = Math.min(48, step * (inner && slim ? .5 : .66)), marks = ticks(0, max, 4), xa = v => side - len(v), xb = v => side + mid + len(v);
  let out = text(side - 4, 10, a, { size: 14, weight: 800, at: 'end' }) + text(side + mid + 4, 10, b, { size: 14, weight: 800 });
  // 자리가 넉넉하면 가운데에 비중을 재는 자를 세워 줄마다 어디쯤인지 잇는다
  const px = p => side + 14 + (mid - 28) * p / 100, dots = inner ? rows.map((r, i) => [px(r[focus] / (r[a] + r[b]) * 100), 34 + step * (i + .5) + (slim ? 9 : 0), r[focus] / (r[a] + r[b]) * 100]) : [];
  if (inner) out += box(side, 26, mid, h - 26, 'paper') + text(side + mid / 2, 10, `${focus} 비중`, { weight: 700, at: 'middle', fill: K.sub }) + Array.from({ length: 11 }, (_, k) => line(px(k * 10), 26, px(k * 10), k % 5 ? 31 : 36, K.ink)).join('') + text(px(50), 44, '50%', { size: 12, at: 'middle', fill: K.sub }) + line(px(50), 53, px(50), h, K.edge, 1.2, '3 4') + trail(dots, K.red, 3);
  dots.forEach(([x, y, p]) => { const s = num(p, '%', 0), sw = textWidth(s, 13, 800), left = p > 50 || x + 14 + sw > px(50) && x - 15 - sw > side; out += `<rect x="${(x - 6).toFixed(1)}" y="${(y - 6).toFixed(1)}" width="12" height="12" fill="${K.red}"/>` + text(left ? x - 11 : x < px(50) && x + 14 + sw > px(50) ? px(50) + 6 : x + 11, y, s, { weight: 800, at: left ? 'end' : 'start', halo: true }); });
  rows.forEach((r, i) => {
    const y = 34 + step * (i + .5) + (inner && slim ? 9 : 0), sum = inner || r[a] == null || r[b] == null ? 0 : r[a] + r[b], share = v => sum ? num(v / sum * 100, '%', 0) : '';
    [[a, xa, 'end', -8], [b, xb, 'start', 8]].forEach(([s, x, at, d]) => {
      if (r[s] == null) { out += text(x(0) + d, y, '자료 없음', { at, fill: K.sub }); return; }
      out += ruled(x, 0, r[s], y - bh / 2, bh, hot(c, s) ? 'red' : 'sand', `${r[e.x]} ${s}|${num(r[s], u)}`, marks);
      out += text(x(r[s]) + d, y - (sum ? 8 : 0), num(r[s], u), { weight: 700, at }) + (sum ? text(x(r[s]) + d, y + 9, share(r[s]), { size: s === focus ? 14 : 12, weight: s === focus ? 800 : 500, at, fill: s === focus ? K.red : K.sub }) : '');
    });
    out += inner ? text(0, slim ? y - bh / 2 - 10 : y, r[e.x], { size: slim ? 13 : 14, weight: 700 }) : text(w / 2, y, r[e.x], { size: 14, weight: 700, at: 'middle' });
  });
  return out + line(side, 26, side, h, K.ink, 2) + line(side + mid, 26, side + mid, h, K.ink, 2);
}

/** 폭포. 늘린 요인과 줄인 요인을 두 줄로 맞대어 같은 길이만큼 지우고, 남은 몫만 처음 막대 끝에 옮겨 싣는다. 요인이 한쪽뿐이거나 중간 합계, 빈 값이 있으면 차례로 잇는 막대로 그린다. */
export function waterfall(c) { return cancelOut(c) ?? bridge(c); }

export function cancelOut(c) {
  const { w, h, rows, e, u } = c, sum = r => r[e.type] === 'total', a = rows[0], z = rows.at(-1), mid = rows.slice(1, -1);
  if (rows.length < 4 || !(a[e.value] > 0) || !sum(z) || mid.some(r => sum(r) || !r[e.value]) || mid.some(r => hot(c, r[e.label]))) return null;
  const net = +total(mid.map(r => r[e.value])).toFixed(6), end = a[e.value] + net, dp = Math.min(2, places(rows.map(r => r[e.value]))), ups = mid.filter(r => r[e.value] > 0), downs = mid.filter(r => r[e.value] < 0), big = l => [...l].sort((p, q) => Math.abs(q[e.value]) - Math.abs(p[e.value]));
  if (!ups.length || !downs.length || !net || end <= 0 || z[e.value] != null && Math.abs(z[e.value] - end) > 1.2 * 10 ** -dp) return null;
  const put = v => num(v, u, dp, true), U = total(ups.map(r => r[e.value])), D = -total(downs.map(r => r[e.value])), heads = [a[e.label], '늘린 요인', '줄인 요인', z[e.label]], narrow = w < 480, left = narrow ? 0 : Math.min(w * .2, Math.max(...heads.map(s => textWidth(s, 14, 800))) + 14);
  const x = scale(0, Math.max(a[e.value], end, U, D), left, w - textWidth(put(end), 14, 800) - 12), top = narrow ? 18 : 0;
  const tags = l => l.map(r => ({ r, l: [wrap(r[e.label], 104, 12, 700, 1)[0], gap(r[e.value])] })).map(p => ({ ...p, w: Math.max(textWidth(p.l[0], 12, 700), textWidth(p.l[1], 12, 800)) })), sets = [big(ups), big(downs)].map(tags);
  if (sets.some(l => total(l.map(p => p.w + 10)) > w - left)) return null;
  if (narrow) c.room(390);
  // 줄인 요인의 이름이 가로로 다 들어가면 옆으로, 아니면 아래로 이어 적는다. 둘 다 안 되면 남은 몫을 줄의 빈 끝에 둔다
  const up = net > 0, keep = Math.min(U, D), span = x(keep) - left, beside = total(sets[1].map(p => p.w + 8)) < span, rowsOf = up && !beside && sets[1].length < 5 && sets[1].every(p => textWidth(`${p.l[0]} ${p.l[1]}`, 12, 700) < span - 12), own = up && (beside || rowsOf);
  const lab = 40, low2 = rowsOf || narrow ? Math.max(40, downs.length * 16 + 8) : 40, bh = Math.min(38, (h - lab - low2 - top * 4 - 34) / 4), free = Math.max(0, h - bh * 4 - lab - low2 - top * 4), y0 = top, y1 = y0 + bh + free * .3 + top + lab, y2 = y1 + bh + 4 + top, y3 = h - bh - 2;
  const head = (s, y, on) => narrow ? text(6, y - 10, s, { size: 13, weight: on ? 800 : 700 }) : text(left - 10, y + bh / 2, wrap(s, left - 12, 14, 800, 1), { size: 14, weight: on ? 800 : 700, at: 'end' });
  const strip = (l, y, tone) => { let run = 0; return l.map(({ r }) => { const v = Math.abs(r[e.value]), s = box(x(run), y, x(v) - x(0), bh, tone, `${r[e.label]}|${gap(r[e.value], u)}`); run += v; return s; }).join(''); };
  // 요인의 이름은 줄 바깥에 적고, 좁은 칸에서는 이음선으로 잇는다
  const names = (l, y, below) => { if (below && rowsOf) return l.map((p, i) => text(left + 6, y + bh + 14 + i * 16, `${p.l[0]} ${p.l[1]}`, { size: 12, weight: 700 })).join(''); let run = 0; const at = l.map(p => { const v = Math.abs(p.r[e.value]), m = (x(run) + x(run + v)) / 2; run += v; return { ...p, x: m, own: m }; }); const edge = own && below ? x(keep) - 6 : w; return apart(at, left, edge, Math.max(8, Math.min(16, (edge - left - total(at.map(q => q.w))) / at.length))).map(p => (Math.abs(p.x - p.own) > p.w / 2 ? line(p.own, below ? y + bh : y, p.x, below ? y + bh + 7 : y - 6, K.edge, 1) : '') + text(p.x, below ? y + bh + 16 : y - 28, p.l[0], { size: 12, weight: 600, at: 'middle', halo: below }) + text(p.x, below ? y + bh + 31 : y - 14, p.l[1], { size: 12, weight: 800, at: 'middle' })).join(''); };
  const src = own ? y2 + bh + 6 : up ? y2 : y1, sh = own ? Math.min(28, low2 - 10) : bh, s0 = x(keep), s1 = x(keep + Math.abs(net)), t0 = x(Math.min(a[e.value], end)), t1 = x(Math.max(a[e.value], end)), low = src + sh, say = gap(net), left1 = `남은 몫 ${say}`, fits = q => q > textWidth(say, 14, 800) + 6;
  // 남은 몫이 옮겨 가는 길. 두 줄 사이를 지날 때는 이름을 피해 곧게 내려간다.
  const bend = up ? Math.min(y2 + bh + (rowsOf ? downs.length * 16 + 8 : 36), y3 - 24) : y2 + bh + 2, road = `<path d="M${s0.toFixed(1)} ${low.toFixed(1)}V${bend.toFixed(1)}C${s0.toFixed(1)} ${((bend + y3) / 2).toFixed(1)} ${t0.toFixed(1)} ${((bend + y3) / 2).toFixed(1)} ${t0.toFixed(1)} ${y3.toFixed(1)}H${t1.toFixed(1)}C${t1.toFixed(1)} ${((bend + y3) / 2).toFixed(1)} ${s1.toFixed(1)} ${((bend + y3) / 2).toFixed(1)} ${s1.toFixed(1)} ${bend.toFixed(1)}V${low.toFixed(1)}Z" fill="${K.rose}" pointer-events="none"/>`;
  c.key(['note', '늘린 몫과 줄인 몫은 같은 길이만큼 서로 지움'], ['red', `지우고 남은 몫 ${gap(net, u)}`]);
  return road + head(heads[0], y0) + box(x(0), y0, x(a[e.value]) - x(0), bh, 'ink', `${heads[0]}|${put(a[e.value])}`) + text(x(a[e.value]) + 8, y0 + bh / 2, put(a[e.value]), { size: 14, weight: 800 })
    + head(heads[1], y1 - (narrow ? 34 : 0)) + strip(sets[0], y1, 'sand') + names(sets[0], y1) + head(heads[2], y2) + strip(sets[1], y2, 'hatch') + (own ? line(s1, y1 + bh, s1, src, K.red, 1.2, '3 3') + line(s0, y2 + bh, s0, src, K.red, 1.2, '3 3') : '') + box(s0, src, s1 - s0, sh, 'red', `지우고 남은 몫|${gap(net, u)}`) + names(sets[1], y2, true)
    + text(s1 + 8, src + sh / 2, textWidth(left1, 14, 800) < w - s1 - 10 ? left1 : say, { size: 14, weight: 800, fill: K.red, halo: true })
    + head(heads[3], y3, true) + box(x(0), y3, t0 - x(0), bh, 'ink', `${heads[3]}|${put(end)}`) + (up ? box(t0, y3, t1 - t0, bh, 'red') : `<rect x="${t0.toFixed(1)}" y="${y3.toFixed(1)}" width="${(t1 - t0).toFixed(1)}" height="${bh.toFixed(1)}" fill="${K.paper}" stroke="${K.red}" stroke-width="1.5" stroke-dasharray="4 3"/>`) + (fits(t1 - t0) ? text((t0 + t1) / 2, y3 + bh / 2, say, { size: 14, weight: 800, at: 'middle', fill: up ? 'var(--sc-on-red)' : K.red }) : '')
    + text(t1 + 8, y3 + bh / 2, put(end), { size: 14, weight: 800, halo: true }) + line(x(0), y0, x(0), y3 + bh, K.ink, 2);
}

/** 폭포의 기본 꼴. 요인을 차례로 이어 붙인다. */
export function bridge(c) {
  const { w, h, rows, e, u } = c;
  let run = 0, open = false, miss = 0, vague = 0;
  if (w < 480) c.room(rows.length * (rows.some(r => wrap(r[e.label], w * .32 - 12, 14, 700).length > 1) ? 40 : 32));
  const dp = Math.min(2, places(rows.map(r => r[e.value]))), put = v => num(v, u, dp, true);
  const steps = rows.map((r, i) => {
    const sum = r[e.type] === 'total' || (i === 0 && r[e.type] == null), from = sum ? 0 : run, lost = !sum && r[e.value] == null;
    if (sum && r[e.value] != null) { if (i && !open && Math.abs(r[e.value] - run) > 1.2 * 10 ** -Math.max(...rows.map(q => q[e.value] == null ? 0 : precision(q[e.value])))) miss = r[e.value] - run; if (i && open && Math.abs(r[e.value] - run) > 10 ** -dp * .6) vague = r[e.value] - run; open = false; }
    if (lost) open = true;
    run = sum ? r[e.value] ?? run : run + (r[e.value] ?? 0);
    const v = sum ? run : r[e.value];
    return { name: r[e.label], sum, from, to: run, v, say: lost ? '자료 없음' : sum ? put(v) + (open ? ' (미확정)' : '') : (v > 0 ? '+' : '') + put(v) };
  });
  if (open) c.key(['none', '빈 요인이 있어 합계는 확정 전']);
  if (vague) c.key(['none', `빈 요인을 뺀 합은 마지막 값과 ${put(Math.abs(vague))} 다름`]);
  if (miss) c.key(['none', `요인의 합이 마지막 값과 ${num(Math.abs(miss), u)} 다름`]);
  const ends = steps.flatMap(s => [s.from, s.to]), lo = Math.min(0, ...ends), hi = Math.max(0, ...ends);
  const left = Math.min(w * .32, Math.max(...steps.map(s => textWidth(s.name, 14, 700))) + 14), room = Math.max(...steps.map(s => textWidth(s.say, 14, 800))) + 12;
  const x = scale(lo, hi, left + (lo < 0 ? 10 : 0), w - room), step = h / rows.length, bh = Math.min(32, step * .66), marks = ticks(lo, hi, 6);
  const first = steps[0], tail = steps.at(-1), net = tail.sum && steps.length > 2 && hot(c, tail.name) && !open ? tail.to - first.to : 0, picks = steps.filter(s => !s.sum && hot(c, s.name));
  c.key(['ink', '시작과 끝'], ['sand', '늘린 요인'], ['hatch', '줄인 요인'], picks.length && ['red', picks.map(s => s.name).join(', ') + (picks.some(s => s.v < 0) ? '(흰 빗금은 감소)' : '')], net && [net > 0 || tail.to < 0 ? 'red' : 'line-red', `${first.name}보다 ${net > 0 ? '늘어난' : '줄어든'} 몫 ${gap(+net.toFixed(6), u)}`]);
  return (net ? line(x(first.to), step * .5 + bh / 2, x(first.to), step * (steps.length - .5) + bh / 2 + 5, K.red, 1.6, '4 3') : '') + steps.map((s, i) => {
    const y = step * (i + .5), on = hot(c, s.name), end = Math.max(x(s.from), x(s.to));
    return text(left - 10, y, wrap(s.name, left - 12, 14, 700), { size: 14, weight: on || s.sum ? 800 : 600, at: 'end' })
      + (s.v == null ? '' : ruled(x, s.from, s.to, y - bh / 2, bh, s.sum ? 'ink' : on ? 'red' : s.v < 0 ? 'hatch' : 'sand', `${s.name}|${s.say}`, marks) + (on && !s.sum && s.v < 0 ? slash(Math.min(x(s.from), x(s.to)), y - bh / 2, Math.abs(x(s.from) - x(s.to)), bh) : ''))
      // 시작 막대의 끝을 마지막 막대까지 내려 긋고, 넘치거나 모자란 만큼만 칠한다
      + (net && s === tail ? (() => {
        // 마지막 막대 안쪽은 칠하고, 비어 버린 쪽은 점선으로 남긴다
        const t = tail.to, f = first.to, ins = net > 0 ? [Math.max(0, f), t] : [Math.min(0, f), t], gone = net > 0 ? [f, Math.min(0, t)] : [f, Math.max(0, t)], has = ([a, b]) => net > 0 ? b > a + 1e-9 : b < a - 1e-9, say = gap(+net.toFixed(6)), tw = textWidth(say, 14, 800), wide = ([a, b]) => Math.abs(x(a) - x(b)), put = ([a, b], fill) => wide([a, b]) > tw + 6 ? text((x(a) + x(b)) / 2, y, say, { size: 14, weight: 800, at: 'middle', fill }) : '';
        const cell = ([a, b], style) => `<rect x="${Math.min(x(a), x(b)).toFixed(1)}" y="${(y - bh / 2).toFixed(1)}" width="${wide([a, b]).toFixed(1)}" height="${bh.toFixed(1)}" ${style} stroke="${K.red}" stroke-width="1.5"${tip(`${first.name}보다|${gap(+net.toFixed(6), u)}`)}/>`;
        return (has(ins) ? cell(ins, `fill="${K.red}"`) : '') + (has(gone) ? cell(gone, `fill="${K.paper}" stroke-dasharray="4 3"`) : '') + (has(gone) && (!has(ins) || wide(gone) > wide(ins)) ? put(gone, K.red) : has(ins) ? put(ins, 'var(--sc-on-red)') : '');
      })() : '')
      + text((p => net && i && p < x(first.to) + 4 && p + textWidth(s.say, 14, 800) > x(first.to) - 4 ? x(first.to) + 8 : p)(Math.max(end, net && s === tail ? x(first.to) : 0, end < x(0) && x(0) - end < 60 ? x(0) : 0) + 8), y, s.say, { size: 14, weight: on || s.sum ? 800 : 600, halo: true })
      + (i < steps.length - 1 ? line(x(s.to), y + (s.v == null ? 0 : bh / 2), x(s.to), y + step - bh / 2, K.ink, 1.2) : '');
  }).join('') + line(x(0), 0, x(0), h, K.ink, 2);
}

/** 파레토. 막대는 건수, 오른쪽 칸은 누적 비중이다. 기준을 넘긴 줄 아래에 노란 자를 긋는다. */
export function pareto(c) { return seesaw(c) ?? piled(c); }

/** 접시 저울. 큰 순서로 기준 비중을 넘길 때까지 왼쪽 접시에 쌓고 나머지를 모두 오른쪽에 쌓는다. 토막의 높이가 값이라 몇 개가 나머지 전부보다 얼마나 무거운지 보인다. */
export function seesaw(c) {
  const { w, h, e, u } = c, goal = c.o.threshold ?? 80, rows = c.rows.filter(r => r[e.value] > 0).sort((a, b) => other(a[e.label]) - other(b[e.label]) || b[e.value] - a[e.value]), all = total(rows.map(r => r[e.value]));
  if (rows.length < 4 || c.rows.some(r => r[e.value] < 0) || h < 200) return null;
  let run = 0; const n = rows.findIndex(r => (run += r[e.value]) / all * 100 >= goal - 1e-9) + 1, left = rows.slice(0, n), right = rows.slice(n);
  if (!n || n > 6 || !right.length || right.length > 12 || n > rows.length / 2 || left.some(r => other(r[e.label])) || run / all < .55) return null;
  parts(c, e.value, e.label);
  const small = w < 480, share = run / all * 100, tail = right.reduce((m, r) => [Math.max(m[0], textWidth(r[e.label], 13, 600)), Math.max(m[1], textWidth(num(r[e.value], u), 13, 700))], [0, 0]), lw = small ? w * .25 : Math.min(210, w * .27), rw = lw, lx = small ? 0 : w * .02, rx = small ? w * .33 : Math.max(w * .42, w - rw - 22 - tail[0] - 18 - tail[1] - 8), edge = small ? w : Math.min(w, rx + rw + 22 + tail[0] + 18 + tail[1]), top = 30, tilt = Math.min(small ? 40 : 58, h * .16), post = tilt * lw / 2 / (rx + rw / 2 - lx - lw / 2) + 9, foot = h - post - 22, k = (foot - top - 24) / run, Lb = foot, Rb = foot - tilt, cy = foot + post - tilt / 2;
  if (small) c.room(320);
  const least = 15, tag = (r, on) => `${num(r[e.value], u)}`;
  let y = Lb, before = 0, out = '';
  left.forEach((r, i) => {
    const t = r[e.value] * k, name = wrap(r[e.label], lw - (small ? 6 : 16), small ? 12 : 14, 800, t > 66 ? 2 : 1), one = `${name[0]} ${tag(r)}`, two = t > name.length * 18 + 24; y -= t; const G = Lb - goal / 100 * all * k, cut = G > y + 2 && G < y + t - 2, need = name.length * 18 + 22, mid = !cut ? y + t / 2 : y + t - G > need + 4 ? (G + 4 + y + t) / 2 : G - y > need + 4 ? (G - 4 + y) / 2 : y + t / 2; before += r[e.value] / all * 100;
    out += box(lx, y, lw, t - 1.5, 'red', `${r[e.label]}|${num(r[e.value], u)} (${num(r[e.value] / all * 100, '%')})`) + (two ? text(lx + lw / 2, mid - 9, name, { size: small ? 12 : 14, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' }) + text(lx + lw / 2, mid + name.length * 9 + 1, tag(r), { size: small ? 13 : 14, weight: 700, at: 'middle', fill: 'var(--sc-on-red)' }) : t > 16 && textWidth(one, 13, 800) < lw - 8 ? text(lx + lw / 2, y + t / 2 - 1, one, { size: 13, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' }) : (c.key(['note', `${r[e.label]} ${tag(r)}`]), ''));
  });
  const roof = y;
  const markY = Lb - goal / 100 * all * k; // 기준 비중의 이름표가 제목과 겹치면 제목을 올린다
  out += text(lx, small ? Math.min(roof - 15, markY - 25) : roof - 15, `${n}개가 ${num(share, '%', share < goal + .5 && share > goal ? 1 : 0)}`, { size: 19, weight: 800, fill: K.red });
  // 오른쪽 접시의 토막은 왼쪽과 같은 자로 쌓고, 이름은 옆에 벌려 적는다
  let z = Rb; const seats = right.map(r => { const t = r[e.value] * k; z -= t; out += box(rx, z, rw, Math.max(.8, t - 1), 'sand', `${r[e.label]}|${num(r[e.value], u)} (${num(r[e.value] / all * 100, '%')})`); return { r, at: z + t / 2, y: z + t / 2 }; }), gapY = Math.min(19, (Rb - top - 50) / right.length);
  if (gapY < least - 1) return null;
  spread(seats, gapY, top + 46, Rb - 8);
  const nx = rx + rw + (small ? 12 : 22), peak = Math.min(z, seats.at(-1).y - 8);
  out += seats.map(s => line(rx + rw + 1, s.at, nx - 4, s.y, K.edge, 1) + text(nx, s.y, wrap(s.r[e.label], edge - nx - textWidth(tag(s.r), 13, 700) - 6, 13, 600, 1), { size: 13, weight: 600 }) + text(edge, s.y, tag(s.r), { size: 13, weight: 700, at: 'end' })).join('') + text(rx, peak - 17, `나머지 ${right.length}개가 ${num(100 - share, '%', share < goal + .5 && share > goal ? 1 : 0)}`, { size: small ? 13 : 15, weight: 800 });
  // 기운 저울대와 접시, 받침
  const lc = lx + lw / 2, rc = rx + rw / 2, mid = (lc + rc) / 2;
  out += line(lx - (small ? 0 : 10), Lb + 1.5, lx + lw + (small ? 4 : 10), Lb + 1.5, K.ink, 4) + line(rx - 10, Rb + 1.5, rx + rw + 10, Rb + 1.5, K.ink, 4) + line(lc, Lb + 3, lc, Lb + post, K.ink, 2) + line(rc, Rb + 3, rc, Rb + post, K.ink, 2) + line(lc, Lb + post, rc, Rb + post, K.ink, 4) + `<path d="M${mid.toFixed(1)} ${(cy + 2).toFixed(1)}l${Math.max(9, tilt * .35).toFixed(1)} ${(h - cy - 2).toFixed(1)}h-${(Math.max(9, tilt * .35) * 2).toFixed(1)}z" fill="${K.ink}"/>`;
  // 왼쪽 더미에서 기준 비중에 닿는 높이
  const g = Lb - goal / 100 * all * k, s = `${goal}%`, sw = textWidth(s, 12, 700) + 12, gx = lx + lw + (small ? 2 : 8);
  return out + (gx + sw < rx - 6 || g < peak - 30 ? line(lx - 4, g, gx, g, K.gold, 6) + line(lx - 4, g, gx, g, K.ink, 1.4) + `<rect x="${gx.toFixed(1)}" y="${(g - 10.5).toFixed(1)}" width="${sw.toFixed(1)}" height="21" fill="${K.gold}" stroke="${K.ink}"/>` + text(gx + sw / 2, g, s, { size: 12, weight: 700, at: 'middle', fill: 'var(--sc-on-gold)' }) : '');
}

/** 항목이 고르게 나뉘어 저울이 뜻이 없을 때. 큰 순서로 막대를 세우고 누적 비중을 옆에 적는다. */
export function piled(c) {
  const { w, h, e, u } = c, rows = parts(c, e.value, e.label).sort((a, b) => other(a[e.label]) - other(b[e.label]) || b[e.value] - a[e.value]), all = total(rows.map(r => r[e.value])), most = Math.max(...rows.map(r => r[e.value])), goal = c.o.threshold ?? 80;
  const left = Math.min(w * .3, Math.max(...rows.map(r => textWidth(r[e.label], 14, 700))) + 14), col = Math.min(150, w * .26), room = textWidth(num(most, u), 14, 700) + 22;
  if (rows.some(r => wrap(r[e.label], left - 12, 14, 700).length > 1)) c.room(26 + rows.length * 40);
  const x = scale(0, most, left, w - col - room), step = (h - 26) / rows.length, bh = Math.min(30, step * .64), marks = ticks(0, most, 5);
  let run = 0, cut = null, out = text(w - col, 8, '누적 비중', { size: 12, weight: 700, fill: K.sub }) + text(left, 8, e.value, { size: 12, weight: 700, fill: K.sub });
  rows.forEach((r, i) => {
    const y = 26 + step * (i + .5), before = run;
    run += r[e.value] / all * 100;
    const on = cut == null && !other(r[e.label]);
    if (cut == null && other(r[e.label])) c.key(['none', `${r[e.label]} ${num(r[e.value] / all * 100, '%', 0)}까지 더해야 ${goal}%에 닿음. 무엇이 들었는지 먼저 나누기`]);
    out += text(left - 10, y, wrap(r[e.label], left - 12, 14, 700), { size: 14, weight: on ? 800 : 600, at: 'end' })
      + ruled(x, 0, r[e.value], y - bh / 2, bh, on ? 'red' : 'sand', `${r[e.label]}|${num(r[e.value], u)} (${num(r[e.value] / all * 100, '%')})`, marks)
      + text(x(r[e.value]) + 8, y, num(r[e.value], u), { size: 14, weight: on ? 800 : 600 });
    const len = col - 50, cx = w - col;
    out += box(cx, y - 5, len, 10, 'paper') + box(cx, y - 5, len * before / 100, 10, on ? 'rose' : 'sand') + box(cx + len * before / 100, y - 5, len * (run - before) / 100, 10, on ? 'red' : 'hatch') + text(w, y, num(run, '%', run < goal - 1e-9 && Math.round(run) >= goal ? 1 : 0), { size: 14, weight: on ? 800 : 500, at: 'end' });
    if (cut == null && run >= goal - 1e-9) cut = 26 + step * (i + 1);
  });
  return out + line(left, 26, left, h, K.ink, 2) + (cut ? ruler(0, cut, w, cut, '') : '');
}

/** 롤리팝. 평균 자에서 좌우로 주판알을 꿴다. 알 하나의 크기가 정해져 있어 평균과의 차이를 세어 읽는다. */
export function lollipop(c) {
  const { w, h, rows, e, u } = c, vals = rows.map(r => r[e.value]).filter(v => v != null), { goal, name: aim } = goalOf(c), base = goal == null ? '평균' : aim, mean = goal != null ? goal : c.o.average === false || !vals.length ? null : total(vals) / vals.length, d = places(vals), snug = w < 480 && mean != null && vals.length > 1 && Math.min(...vals) >= 0 && vals.some(v => v !== mean), un = snug ? '' : u;
  const cap = Math.min(w * .32, Math.max(...rows.map(r => textWidth(r[e.label], 14, 700))) + 14), above = stacks(rows.map(r => r[e.label]), cap, w), left = above ? 8 : cap, room = Math.max(...rows.map(r => textWidth(num(r[e.value], un, d, d === 1), 14, 800))) + (snug ? 12 : 20);
  const top = mean == null ? 0 : 26, step = (h - top) / rows.length, from = mean ?? 0, longest = Math.max(...vals.map(v => Math.abs(v - from))), t = ticks(0, longest || 1, w < 480 ? 7 : 13), bead = t[1] - t[0] || longest, whole = s => Math.ceil(Math.max(0, ...vals.map(v => (v - from) * s)) / bead - 1e-9) * bead, x = snug ? scale(from - whole(-1), from + whole(1), left + 2, w - room - 2) : scale(Math.min(0, mean ?? 0, ...vals), Math.max(0, mean ?? 0, ...vals), left + (Math.min(...vals) < 0 ? 8 : 0), w - room - 8), r0 = Math.min(9, step * (snug ? .34 : .3), Math.max(5, Math.abs(x(bead) - x(0)) * .55));
  if (above || rows.some(r => wrap(r[e.label], left - 12, 14, 700).length > 1)) c.room(top + rows.length * 38);
  else if (w < 480) c.room(top + rows.length * 27);
  const fs = step < 18 ? 12 : 14;
  c.key(longest > 0 && ['bead', `알 하나가 ${num(bead, u)}${snug ? ', 덜 찬 알은 그만큼만' : ''}`], mean != null && goal == null && ['note', '평균보다 많으면 오른쪽, 적으면 왼쪽에 꿰었음']);
  if (goal != null) goalKey(c, vals, goal, aim, false);
  redKey(c, rows.filter(r => hot(c, r[e.label])).map(r => r[e.value]), vals, goal, aim);
  const beads = (v, y, tone, say) => { const n = Math.abs(v - from) / bead, way = v < from ? -1 : 1; return `<g${tip(say)}>` + Array.from({ length: Math.ceil(n - 1e-9) }, (_, k) => { const a = x(from + way * bead * k), b = x(from + way * bead * (k + 1)), z = x(from + way * bead * Math.min(n, k + 1)), wide = Math.abs(b - a), s = way * Math.min(4, wide * .3), g = way * Math.min(.6, wide * .1), tall = q => r0 * Math.min(1, Math.max(0, Math.min(Math.abs(q - a - g), Math.abs(b - g - q)) / Math.abs(s))), cut = [a + g, a + g + s, b - g - s, b - g].filter(q => (z - q) * way > .01).concat(k + 1 > n ? [z] : [b - g]).map(q => [q, tall(q)]); const ghost = snug && k + 1 > n + 1e-9 ? `<path d="${points([[a + g, y], [a + g + s, y - r0], [b - g - s, y - r0], [b - g, y], [b - g - s, y + r0], [a + g + s, y + r0]], true)}" fill="${K.paper}" stroke="${K.edge}" stroke-width="1"/>` : ''; return ghost + `<path d="${points([...cut.map(([q, r]) => [q, y - r]), ...[...cut].reverse().map(([q, r]) => [q, y + r])], true)}" fill="${K[tone]}" stroke="${tone === 'red' ? K.red : K.ink}" stroke-width="1"/>`; }).join('') + '</g>'; };
  return (mean == null ? '' : ruler(x(mean), top, x(mean), h, `${base} ${num(mean, u)}`, w)) + rows.map((r, i) => {
    const y = top + step * (i + .5) + (above ? step / 2 - 10 : 0), on = hot(c, r[e.label]), v = r[e.value], t0 = top + step * i, far = v == null || mean == null ? '' : gap(+(v - from).toFixed(d || 1), u), tw = textWidth(far, 13, 800), side = v < from ? -1 : 1, spot = v == null ? 0 : x(v) + side * 8, fits = side < 0 ? spot - tw > left : spot + tw < w - room + 6;
    return (above ? text(0, (t0 + y - 7) / 2 + 1, wrap(r[e.label], w, 13, 700, step > 52 ? 2 : 1), { weight: on ? 800 : 600, halo: true }) : text(left - 10, y, wrap(r[e.label], left - 12, fs, 700, step < 34 ? 1 : 2), { size: fs, weight: on ? 800 : 600, at: 'end' })) + line(left, y, w - room + 6, y, K.cross, 1.4)
      + (v == null ? '' : beads(v, y, on ? 'red' : v < from ? 'hatch' : 'sand', `${r[e.label]}|${num(v, u)}${far && `, ${base}보다 ${far}`}`) + (on && far && v !== from ? fits ? plate(spot, y, far, { weight: 800, at: side < 0 ? 'end' : 'start', fill: K.red }) : (c.key(['red', `${r[e.label]}, ${base}보다 ${far}`]), '') : ''))
      + text(w, y, num(v, un, d, d === 1), { size: v == null ? 12 : fs, weight: on ? 800 : 600, at: 'end', fill: v == null ? K.sub : K.ink });
  }).join('') + (above && !snug ? rows.map((_, i) => line(x(0), top + step * (i + 1) - 20, x(0), top + step * (i + 1) - 2, K.ink, mean == null ? 2 : 1)).join('') : snug ? '' : line(x(0), top, x(0), h, mean == null ? K.ink : K.edge, mean == null ? 2 : 1));
}

/** 덤벨. 처음 값에서 나중 값으로 화살표를 긋고, 옮겨 간 거리만 떼어 오른쪽 자에 0부터 다시 세운다. */
export function dumbbell(c) { return ramps(c) ?? dumbbellRows(c); }

/** 경사로. 폭이 모두 같으므로 가파를수록 많이 옮겨 간 것이다. 왼쪽 끝이 처음 값, 오른쪽 끝이 나중 값이다. */
export function ramps(c) {
  const { w, h, rows, e, u } = c, n = rows.length, cw = w / n, tall = w < 480, A = rows.map(r => r[e.start]), B = rows.map(r => r[e.end]), all = [...A, ...B], fs = tall ? 12.5 : 16, ns = tall ? 12 : 13, names = rows.map(r => r[e.label]);
  if (n < 2 || n > 8 || all.some(v => v == null) || Math.max(...all) === Math.min(...all)) return null;
  const dp = places(all), move = rows.map((_, i) => +(B[i] - A[i]).toFixed(dp)), say = v => num(v, '', dp, true), says = move.map(m => m ? gap(m, u) : '같음');
  const pad = tall ? 2 : Math.min(12, cw * .1), rw = cw - pad * 2;
  if (names.some(s => (l => l.length > 2 || l.some(q => textWidth(q, ns, 700) > cw - 1))(wrap(s, cw - 2, ns, 700, 9))) || says.some(s => textWidth(s, fs, 800) > cw - 1) || all.some(v => textWidth(say(v), 12, 700) > rw)) return null;
  if (tall) c.room(330);
  const y = scale(Math.min(...all), Math.max(...all), h - (tall ? 88 : 66), tall ? 30 : 44), F = tall ? 22 : 0, cut = ticks(0, Math.max(...move.map(Math.abs)), 8)[1], dense = Math.abs(y(cut) - y(0)) < 5;
  c.key(['note', '세로축은 0부터가 아님'], ['note', `왼쪽 끝이 ${e.start}, 오른쪽 끝이 ${e.end}`], !dense && ['note', `가로 금 한 칸이 ${num(cut, u === '%' ? '%p' : u)}`]);
  return line(0, h - 42 - F, w, h - 42 - F, K.cross) + rows.map((r, i) => {
    const x0 = cw * i + pad, x1 = x0 + rw, a = y(A[i]), b = y(B[i]), on = hot(c, names[i]), m = move[i], mid = cw * (i + .5), top = Math.min(a, b);
    const cuts = dense ? '' : Array.from({ length: Math.max(0, Math.ceil(Math.abs(m) / cut - 1e-9) - 1) }, (_, k) => { const t = (k + 1) * cut / Math.abs(m), Y = a + (b - a) * t; return m > 0 ? `M${(x0 + rw * t).toFixed(1)} ${Y.toFixed(1)}H${x1.toFixed(1)}` : `M${x0.toFixed(1)} ${Y.toFixed(1)}H${(x0 + rw * t).toFixed(1)}`; }).join('');
    // 내려간 항목은 빗금으로 칠해 오른 항목과 가른다
    const body = !m ? line(x0, a, x1, a, on ? K.red : K.ink, 4) : shape(m > 0 ? [[x0, a], [x1, b], [x1, a]] : [[x0, a], [x1, b], [x0, b]], on ? 'red' : m > 0 ? 'sand' : 'hatch', `${names[i]} ${say(A[i])}에서 ${say(B[i])}|${gap(m, u)}`) + (cuts ? `<path d="${cuts}" stroke="${K.paper}" stroke-width="1.6" pointer-events="none"/>` : '') + line(x0, a, x1, b, on ? K.red : K.ink, on ? 4 : 2.5);
    return body + line(m >= 0 ? x1 : x0, Math.max(a, b), m >= 0 ? x1 : x0, h - 42 - F, K.cross, 1, '2 4')
      + text(x0, a + (m >= 0 ? 12 : -11), say(A[i]), { size: 12, weight: 600, fill: K.sub, halo: true }) + (m ? text(x1, b + (m > 0 ? -11 : 12), say(B[i]), { size: 12, weight: 700, at: 'end', halo: true }) : '')
      + text(mid, tall ? h - 7 : top - 30, says[i], { size: fs, weight: 800, at: 'middle', fill: on ? K.red : K.ink, halo: true })
      + text(mid, h - 20 - F, tall && names.every(s => s.split(' ').length === 2) ? names[i].split(' ') : wrap(names[i], cw - 2, ns, 700, 2), { size: ns, weight: on ? 800 : 600, at: 'middle' });
  }).join('');
}

export function dumbbellRows(c) {
  const { w, h, rows, e, u } = c, [a, b] = [e.start, e.end], left = Math.min(w * .28, Math.max(...rows.map(r => textWidth(r[e.label], 14, 700))) + 16), side = w >= 480, col = side ? Math.min(196, Math.max(150, w * .3)) : 82, moves = rows.map(r => minus(r[b], r[a]) ?? 0), m0 = Math.min(0, ...moves), m1 = Math.max(0, ...moves), near0 = Math.max(...moves.map(v => textWidth(gap(v, u), 14, 800))) + 12, mx = scale(m0, m1 || (m0 ? 0 : 1), w - col + (side ? m0 < 0 ? near0 : 10 : 2), w - (side ? m1 > 0 || !m0 ? near0 : 8 : 2));
  const all = rows.flatMap(r => [r[a], r[b]]).filter(v => v != null), pad = (Math.max(...all) - Math.min(...all)) * .1 || 1, x = scale(Math.min(...all) - pad, Math.max(...all) + pad, left + 12, w - col - 18), step = (h - 36) / rows.length;
  if (w < 480) c.room(36 + rows.length * 42);
  const marks = ticks(Math.min(...all) - pad, Math.max(...all) + pad, w < 480 ? 3 : 5), dp = places(all), notch = ticks(0, Math.max(...rows.map(r => Math.abs(minus(r[b], r[a]) ?? 0))), 8)[1], span = Math.abs(x(notch) - x(0));
  c.key(['paper', a], ['arrow', b], span > 5 && ['note', `선의 눈금 한 칸은 ${num(notch, u === '%' ? '%p' : u)}`]);
  let out = crosses(marks.map(x), rows.map((_, i) => 6 + step * (i + 1))) + tickText(marks, x, h - 10, m => num(m, u), w - col);
  rows.forEach((r, i) => {
    const y = 6 + step * (i + .5), on = hot(c, r[e.label]), color = on ? K.red : K.ink, [p, q] = [r[a], r[b]], move = minus(q, p), d = Math.sign(move) || 1;
    out += text(left - 10, y, wrap(r[e.label], left - 12, 14, 700), { size: 14, weight: on ? 800 : 600, at: 'end' });
    if (move != null) out += line(x(p), y, x(q) - d * Math.min(12, Math.abs(x(q) - x(p))), y, color, on ? 4 : 2);
    if (move && span > 5) for (let k = 1; k * span < Math.abs(x(q) - x(p)) - 6; k++) if (k * span > 9) out += line(x(p) + d * k * span, y - (k % 5 ? 5 : 8), x(p) + d * k * span, y + (k % 5 ? 5 : 8), color, on ? 2 : 1.4);
    // 두 값이 바짝 붙으면 네모와 화살촉을 함께 줄여 서로 덮지 않게 한다
    const far = p != null && move ? Math.abs(x(p) - x(q)) : 99, half = far < 20 ? Math.max(3, Math.min(5, far * .4)) : 7, tipLong = far < 20 ? Math.max(7, far - half + 1) : 16, tipHigh = far < 20 ? 7 : 9, ahead = 0;
    if (p != null) out += `<rect x="${(x(p) - half - (far < 20 ? d * 2 : 0)).toFixed(1)}" y="${y - half}" width="${half * 2}" height="${half * 2}" fill="${K.paper}" stroke="${color}" stroke-width="2"${tip(`${r[e.label]} ${a}|${num(p, u)}`)}/>`;
    if (q != null) out += move ? `<path d="${points([[x(q) + d * ahead, y], [x(q) + d * (ahead - tipLong), y - tipHigh], [x(q) + d * (ahead - tipLong), y + tipHigh]], true)}" fill="${color}"${tip(`${r[e.label]} ${b}|${num(q, u)}`)}/>` : `<rect x="${(x(q) - 4).toFixed(1)}" y="${y - 4}" width="8" height="8" fill="${color}"${tip(`${r[e.label]} ${b}|${num(q, u)}`)}/>`;
    const near = move != null && Math.abs(x(p) - x(q)) < 40;
    out += (p == null || (near && !move) ? '' : text(x(p) - (near ? d * 4 : 0), y - 17, num(p, '', dp, true), { size: 12, at: near ? d > 0 ? 'end' : 'start' : 'middle', fill: K.sub })) + (q == null ? '' : text(x(q) + (near && move ? d * 4 : 0), y - 17, num(q, '', dp, true), { size: 12, weight: 700, at: near && move ? d > 0 ? 'start' : 'end' : 'middle' }));
    // 옮겨 간 폭만 떼어 0에서 다시 세운다. 좁은 화면에서는 숫자를 막대 위에 올린다.
    if (move == null) out += text(w, y, gap(move, u), { size: 13, at: 'end', fill: K.sub });
    else out += ruled(mx, 0, move, side ? y - 10 : y + 2, side ? 20 : 11, on ? 'red' : 'sand', `${r[e.label]}|${gap(move, u)}`, Array.from({ length: Math.ceil((m1 - m0) / notch) + 1 }, (_, k) => (Math.floor(m0 / notch) + k) * notch)) + (side ? text(mx(move) + (move < 0 || (!move && !m1 && m0) ? -8 : 8), y, gap(move, u), { size: 14, weight: on ? 800 : 600, at: move < 0 || (!move && !m1 && m0) ? 'end' : 'start', fill: on ? K.red : K.ink }) : text(w, y - 9, gap(move, u), { size: 13, weight: on ? 800 : 600, at: 'end', fill: on ? K.red : K.ink }));
  });
  return out + line(mx(0), 6, mx(0), h - 30, K.ink, 2) + (s => text(Math.max(w - col + textWidth(s, 12, 700) / 2, Math.min(w - textWidth(s, 12, 700) / 2, mx(0) + (m0 < 0 ? 0 : textWidth(s, 12, 700) / 2))), h - 10, s, { size: 12, weight: 700, at: 'middle', fill: K.sub }))('옮겨 간 폭');
}

/** 슬로프. 두 시점 사이의 기울기로 순위가 바뀌는 자리를 보인다. */
export function slope(c) {
  const { w, h, e, u } = c, xs = uniq(c.rows.map(r => r[e.x]));
  if (xs.length !== 2) throw new Error(`시점이 ${xs.length}개입니다. 이 차트는 시점 두 개만 견줍니다. 셋 이상이면 라인 차트를 쓰세요.`);
  const rows = filled(c, [e.y], e.series), ss = uniq(rows.map(r => r[e.series])), find = (s, x) => rows.find(r => r[e.series] === s && r[e.x] === x)?.[e.y] ?? null;
  const fs = w < 340 ? 12 : 14, vals = rows.map(r => r[e.y]), y = scale(Math.min(...vals), Math.max(...vals), h - 18, 48), name = (p, i) => { const v = num(p.v, u), s = wrap(p.s, w * .4 - textWidth(v, fs, 800) - (w < 340 ? 6 : 18), fs, 800, 1)[0]; return i ? `${v} ${s}` : `${s} ${v}`; };
  // 두 시점 모두 합이 100%인 비중이면 계열마다 나팔 하나로 그린다
  if (u === '%' && ss.length > 1 && xs.every(x => { const v = ss.map(s => find(s, x)); return v.every(q => q > 0) && Math.abs(total(v) - 100) < 1.6; })) {
    return horns(c, { xs, ss, find });
  }
  const ends = xs.map(x => spread(ss.filter(s => find(s, x) != null).map(s => ({ s, v: find(s, x), y: y(find(s, x)) })), 20, 44, h - 10)), side = Math.min(w * .42, Math.max(...ends.flatMap((l, i) => l.map(p => textWidth(name(p, i), fs, 800)))) + 18), x0 = side, x1 = w - side;
  return [0, 1].map(i => line([x0, x1][i], 28, [x0, x1][i], h, K.ink, 2) + text([x0, x1][i], 12, xs[i], { size: 14, weight: 800, at: 'middle' })).join('')
    + ss.map(s => { const on = hot(c, s), p = xs.map((x, i) => [[x0, x1][i], find(s, x)]).filter(q => q[1] != null).map(q => [q[0], y(q[1])]); return (p.length > 1 ? line(...p[0], ...p[1], on ? K.red : K.edge, on ? 5 : 2) : '') + p.map(([px, py]) => `<rect x="${(px - 6).toFixed(1)}" y="${(py - 6).toFixed(1)}" width="12" height="12" fill="${on ? K.red : K.sand}" stroke="${on ? K.red : K.ink}"/>`).join(''); }).join('')
    + ends.map((list, i) => list.map(p => text(i ? x1 + 13 : x0 - 13, p.y, name(p, i), { size: fs, weight: hot(c, p.s) ? 800 : 500, at: i ? 'start' : 'end' })).join('')).join('')
    + (x1 - x0 < 160 ? [] : [].concat(c.o.highlight ?? [])).map(s => { const a = find(s, xs[0]), b = find(s, xs[1]); return a == null || b == null ? '' : flag((x0 + x1) / 2, (y(a) + y(b)) / 2, gap(b - a, u), w, { pole: 16 }); }).join('');
}

/** 나팔. 계열마다 왼쪽 입과 오른쪽 입의 크기가 두 시점의 비중이다. 벌어지면 늘고 오므라들면 준 것이다. 계열끼리 잇지 않아 비중이 옮겨 간 것으로 읽히지 않는다. */
export function horns(c, { xs, ss, find }) {
  const { w, h, u } = c, small = w < 480, a = s => find(s, xs[0]), b = s => find(s, xs[1]), rank = (s, f) => 1 + ss.filter(q => f(q) > f(s)).length, list = [...ss].sort((p, q) => b(q) - b(p) || a(q) - a(p)), diff = s => +(b(s) - a(s)).toFixed(6), fs = small ? 13 : 15, tops = 30, most = s => Math.max(a(s), b(s)), least = small ? 30 : 34;
  c.room(tops + list.length * 52);
  // 작은 나팔에도 글자 자리를 주고, 남은 높이를 비중에 맞춰 나눈다
  let k = (h - tops) / total(list.map(most)); for (let n = 0; n < 30; n++) k *= (h - tops - 4) / total(list.map(s => Math.max(least, most(s) * k + 8)));
  const name = s => wrap(s, small ? w * .25 : w * .22, fs, 800, 2), left = Math.max(...list.flatMap(name).map(s => textWidth(s, fs, 800))) + (small ? 8 : 16), vw = Math.max(...list.flatMap(s => [a(s), b(s)]).map(v => textWidth(num(v, u), fs + 1, 800))) + 10, dw = Math.max(...list.map(s => textWidth(gap(diff(s), u), small ? 13 : 16, 800))) + (small ? 6 : 24), A = left + vw + (small ? 0 : 34), B = w - vw - dw - (small ? 0 : 34);
  if (B - A < 60) c.key(['note', '폭이 좁아 나팔을 짧게 그림']);
  c.key(['note', '입의 높이가 비중'], list.some(s => diff(s) > 0) && [list.some(s => hot(c, s) && diff(s) > 0) ? 'red' : 'ink', '늘어난 몫'], list.some(s => diff(s) < 0) && ['hatch', '줄어든 몫']);
  let y = tops, out = text(A, 10, xs[0], { size: 14, weight: 800, at: small ? 'middle' : 'start' }) + text(B, 10, xs[1], { size: 14, weight: 800, at: small ? 'middle' : 'end' });
  list.forEach(s => {
    const room = Math.max(least, most(s) * k + 8), m = y + room / 2, p = a(s) * k / 2, q = b(s) * k / 2, on = hot(c, s), d = diff(s), keep = Math.min(p, q), id = `${s}|${num(a(s), u)}에서 ${num(b(s), u)}`, places2 = f => `${rank(s, f)}위`;
    // 가운데 곧은 몸통이 두 시점에 모두 있는 몫이고, 벌어지거나 오므라든 자리가 바뀐 몫이다
    const lip = way => points([[d > 0 ? A : A, m + way * (d > 0 ? keep : p)], [B, m + way * (d > 0 ? q : keep)], [d > 0 ? B : A, m + way * keep]], true);
    out += `<rect x="${A.toFixed(1)}" y="${(m - keep).toFixed(1)}" width="${(B - A).toFixed(1)}" height="${(keep * 2).toFixed(1)}" fill="${on ? K.rose : K.sand}"${tip(id)}/>` + (d ? [-1, 1].map(way => `<path d="${lip(way)}" fill="${d > 0 ? on ? K.red : K.ink : on ? K.red : K.hatch}"${tip(id)}/>`).join('') : '');
    out += `<path d="M${A.toFixed(1)} ${(m - p).toFixed(1)}L${B.toFixed(1)} ${(m - q).toFixed(1)}M${A.toFixed(1)} ${(m + p).toFixed(1)}L${B.toFixed(1)} ${(m + q).toFixed(1)}" stroke="${on ? K.red : K.edge}" stroke-width="${on ? 2 : 1.2}"/>` + line(A, m - p - 2, A, m + p + 2, on ? K.red : K.ink, 3) + line(B, m - q - 2, B, m + q + 2, on ? K.red : K.ink, on ? 6 : 3);
    const move = rank(s, a) !== rank(s, b), seat = `${places2(a)}에서 ${places2(b)}로`;
    out += text(0, m, name(s), { size: fs, weight: on ? 800 : 600 }) + text(A - 8, m, num(a(s), u), { size: fs + 1, weight: on ? 800 : 600, at: 'end' }) + text(B + 9, m, num(b(s), u), { size: on ? fs + 5 : fs + 1, weight: 800, fill: on ? K.red : K.ink }) + text(w, m, d ? gap(d, u) : '그대로', { size: on ? small ? 13 : 16 : 13, weight: on ? 800 : 600, at: 'end', fill: on ? K.red : K.sub });
    if (move && keep * 2 > 11 && textWidth(seat, 13, 800) + 16 < B - A) out += text((A + B) / 2, m, seat, { size: keep > 7.5 ? 13 : 12, weight: on ? 800 : 600, at: 'middle' });
    y += room;
  });
  return out;
}

/** 레이더. 둘을 견주면 상대를 원으로 맞춘 그림을, 셋 이상이면 점수를 이은 그림을 그린다. */
export function radar(c) { return coin(c) ?? web(c); }

/** 상대의 점수를 모든 항목에서 같은 원으로 맞춘다. 앞선 항목은 원 밖으로 튀어나오고, 뒤진 항목은 그만큼 원을 베어 문다. */
export function coin(c) {
  const { w, h, e, o, u } = c, axes = uniq(c.rows.map(r => r[e.axis])), ss = uniq(c.rows.map(r => r[e.series])).sort((a, b) => hot(c, a) - hot(c, b)), max = o.max ?? 100, get = (a, s) => c.rows.find(r => r[e.axis] === a && r[e.series] === s)?.[e.value] ?? null;
  if (ss.length !== 2 || !hot(c, ss[1]) || hot(c, ss[0]) || axes.length < 3 || axes.length > 8 || h < 230) return null;
  const list = axes.map(a => { const [p, q] = ss.map(s => get(a, s)); return { a, p, q, d: minus(q, p) }; }), up = Math.max(0, ...list.map(t => t.d)), down = Math.max(0, ...list.map(t => -t.d)), small = w < 480;
  if (list.some(t => t.d == null || t.p > max || t.q > max || t.p < 0 || t.q < 0) || !(up || down)) return null;
  if (small) c.room(340);
  const long = Math.max(...axes.map(a => Math.min(textWidth(a, 14, 800), small ? 78 : 160))), board = w >= 700, desk = board ? 300 : 0, R = Math.min((w - desk) / 2 - (small ? long * .62 : long + 14), h / 2 - (board ? 44 : 44)), cx = (w - desk) / 2, cy = h / 2, ring = R * (up ? .62 : .96), k = Math.min(up ? (R ** 2 - ring ** 2) / up : Infinity, down ? ring ** 2 * .8 / down : Infinity), rad = d => Math.sqrt(ring ** 2 + k * d), n = axes.length, turn = Math.PI * 2 / n, at = (r, t) => [cx + Math.cos(t) * r, cy + Math.sin(t) * r], win = list.filter(t => t.d > 0).length, loss = list.filter(t => t.d < 0).length, avg = +(total(list.map(t => t.d)) / n).toFixed(1);
  if (R < 60) return null;
  const wedge = (r0, r1, a, b, fill, stroke, label) => { const [p, q, s, t] = [at(r1, a), at(r1, b), at(r0, b), at(r0, a)], f = v => v.map(z => z.toFixed(1)).join(' '), arc = (r, dir, z) => `A${r.toFixed(1)} ${r.toFixed(1)} 0 0 ${dir} ${f(z)}`; return `<path d="M${f(p)}${arc(r1, 1, q)}L${f(s)}${arc(r0, 0, t)}Z" fill="${fill}" stroke="${stroke}" stroke-width="1.2"${tip(label)}/>`; }, unit = [1, 2, 5, 10, 20].find(q => rad(up || 0) - rad((up || 0) - q) >= 4) ?? 50;
  c.key(['sand', `원의 둘레가 ${ss[0]}의 점수`], win && ['red', `튀어나온 만큼 ${ss[1]} 앞섬`], loss && ['none', `베어 나간 만큼 ${ss[1]} 뒤짐`], ['note', `한 겹의 넓이가 ${num(unit, u)}${board ? '' : `, 작은 숫자는 ${ss[1]} 대 ${ss[0]}`}`]);
  let out = `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${ring.toFixed(1)}" fill="${K.sand}" stroke="${K.ink}" stroke-width="1.6"/>`;
  list.forEach((t, i) => {
    const mid = -Math.PI / 2 + turn * i, [a, b] = [mid - turn * .43, mid + turn * .43], r = rad(t.d), label = `${t.a}|${ss[1]} ${num(t.q, u)}, ${ss[0]} ${num(t.p, u)}`, [r0, r1] = [Math.min(ring, r), Math.max(ring, r)];
    if (t.d) out += wedge(r0, t.d < 0 ? r1 + 3 : r1, a, b, t.d > 0 ? K.red : K.paper, t.d > 0 ? K.red : K.paper, label) + (t.d < 0 ? `<path d="${(f => `M${f(at(ring, a))}L${f(at(r, a))}A${r.toFixed(1)} ${r.toFixed(1)} 0 0 1 ${f(at(r, b))}L${f(at(ring, b))}`)(v => v.map(z => z.toFixed(1)).join(' '))}" fill="none" stroke="${K.ink}" stroke-width="2.4"/>` : '');
    // 점수 차이를 겹으로 갈라 세게 한다
    out += Array.from({ length: Math.max(0, Math.ceil(Math.abs(t.d) / unit - 1e-9) - 1) }, (_, j) => { const q = rad(Math.sign(t.d) * (j + 1) * unit); return `<path d="M${at(q, a).map(z => z.toFixed(1)).join(' ')}A${q.toFixed(1)} ${q.toFixed(1)} 0 0 1 ${at(q, b).map(z => z.toFixed(1)).join(' ')}" fill="none" stroke="${t.d > 0 ? K.paper : K.edge}" stroke-width="1.2"${t.d > 0 ? '' : ' stroke-dasharray="3 3"'}/>`; }).join('');
    // 앞선 만큼 멀리 나간 끝에 이름을 단다
    const [X, Y] = at(Math.max(ring, r) + 13, mid), cos = Math.cos(mid), side = Math.abs(cos) < .25 ? 'middle' : cos > 0 ? 'start' : 'end', room = side === 'middle' ? w * .5 : side === 'start' ? w - desk - X : X, name = wrap(t.a, Math.max(room, 52), 14, 800, 2), say = t.d ? gap(t.d) : '같음', both = `${num(t.q)} 대 ${num(t.p)}`, raw = !board && textWidth(both, 12, 600) < Math.max(room, 52) ? both : '', tw = Math.max(...name.map(s => textWidth(s, 14, 800)), textWidth(say, 17, 800), textWidth(raw, 12, 600)), x = side === 'middle' ? Math.max(tw / 2, Math.min(w - desk - tw / 2, X)) : side === 'start' ? Math.min(X, w - desk - tw) : Math.max(X, tw), y = Y + Math.sin(mid) * (Math.abs(cos) < .25 ? 14 : 6) + (name.length - 1) * (Math.sin(mid) < -.3 ? -9 : Math.sin(mid) > .3 ? 9 : 0);
    out += text(x, y - 9, name, { size: 14, weight: 700, at: side, halo: true }) + text(x, y + 1 + name.length * 9, say, { size: 17, weight: 800, at: side, fill: t.d > 0 ? K.red : K.ink, halo: true }) + text(side === 'middle' ? x + textWidth(say, 17, 800) / 2 + 7 : x, y + (side === 'middle' ? 2 : 18) + name.length * 9, raw, { size: 12, weight: 600, at: side === 'middle' ? 'start' : side, fill: K.sub, halo: true });
  });
  const draw = n - win - loss, head = `${win}승 ${loss}패${draw ? ` ${draw}무` : ''}`, room = rad(-down) * 1.55, big = Math.max(13, Math.min(24, 24 * room / textWidth(head, 24, 800)));
  // 넓은 화면에서는 오른쪽에 점수표를 붙인다
  if (board) { const X = w - desk + 24, st = Math.min(40, (h - 40) / n), y0 = (h - 26 - st * n) / 2 + 12, at = [w - 128, w - 60, w]; out += [ss[1], ss[0], '차이'].map((s, i) => text(at[i], y0, wrap(s, 66, 12, 700, 1), { size: 12, weight: 700, at: 'end', fill: i ? K.sub : K.red })).join('') + line(X, y0 + 13, w, y0 + 13, K.ink, 1.6) + [...list].sort((a, b) => b.d - a.d).map((t, i) => { const Y = y0 + 14 + st * (i + .5); return text(X, Y, wrap(t.a, at[0] - X - 40, 14, 700, 1), { size: 14, weight: 700 }) + [num(t.q), num(t.p), t.d ? gap(t.d) : '같음'].map((s, j) => text(at[j], Y, s, { size: 14, weight: j === 1 ? 500 : 800, at: 'end', fill: j === 2 && t.d > 0 ? K.red : K.ink })).join('') + line(X, Y + st / 2, w, Y + st / 2, K.cross); }).join(''); }
  return out + text(cx, cy - big * .5 - 11, ss[1], { size: 13, weight: 700, at: 'middle' }) + text(cx, cy, head, { size: big, weight: 800, at: 'middle' }) + text(cx, cy + big * .5 + 11, avg ? `평균 ${gap(avg)}` : '평균 같음', { size: 13, weight: 600, at: 'middle' });
}

/** 셋 이상을 견주는 레이더. 점수를 항목 이름 옆에 함께 적는다. 빈 점수가 있는 후보는 면을 칠하지 않고 선만 잇는다. */
export function web(c) {
  const { rows, e, u } = c, axes = uniq(rows.map(r => r[e.axis])), ss = uniq(rows.map(r => r[e.series])).sort((a, b) => hot(c, a) - hot(c, b)), max = c.o.max ?? 100, small = c.w < 480, duel = ss.length === 2 && hot(c, ss[1]) && !hot(c, ss[0]), bars = duel && c.w > 380 && c.h < 230, beside = duel && c.w > 620 && !bars, under = duel && small ? axes.length * 21 + 26 : 0, w = beside ? c.w * .6 : c.w, h = c.h - under;
  if (under) c.room(under + 290);
  const pairs = axes.map(a => ss.map(s => `${s} ${rows.find(r => r[e.axis] === a && r[e.series] === s)?.[e.value] ?? '없음'}`).join(' ')), long = Math.max(...pairs.map(t => textWidth(t, 13, 700))) + 14, cap = beside ? 128 : w * .27, brief = small || long > cap;
  const find = (a, s) => rows.find(r => r[e.axis] === a && r[e.series] === s)?.[e.value] ?? null;
  if (rows.some(r => r[e.value] > max || r[e.value] < 0)) throw new Error(`0부터 만점(${max}) 사이를 벗어난 점수가 있습니다. options.max를 확인하세요.`);
  const side = small ? 34 : brief ? 88 : Math.max(88, Math.min(cap, long)), R = Math.min((w - side * 2) / 2, h / 2 - (small ? 54 : 46)), cx = w / 2, cy = h / 2, at = (i, v) => { const a = i / axes.length * Math.PI * 2 - Math.PI / 2; return [cx + Math.cos(a) * R * v / max, cy + Math.sin(a) * R * v / max]; };
  c.key(...ss.map((s, k) => [hot(c, s) ? duel ? 'line-red' : 'red' : k ? ss.length > 2 && k > 1 ? 'line-edge' : 'line-ink' : rows.some(r => r[e.series] === s && r[e.value] == null) || axes.some(a => !rows.some(r => r[e.axis] === a && r[e.series] === s)) ? 'line-ink' : 'hatch', s]), duel && ['note', `축 위의 토막은 앞선 폭${beside || under || bars ? '' : `, 숫자는 ${ss[1]}에서 ${josa(ss[0], '을', '를')} 뺀 점수`}`], rows.some(r => r[e.value] == null) && ['none', '자료 없음인 항목은 선을 끊음']);
  let out = [.25, .5, .75, 1].map(k => `<path d="${points(axes.map((_, i) => at(i, max * k)), true)}" fill="none" stroke="${k === 1 ? K.ink : K.cross}"/>`).join('') + axes.map((_, i) => { const t = i / axes.length * Math.PI * 2, u = [Math.cos(t), Math.sin(t)]; return line(cx, cy, ...at(i, max), K.edge) + Array.from({ length: 9 }, (_, k) => { const [x, y] = at(i, max * (k + 1) / 10), d = k === 4 ? 7 : 4; return line(x - u[0] * d, y - u[1] * d, x + u[0] * d, y + u[1] * d, K.edge); }).join(''); }).join('');
  ss.forEach(s => {
    const on = hot(c, s), v = axes.map(a => find(a, s)), p = v.map((q, i) => q == null ? [0, null] : at(i, q)), color = on ? K.red : ss.indexOf(s) > 1 ? K.edge : K.ink;
    out += v.every(q => q != null) ? `<path d="${points(p, true)}" fill="${on ? duel ? 'none' : K.rose : s === ss[0] ? K.hatch : 'none'}" fill-opacity=".75" stroke="${color}" stroke-width="${on ? 3.5 : 1.5}" stroke-linejoin="round"/>` : trail([...p, p[0]], color, on ? 3.5 : 1.5);
    out += p.map(([x, y], i) => y == null ? '' : `<rect x="${(x - 4).toFixed(1)}" y="${(y - 4).toFixed(1)}" width="8" height="8" fill="${color}"${tip(`${axes[i]} ${s}|${num(v[i], u)}`)}/>`).join('');
  });
  const plain = duel && !beside && !under;
  if (brief && !bars && !plain) c.key(['note', `숫자는 ${ss.join(', ')} 순서`]);
  // 두 후보면 축마다 앞선 폭만 굵게 칠해 어디서 얼마나 이겼는지 바로 센다
  if (duel) axes.forEach((a, i) => { const [p, q] = ss.map(s => find(a, s)); if (p == null || q == null || p === q) return; out += line(...at(i, p), ...at(i, q), q > p ? K.red : K.ink, small ? 5 : 7); });
  axes.forEach((a, i) => {
    // 두 후보만 견주면 축 끝에는 점수 차이만 적는다
    if (plain) { const [x, y] = at(i, max * (small ? 1.04 : 1.09)), d = minus(find(a, ss[1]), find(a, ss[0])), s = d == null ? '자료 없음' : gap(d), tw = Math.max(textWidth(a, 13, 700), textWidth(s, 16, 800)), mid = Math.abs(x - cx) < 6, at2 = mid ? 'middle' : x > cx ? 'start' : 'end', v = y < cy - R * .9 ? -16 : y > cy + R * .9 ? 14 : 0, X = mid ? x : x > cx ? Math.min(x, w - tw) : Math.max(x, tw); out += text(X, y + v - 9, a, { weight: 700, at: at2, halo: true }) + text(X, y + v + 9, s, { size: d == null ? 12 : 16, weight: 800, at: at2, fill: d == null ? K.sub : d > 0 ? K.red : K.ink, halo: true }); return; }
    const [x, y] = at(i, max * (small ? 1.04 : 1.09)), says = ss.map(s => `${brief ? '' : `${s} `}${find(a, s) == null ? '없음' : num(find(a, s))}`), tw = Math.max(textWidth(a, 13, 700), textWidth(says.join(' '), small ? 12 : 13, 700)), best = Math.max(...ss.map(s => find(a, s) ?? -1));
    const at2 = small || Math.abs(x - cx) < 6 ? 'middle' : x > cx ? 'start' : 'end', d = small ? (y <= cy ? -26 : 26) : y < cy - R * .9 ? -16 : y > cy + R * .9 ? 14 : 0, X = small ? Math.max(tw / 2, Math.min(w - tw / 2, x + Math.sign(Math.round(x - cx)) * 14)) : x;
    out += text(X, y + d - 8, a, { weight: 700, at: at2, halo: small });
    out += `<text x="${X.toFixed(1)}" y="${(y + d + 9).toFixed(1)}" dy=".35em" style="font-size:${small ? 12 : 13}px;font-weight:400;text-anchor:${at2};fill:${K.ink}${small ? `;stroke:${K.paper};stroke-width:4px;paint-order:stroke` : ''}">${ss.map((s, k) => `<tspan style="font-weight:${find(a, s) === best ? 800 : 400}">${esc(says[k])}</tspan>`).join(' ')}</text>`;
  });
  if (bars) out = '';
  if (beside || under || bars) {
    const gaps = axes.map(a => ({ a, d: minus(find(a, ss[1]), find(a, ss[0])) })).filter(p => p.d != null).sort((p, q) => q.d - p.d), wins = gaps.filter(p => p.d > 0).length, loss = gaps.filter(p => p.d < 0).length, x0 = beside ? w + 24 : 0, top = under ? h + 26 : 34, step = under ? 21 : Math.min(42, (h - top) / gaps.length), nw = Math.max(...gaps.map(p => textWidth(p.a, 13, 700))) + 34, big = Math.max(...gaps.map(p => Math.abs(p.d)), 1), down = Math.min(0, ...gaps.map(p => p.d)), up = Math.max(0, ...gaps.map(p => p.d)), x = scale(down, up || 1, x0 + nw + (down ? 32 : 0), c.w - Math.max(36, ...gaps.map(p => textWidth(gap(p.d), 13, 800) + 10)));
    // 승패와 평균이 엇갈릴 수 있으니 평균 차이도 함께 적는다
    const avg = +(total(gaps.map(p => p.d)) / gaps.length).toFixed(1), lean = avg ? `평균 ${gap(avg)}` : '평균 같음';
    out += text(x0, top - 18, `${ss[1]} ${wins}승 ${loss}패${gaps.length > wins + loss ? ` ${gaps.length - wins - loss}무` : ''}, ${lean}`, { size: under ? 13 : 15, weight: 800 }) + gaps.map((p, i) => { const y = top + step * (i + .5), hh = Math.min(18, step * .56); return text(x0, y, p.a, { weight: 700 }) + (p.d ? ruled(x, 0, p.d, y - hh / 2, hh, p.d > 0 ? 'red' : 'ink', `${p.a}|${gap(p.d, u)}`, ticks(down, up, Math.max(2, Math.round(big / 5)))) : '') + text(x(p.d) + (p.d < 0 ? -6 : 6), y, gap(p.d), { size: 13, weight: 800, at: p.d < 0 ? 'end' : 'start' }); }).join('') + line(x(0), top, x(0), top + step * gaps.length, K.ink, 1.6);
  }
  return out;
}

/** 파이와 도넛의 오른쪽(좁으면 아래) 목록 */
export function shareList(c, tone, x, y, w, room, digits = 0) {
  const { rows, e, u } = c, all = total(rows.map(r => r[e.value]));
  const whole = rows.map(r => part(c, r[e.value], all)), dot = !digits && whole.some(q => percent(q).includes('.')), sum = +total(whole.map(q => +percent(q).replace('%', ''))).toFixed(1);
  if (!(u === '%' && part(c, 1, all) === 1) && !digits && !dot && sum !== 100 && whole.every(q => q >= .5)) c.key(['note', `반올림해서 비율의 합이 ${sum}%`]);
  const vw = Math.max(78, Math.max(...rows.map(r => textWidth(num(r[e.value], u), 13, 500))) + 14);
  if (dot) digits = 1;
  return rows.map((r, i) => {
    const cy = y + room * (i + .5), on = hot(c, r[e.label]), given = u === '%' && part(c, 1, all) === 1, share = part(c, r[e.value], all), v = given && !digits ? num(share, '%') : digits ? num(share, '%', digits) : percent(share);
    return box(x, cy - 7, 14, 14, tone[r[e.label]]) + text(x + 24, cy, wrap(r[e.label], w - vw - 64, 14, on ? 800 : 500, room < 34 ? 1 : 2), { size: 14, weight: on ? 800 : 500 }) + text(given ? x + w : x + w - vw, cy, v, { size: on ? 18 : 14, weight: 800, at: 'end' }) + (given ? '' : text(x + w, cy, num(r[e.value], u), { size: 13, at: 'end', fill: K.sub })) + line(x, cy + room / 2, x + w, cy + room / 2, K.cross);
  }).join('');
}

/** 파이. 원을 절반에서 둘로 갈라 놓는다. 오른쪽 반이 차고 왼쪽으로 넘어온 만큼이 절반을 넘긴 몫이다. */
export function pie(c) {
  c = { ...c, rows: parts(c, c.e.value, c.e.label) };
  const { w, h, rows, e, u } = c, all = total(rows.map(r => r[e.value])), tone = tones(c, rows.map(r => r[e.label])), tall = w < 480, g = tall ? 20 : 30;
  const room = Math.min(46, tall ? h * .36 / rows.length : h * .8 / rows.length), R = tall ? Math.min(w * .33, (h - room * rows.length) / 2 - 18) : Math.min(h / 2 - 12, w * .23), cx = tall ? w / 2 : R + g / 2 + 14, cy = tall ? R + 14 : h / 2;
  if (rows.length > 5) c.key(['note', '항목이 5개를 넘어 무늬가 되풀이됨. 작은 항목은 기타로 묶기']);
  if (part(c, 1, all) === 1 && Math.abs(all - 100) > 1e-6) c.key(['note', `반올림으로 비율의 합은 ${num(all, '%')}`]);
  const lead = rows.filter(r => hot(c, r[e.label])), half = lead.length === 1 ? part(c, lead[0][e.value], all) : 0, first = Math.max(0, rows.indexOf(lead[0]));
  // 절반에 가깝거나, 받은 비율에 소수가 있거나, 반올림한 합이 100이 아니면 모든 비율을 소수 한 자리로 맞춘다
  const shares = rows.map(r => part(c, r[e.value], all)), odd = v => Math.abs(v - Math.round(v)) > .05, d = shares.some(odd) && (half && Math.abs(half - 50) < 5 || part(c, 1, all) === 1 || total(shares.map(Math.round)) !== 100) ? 1 : 0;
  // 결론 조각은 늘 12시에서 시작한다. 50까지는 오른쪽 반원, 그 뒤는 왼쪽 반원에 그린다.
  const spot = (q, k, side) => { const t = q / 50 * Math.PI - Math.PI / 2; return [cx + side * g / 2 + Math.cos(t) * k, cy + Math.sin(t) * k]; }, put = (q, k, side) => spot(q, k, side).map(v => v.toFixed(1)).join(' ');
  // 절반을 넘긴 조각은 반원에 50%, 넘친 조각에 나머지를 적어 두 글자를 더하면 전체 비율이 되게 한다
  const extra = v => { const far = v - 50, s = `+${num(far, '%p', d)}`, fs = Math.max(12, Math.min(20, R * .15)), deep = R * .6, slope = far / 50 * Math.PI, span = Math.min(slope < 1.5 ? (deep - fs / 2) * Math.tan(slope) : R, Math.sqrt((R * .9) ** 2 - (deep + fs / 2) ** 2)); return { s, fs, deep, span }; };
  let from = 0, out = '';
  [...rows.slice(first), ...rows.slice(0, first)].forEach(r => {
    const to = Math.min(100, from + r[e.value] / all * 100), on = hot(c, r[e.label]), share = part(c, r[e.value], all), pen = on ? 'var(--sc-on-red)' : tone[r[e.label]] === 'ink' ? K.paper : K.ink, label = d ? num(share, '%', 1) : percent(share);
    const pieces = [[from, Math.min(50, to), 1], [Math.max(50, from), to, -1]].filter(([a, b]) => b - a > 1e-6);
    pieces.forEach(([a, b, side]) => {
      out += `<path d="M${put(a, 0, side)}L${put(a, R, side)}A${R.toFixed(1)} ${R.toFixed(1)} 0 0 1 ${put(b, R, side)}Z" fill="${K[tone[r[e.label]]]}" stroke="${on ? K.red : K.ink}" stroke-width="1.5" stroke-linejoin="round"${tip(`${r[e.label]}|${num(r[e.value], u)} (${num(share, '%')})`)}/>`;
      out += `<path pointer-events="none" d="${Array.from({ length: 101 }, (_, q) => q).filter(q => q > a + .3 && q < b - .3).map(q => `M${put(q, R, side)}L${put(q, R - (q % 10 ? q % 5 ? 6 : 10 : 16), side)}`).join('')}" stroke="${pen}"/>`;
    });
    if (on) {
      const [a, b, side] = [...pieces].sort((p, q) => q[1] - q[0] - p[1] + p[0])[0], wide = b - a, name = label, size = Math.min(38, R * .3, R * .68 / textWidth(name, 1, 800)), [X, Y] = spot((a + b) / 2, wide < 9 ? R + 20 : R * (wide > 40 ? .5 : .62), side);
      out += text(X, Y, name, { size: wide < 9 ? 14 : Math.min(size, wide < 20 ? R * .17 : 99), weight: 800, at: 'middle', fill: wide < 9 ? K.red : 'var(--sc-on-red)', halo: wide < 9 });
    }
    from = to;
  });
  if (half) {
    const far = half - 50, near = d || Math.abs(far) < 1 ? 1 : 0, s = Math.abs(far) < .05 ? '딱 절반' : far > 0 ? `절반을 넘긴 몫 +${num(far, '%p', near)}` : `절반까지 ${num(-far, '%p', near)}`;
    // 넘친 조각에 글자가 온전히 들어갈 때만 안에 적는다. 안 들어가면 범례의 숫자로 읽는다.
    const { s: more, fs, deep, span } = extra(half);
    if (far > 0 && half < 97 && span > textWidth(more, fs, 800) + 8) out += text(cx - g / 2 - span / 2, cy + deep, more, { size: fs, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' });
    else if (far >= 3 && half < 97) { const [X, Y] = spot(50 + far / 2, R + 16, -1); out += text(X, Y, more, { size: 14, weight: 800, at: 'end', fill: K.red, halo: true }); }
    if (far > .5) out += `<path d="M${put(50, R + 6, -1)}A${(R + 6).toFixed(1)} ${(R + 6).toFixed(1)} 0 0 1 ${put(half, R + 6, -1)}" fill="none" stroke="${K.red}" stroke-width="4"/>`;
    if (far < -.5) out += `<path d="M${put(half, R + 6, 1)}A${(R + 6).toFixed(1)} ${(R + 6).toFixed(1)} 0 0 1 ${put(50, R + 6, 1)}" fill="none" stroke="${K.red}" stroke-width="3" stroke-dasharray="4 3"/>`;
    c.key([far > .5 ? 'line-red' : 'note', s]);
  }
  c.key(['line-gold', '여기까지가 절반(50%)']);
  out += ruler(cx, cy - R - 8, cx, cy + R + 8, '');
  return out + (tall ? shareList(c, tone, 0, h - room * rows.length, w, room, d) : (X => shareList(c, tone, X, (h - room * rows.length) / 2, w - X, room, d))(cx + g / 2 + R + 44));
}

/** 도넛. 눈금 100개를 둥글게 세운 다이얼이다. 결론이 12시에서 시작하므로 끝나는 자리의 숫자가 곧 비율이다. */
export function donut(c) { return foldedRing(c) ?? dial(c); }

/** 접은 도넛. 고리를 12시가 아니라 왼쪽 끝에서 접어, 바깥에는 결론 항목을, 안쪽에는 나머지를 이어 붙인다. 두 고리의 끝을 견주면 하나가 나머지 전부와 맞먹는지 보인다. */
export function foldedRing(c) {
  const rows = parts({ ...c, key: () => {} }, c.e.value, c.e.label), { w, h, e, u } = c, all = total(rows.map(r => r[e.value])), lead = rows.filter(r => hot(c, r[e.label])), small = w < 480;
  if (lead.length !== 1 || rows.length !== c.rows.length || rows.length < 3 || rows.length > 6 || rows.some(r => !(r[e.value] > 0)) || (u === '%' && Math.abs(all - 100) > 1e-6)) return null;
  const main = lead[0], rest = rows.filter(r => r !== main), p = main[e.value] / all * 100;
  if (p < 38 || p > 62) return null;
  // 절반을 넘은 고리는 가운데 줄 아래로 내려오므로 그만큼 자리를 남긴다
  const sink = Math.max(Math.sin(Math.max(0, p - 50) / 50 * Math.PI), Math.sin(Math.max(0, 50 - p) / 50 * Math.PI) * .75);
  if (small) c.room((w / 2 - 4) * (1 + sink) + 34 + rows.length * 30);
  const aside = !small && w >= 600, list = small ? rows.length * 30 : 0, R = Math.min(aside ? (w - 250) / 2 : w / 2 - 4, (h - list - 24) / (1 + sink)), cx = aside ? R + 4 : w / 2, cy = R + 6, r2 = R * .81, r3 = r2 - 4, lanes = [[R, r2], [r3, Math.sqrt(r3 * r3 - (R * R - r2 * r2))]], d = lanes[1][0] - lanes[1][1], // 두 고리는 두께를 달리해 1%의 넓이가 같다
    at = (q, r) => { const t = Math.PI + q / 50 * Math.PI; return [cx + Math.cos(t) * r, cy + Math.sin(t) * r]; }, tone = tones(c, rows.map(r => r[e.label])), pct = r => percent(r[e.value] / all * 100);
  if (R < 110) return null;
  const arc = (a, b, [r1, r0], t, label) => { const s = (q, r) => at(q, r).map(v => v.toFixed(1)).join(' '), far = b - a > 50 ? 1 : 0; return `<path d="M${s(a, r1)}A${r1.toFixed(1)} ${r1.toFixed(1)} 0 ${far} 1 ${s(b, r1)}L${s(b, r0)}A${r0.toFixed(1)} ${r0.toFixed(1)} 0 ${far} 0 ${s(a, r0)}Z" fill="${K[t]}" stroke="${t === 'red' ? K.red : K.edge}"${tip(label)}/>`; };
  const dots = (a, b, [r1], pen) => `<path pointer-events="none" d="${Array.from({ length: 101 }, (_, q) => q).filter(q => q > a + .3 && q < b - .3).map(q => `M${at(q, r1).map(v => v.toFixed(1)).join(' ')}L${at(q, r1 - (q % 10 ? q % 5 ? 4 : 7 : 11) / (small ? 1.8 : 1)).map(v => v.toFixed(1)).join(' ')}`).join('')}" stroke="${pen}"/>`;
  let out = arc(0, p, lanes[0], 'red', `${main[e.label]}|${num(main[e.value], u)} (${pct(main)})`) + dots(0, p, lanes[0], 'var(--sc-on-red)'), run = 0;
  const mid = lanes.map(([a, b]) => (a + b) / 2), names = [], loose = [];
  rest.forEach(r => { const v = r[e.value] / all * 100, t = tone[r[e.label]], a = run, b = run + v; run = b; out += arc(a, b, lanes[1], t, `${r[e.label]}|${num(r[e.value], u)} (${pct(r)})`); const [x, y] = at((a + b) / 2, mid[1]), value = num(r[e.value], u), one = wrap(r[e.label], d * 1.6, 13, 700, 1), two = wrap(r[e.label], d * .8, 13, 700, 2);
    // 글자 상자의 네 귀퉁이와 변이 모두 고리 조각 안에 들어가는 가장 긴 이름표를 고른다
    const inside = l => !l.some(s => s.includes('…')) && l.every((s, i) => { const q = textWidth(s, 13, 800) / 2 + 2, Y = y + (i - (l.length - 1) / 2) * 16.5; return [-6, 6].every(t => [-q, 0, q].every(m => { const X = x + m - cx, Z = Y + t - cy, rr = Math.hypot(X, Z), turn = ((Math.atan2(Z, X) / Math.PI * 50 + 150) % 100); return rr > lanes[1][1] + 1 && rr < lanes[1][0] - 1 && turn > a && turn < b; })); });
    const say = (small ? [[pct(r)]] : aside ? [[...one, pct(r)], [...two, pct(r)], [pct(r)]] : [...(u === '%' ? [] : [[...one, pct(r), value], [...two, pct(r), value]]), [...one, pct(r)], [...two, pct(r)], [pct(r)]]).find(inside);
    if (!small && !aside && (!say || say.length === 1 || (u !== '%' && say.at(-1) !== value))) loose.push(`${r[e.label]} ${say ? value : `${pct(r)} ${u === '%' ? '' : value}`}`.trim());
    if (say) names.push(text(x, y, say, { size: 13, weight: 700, at: 'middle', fill: t === 'ink' ? K.paper : K.ink, halo: t === 'hatch' })); });
  const [mx, my] = at(p / 2, mid[0] - (small ? 2 : 5)), g = 100 - p * 2, gapSay = `${Math.abs(g) < .05 ? '딱 같음' : `${num(Math.abs(g), '%p', 1)} ${g > 0 ? '작음' : '큼'}`}`;
  // 가운데의 노란 자는 절반이다. 두 고리의 끝이 이 선의 어느 쪽에 멎는지 본다
  out += ruler(cx + lanes[0][1] - 1, cy, cx + R + 3, cy, '');
  c.key(['red', main[e.label]], ['sand', `나머지 ${rest.length}개를 이어 붙인 고리`], ['line-gold', '절반(50%)'], ['note', `합계 ${num(all, u)}. 두 고리에서 1%의 넓이는 같음`], loose.length && ['note', loose.join(', ')]);
  const hole = lanes[1][1] * 1.7;
  out += names.join('') + text(mx, my, small || u === '%' ? main[e.label] : `${main[e.label]} ${num(main[e.value], u)}`, { size: small ? 13 : 16, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' })
    + text(cx, cy - lanes[1][1] * (small ? .64 : .46), pct(main), { size: Math.min(small ? 34 : 50, lanes[1][1] * .5), weight: 800, at: 'middle', fill: K.red }) + text(cx, cy - 6, wrap(Math.abs(g) < .05 ? '나머지 전부와 같음' : `나머지 전부보다 ${gapSay}`, hole, small ? 12 : 14, 700, 2), { size: small ? 12 : 14, weight: 700, at: 'middle' });
  return small ? out + shareList(c, tone, 0, h - list, w, 30) : aside ? out + (row => shareList(c, tone, cx + R + 44, (h - row * rows.length) / 2, w - cx - R - 44, row))(Math.min(44, h * .84 / rows.length)) : out;
}

/** 다이얼. 항목이 많거나 결론이 절반에서 멀면 눈금 100개를 둥글게 세운다. 결론이 12시에서 시작하므로 끝나는 자리의 숫자가 곧 비율이다. */
export function dial(c) {
  c = { ...c, rows: parts(c, c.e.value, c.e.label) };
  const { w, h, rows, e, u } = c, all = total(rows.map(r => r[e.value])), tone = tones(c, rows.map(r => r[e.label])), tall = w < 480;
  const room = Math.min(44, tall ? h * .4 / rows.length : h * .84 / rows.length), R = tall ? Math.min(w * .32, (h - room * rows.length) / 2 - 28) : Math.min(h / 2 - 26, w * .22), cx = tall ? w / 2 : R + 30, cy = tall ? R + 24 : h / 2;
  const given = part(c, 1, all) === 1 && u === '%', leads = rows.filter(r => hot(c, r[e.label])), main = leads[0] ?? rows[0];
  if (rows.length > 5) c.key(['note', '항목이 5개를 넘어 무늬가 되풀이됨. 작은 항목은 기타로 묶기']);
  if (given && Math.abs(all - 100) > 1e-6) c.key(['note', `반올림으로 비율의 합은 ${num(all, '%')}`]);
  const exact = rows.map(r => r[e.value] / all * 100), count = exact.map(v => Math.floor(v + 1e-9)), order = exact.map((v, i) => [v - count[i], i]).sort((a, b) => b[0] - a[0]);
  for (let k = 0, left = 100 - total(count); k < left; k++) count[order[k][1]]++;
  const first = rows.indexOf(main), turned = [...rows.keys()].map(i => (i + first) % rows.length), cells = turned.flatMap(i => Array(count[i]).fill(rows[i])), at = (a, r) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r], angle = q => (Math.floor(q / 10) * 36.4 + (q % 10) * 3.36 - .3) / 182 * Math.PI - Math.PI / 2, mark = count[first];
  let out = '';
  for (let i = 0; i < 100; i++) {
    const r = cells[i], on = hot(c, r[e.label]), a = angle(i) + 1.68 / 182 * Math.PI, r0 = R * (on ? .64 : .76), r1 = on ? R + 5 : R;
    out += shape([at(a - .0235, r0), at(a - .0235, r1), at(a + .0235, r1), at(a + .0235, r0)], tone[r[e.label]], `${r[e.label]}|${num(r[e.value], u)} (${num(part(c, r[e.value], all), '%')})`, .8);
  }
  // 열 칸마다 10, 20을 적고, 결론이 끝나는 자리에는 빨간 바늘을 댄다
  const said = leads.length === 1 && mark > 0 && mark < 100, stop = angle(mark) - (mark % 10 ? 0 : .012);
  for (let k = 1; k <= 10; k++) if (!said || Math.abs(k * 10 - mark) > 3) { const [X, Y] = at(k === 10 ? -Math.PI / 2 : angle(k * 10) - .012, R + 15); out += text(X, Y, k * 10, { size: 12, at: 'middle', fill: K.sub }); }
  if (said) { const [X, Y] = at(stop, R + 17), [a, b] = at(stop, R * .58), [p, q] = at(stop, R + 8); out += line(a, b, p, q, K.ink, 2.5) + text(X, Y, mark, { size: 16, weight: 800, at: 'middle', fill: K.red, halo: true }); }
  const none = rows.filter((_, i) => !count[i]);
  c.key(['note', '한 칸이 1%, 둘레의 숫자는 12시부터 센 칸 수'], !given && ['note', `합계 ${num(all, u)}`], none.length && ['none', `칸이 없는 1% 미만: ${none.map(r => r[e.label]).join(', ')}`]);
  const list = shareList(c, tone, tall ? 0 : R * 2 + 78, tall ? h - room * rows.length : (h - room * rows.length) / 2, tall ? w : w - R * 2 - 78, room), big = given ? num(main[e.value], u) : percent(main[e.value] / all * 100);
  return out + text(cx, cy - R * .2, wrap(main[e.label], R * 1.05, 13, 700, 1), { weight: 700, at: 'middle' }) + text(cx, cy + R * .1, big, { size: Math.min(44, R * .36, R * 1.05 / textWidth(big, 1, 800)), weight: 800, at: 'middle', fill: hot(c, main[e.label]) ? K.red : K.ink }) + list;
}

/** 접는 자. 문항마다 자 하나를 가운데 못에 걸어 부정은 왼쪽, 긍정은 오른쪽으로 편다. 중립은 못에서 접어 자 밑에 넣으므로 양쪽의 길이가 모두 가운데 선에서 시작한다. */
export function foldedRulers(c) {
  const { w, h, rows, e } = c, seen = uniq(rows.map(r => r[e.label])), asks = uniq(rows.map(r => r[e.row]));
  if (rows.some(r => r[e.value] < 0)) throw new Error('응답 비율이나 응답 수에 음수가 있습니다. 0 이상으로 적어 주세요.');
  const lost = seen.filter(s => c.o.levels && !c.o.levels.includes(s));
  if (lost.length) throw new Error(`options.levels에 없는 응답입니다: ${lost.join(', ')}`);
  // 긍정에서 부정 순서로 적었으면 뒤집는다
  let levels = (c.o.levels ?? seen).filter(s => seen.includes(s));
  const good = s => /만족|그렇|동의|긍정|좋|찬성/.test(s) && !/불만|않|안 |아니|비동의|부정|반대|못/.test(s), point = levels.map(s => +(String(s).match(/^(\d+)점/)?.[1] ?? NaN));
  if (good(levels[0]) && !good(levels.at(-1)) || point[0] > point.at(-1)) levels = [...levels].reverse();
  if (levels.length < 2) throw new Error('부정과 긍정으로 나눌 응답이 둘 이상 있어야 합니다.');
  const k = c.o.neutral ? levels.indexOf(c.o.neutral) : levels.length % 2 ? (levels.length - 1) / 2 : -1, mid = levels[k] ?? null, low = levels.slice(0, k < 0 ? levels.length / 2 : k).reverse(), up = levels.slice(k < 0 ? levels.length / 2 : k + 1), [no, yes] = c.o.sides ?? ['부정', '긍정'];
  const tone = Object.fromEntries([...low.map((s, i) => [s, i && i === low.length - 1 ? 'ink' : 'hatch']), ...up.map((s, i) => [s, i && i === up.length - 1 ? 'edge' : 'sand']), [mid, 'paper']]);
  const list = asks.map(q => { const own = levels.map(s => rows.find(r => r[e.row] === q && r[e.label] === s)?.[e.value] ?? null), all = total(own), p = own.some(v => v == null) || !all ? null : Object.fromEntries(levels.map((s, i) => [s, part(c, own[i], all)])), sum = l => p ? total(l.map(s => p[s])) : 0; return { q, p, a: sum(low), b: sum(up), m: p && mid ? p[mid] : 0 }; }), known = list.filter(r => r.p);
  if (!known.length) throw new Error('자료 없음: 모든 응답이 채워진 문항이 하나도 없습니다.');
  if (known.length < list.length) c.key(['none', '자료 없음: 응답이 빈 문항은 그리지 않음']);
  const above = w < 480, cap = above ? 0 : Math.min(w * .34, Math.max(...asks.map(q => textWidth(q, 14, 700))) + 14), side = textWidth('100%', 15, 800) + 12, col = mid ? Math.max(textWidth(mid, 12, 700), 30) + 12 : 0;
  if (above) c.room(46 + asks.length * 52);
  const top = 46, step = (h - top) / asks.length, body = step - (above ? 18 : 0), bh = Math.min(30, body * (mid ? .56 : .66)), fold = mid ? Math.max(4, Math.min(10, bh * .34)) : 0, most = [Math.max(...known.map(r => Math.max(r.a, r.m / 2))), Math.max(...known.map(r => Math.max(r.b, r.m / 2)))], unit = (w - cap - col - side * 2) / (most[0] + most[1]), xc = cap + side + most[0] * unit, X = p => xc + p * unit;
  const pen = t => t === 'red' ? 'var(--sc-on-red)' : t === 'ink' ? K.paper : t === 'edge' ? 'var(--sc-on-gold)' : K.ink, pct = v => num(v, '%', v && v < 1 ? 1 : 0), marks = ticks(-most[0], most[1], w < 480 ? 5 : 9), stars = list.filter(r => r.p && hot(c, r.q)), lead = r => (c.o.side ?? (r.a > r.b ? 'low' : 'high')) === 'low';
  c.key(...levels.map(s => [hot(c, s) ? 'red' : tone[s], s === mid ? `${s}(막대 아래 가는 띠)` : s]), stars.length && ['line-red', uniq(stars.map(r => `${r.q} ${lead(r) ? no : yes} 응답`)).join(', ')]);
  // 맨 위의 편 자: 가운데가 0이고 양쪽으로 잰다
  let out = text(xc - 9, 8, no, { size: 13, weight: 800, at: 'end' }) + text(xc + 9, 8, yes, { size: 13, weight: 800 }) + (mid ? text(w, 8, mid, { size: 12, weight: 700, at: 'end', fill: K.sub }) : '') + tickText(marks, X, 24, m => num(Math.abs(m), '%'), w) + line(X(-most[0]), 36, X(most[1]), 36, K.ink, 1.6) + `<path d="${marks.map(m => `M${X(m).toFixed(1)} 36v6`).join('')}" stroke="${K.ink}"/>` + ruler(xc, 36, xc, h, '');
  list.forEach((r, i) => {
    const on = hot(c, r.q), y0 = top + step * i, y = y0 + (above ? 18 : 0) + (body - bh - (mid ? fold + 2 : 0)) / 2, yc = y + bh / 2;
    out += above ? text(0, y - 10, wrap(r.q, xc - 8 > w * .5 ? xc - 8 : w, 13, 700, 1), { size: 13, weight: on ? 800 : 600, halo: true }) : text(cap - 10, yc, wrap(r.q, cap - 12, step < 34 ? 12 : 14, 700, step < 34 ? 1 : 2), { size: step < 34 ? 12 : 14, weight: on ? 800 : 600, at: 'end' });
    if (!r.p) { out += text(xc + 10, yc, '자료 없음', { fill: K.sub }); return; }
    [[low, -1], [up, 1]].forEach(([l, way]) => {
      let run = 0;
      const mine = on && lead(r) === way < 0, sum = way < 0 ? r.a : r.b;
      l.forEach((s, j) => {
        const v = r.p[s], a = Math.min(X(run * way), X((run + v) * way)), wide = v * unit, t = hot(c, s) ? 'red' : mine ? j === l.length - 1 ? 'red' : 'rose' : tone[s], from = run; run += v;
        if (!v) return;
        // 눈금은 가운데 못에서부터 5%마다 새긴다
        const cuts = Array.from({ length: 20 }, (_, n) => (n + 1) * 5).filter(q => q > from + 1 && q < run - 1), inside = bh >= 20 && wide > textWidth(pct(v), 12, 700) + 8;
        out += box(a, y, wide, bh, t, `${r.q} ${s}|${pct(v)}`) + (cuts.length ? `<path pointer-events="none" d="${cuts.map(q => `M${X(q * way).toFixed(1)} ${y.toFixed(1)}v${q % 10 ? 3 : 5}`).join('')}" stroke="${pen(t)}"/>` : '') + (inside ? text(a + wide / 2, yc + 3, pct(v), { size: 12, weight: 700, at: 'middle', fill: pen(t), halo: t === 'hatch' }) : '');
      });
      out += text(X(sum * way) + 7 * way, yc, pct(sum), { size: mine ? 15 : 13, weight: mine ? 800 : 700, at: way < 0 ? 'end' : 'start', fill: mine ? K.red : K.ink });
    });
    if (mid) {
      const yf = y + bh + 2, pin = Math.min(3.5, fold * .6);
      out += (r.m ? box(X(-r.m / 2), yf, r.m * unit, fold, 'paper', `${r.q} ${mid}|${pct(r.m)}`) : '') + line(xc, y + bh - 3, xc, yf + fold / 2, K.ink, 2) + [y + bh - 3, yf + fold / 2].map(q => `<circle cx="${xc.toFixed(1)}" cy="${q.toFixed(1)}" r="${pin.toFixed(1)}" fill="${K.paper}" stroke="${K.ink}" stroke-width="1.4"/>`).join('') + text(w, yc, pct(r.m), { size: 12, at: 'end', fill: K.sub });
    }
  });
  return out;
}

/** 비율 막대. 전체를 책꽂이의 전집으로 꽂는다. 문항이 여럿이면(encoding.row) 자를 하나씩 접어 건다. */
export function segmented(c) {
  if (c.e.row) return foldedRulers(c);
  c = { ...c, rows: parts(c, c.e.value, c.e.label) };
  return volumes(c) ?? foldedRule(c);
}

/** 전집 책꽂이. 전체를 같은 두께의 책으로 나눠 꽂고, 항목마다 책등 여러 권에 걸쳐 비율을 크게 새긴다. 좁으면 두 단으로 나눠 꽂는다. */
export function volumes(c) {
  const { w, h, e, u } = c, rows = [...c.rows].sort((a, b) => hot(c, b[e.label]) - hot(c, a[e.label])), all = total(rows.map(r => r[e.value])), small = w < 480;
  if (rows.length < 2 || rows.length > 6 || !hot(c, rows[0][e.label]) || rows.some(r => r[e.value] / all < .04)) return null;
  const one = [1, 2, 5, 10, 20].map(m => m * 10 ** Math.floor(Math.log10(all / 40))).find(v => all / v <= 52), tone = tones(c, rows.map(r => r[e.label])), given = u === '%' && Math.abs(all - 100) <= 3, air = small ? 7 : 14;
  // 좁은 화면에서는 윗단에 결론을, 아랫단에 나머지를 꽂는다
  const decks = small ? [rows.slice(0, 1), rows.slice(1)] : [rows], k = Math.min(...decks.map(d => (w - 10 - air * (d.length - 1)) / total(d.map(r => r[e.value])))), foot = small ? 56 : 74, tall = h / decks.length - foot - (small ? 8 : 4);
  if (small) c.room(400);
  if (tall < 60) return null;
  c.key(['note', `책 한 권이 ${num(one, u)}, 모두 ${num(all, u)}`]);
  let out = '', full = true;
  decks.forEach((deck, d) => {
    const y = (h / decks.length) * d + (small ? 6 : 2), base = y + tall, tags = [];
    let x = 5;
    deck.forEach(r => {
      const v = r[e.value], len = v * k, n = Math.ceil(v / one - 1e-9), on = hot(c, r[e.label]), t = tone[r[e.label]], pen = on ? 'var(--sc-on-red)' : t === 'ink' ? K.paper : K.ink, pct = given ? num(v, '%') : num(v / all * 100, '%', 0), fs = Math.min(on ? tall * .62 : tall * .34, (len - 8) * .9 / textWidth(pct, 100, 800) * 100, on ? 130 : 60), id = `${r[e.label]}|${num(v, u)}${given ? '' : ` (${pct})`}`;
      if (fs < 12) full = false;
      // 전집을 묶은 띠지에 숫자를 적는다. 책등의 선은 띠지에서 끊어 숫자를 지나지 않게 한다
      const half = Math.min(tall * .42, fs * .5 + (small ? 6 : 10)), up = y + tall * .5 - half, low = y + tall * .5 + half, rule = on ? K.paper : t === 'ink' ? K.sub : K.edge;
      out += box(x, y, len, tall, t, id) + `<path pointer-events="none" d="${Array.from({ length: n - 1 }, (_, i) => `M${(x + (i + 1) * one * k).toFixed(1)} ${y.toFixed(1)}V${up.toFixed(1)}M${(x + (i + 1) * one * k).toFixed(1)} ${low.toFixed(1)}V${base.toFixed(1)}`).join('')}" stroke="${rule}" stroke-width="${on ? 2 : 1.2}"/><path pointer-events="none" d="M${x.toFixed(1)} ${up.toFixed(1)}h${len.toFixed(1)}M${x.toFixed(1)} ${low.toFixed(1)}h${len.toFixed(1)}" stroke="${rule}" stroke-width="2.5"/>` + text(x + len / 2, y + tall * .5, pct, { size: fs, weight: 800, at: 'middle', fill: pen, halo: t === 'hatch' });
      const name = wrap(r[e.label], Math.max(len, small ? 62 : 84), small ? 13 : 15, 800, 2), sum = given ? '' : num(v, u);
      tags.push({ x: x + len / 2, w: Math.max(...name.map(s => textWidth(s, small ? 13 : 15, 800)), textWidth(sum, 13, 600)), name, sum, on });
      x += len + air;
    });
    if (total(tags.map(p => p.w + 8)) > w + 8) full = false;
    out += `<rect x="0" y="${base.toFixed(1)}" width="${w}" height="7" fill="${K.ink}"/>` + apart(tags, 0, w).map(p => text(p.x, base + (small ? 20 : 24) + (p.name.length - 1) * 8, p.name, { size: small ? 13 : 15, weight: p.on ? 800 : 700, at: 'middle' }) + text(p.x, base + (small ? 37 : 45) + (p.name.length - 1) * 16, p.sum, { weight: 600, at: 'middle', fill: p.on ? K.red : K.sub })).join('');
  });
  return full ? out : null;
}

/** 꺾은 자. 결론 항목이 없거나 항목이 많고 잘면 100% 자 하나를 마디마다 꺾어 내린다. */
export function foldedRule(c) {
  const { w, h, rows, e, u } = c, all = total(rows.map(r => r[e.value])), tone = tones(c, rows.map(r => r[e.label])), X = scale(0, 1, 7, w - 7), top = 44, y0 = top + 22, step = Math.min(92, (h - y0) / rows.length), bh = Math.min(46, step * .62), marks = (a, b, y, long, color) => `<path pointer-events="none" d="${Array.from({ length: 99 }, (_, k) => k + 1).filter(k => X(k / 100) > a + 2 && X(k / 100) < b - 2).map(k => `M${X(k / 100).toFixed(1)} ${y.toFixed(1)}v${(long * (k % 10 ? k % 5 ? .4 : .65 : 1)).toFixed(1)}`).join('')}" stroke="${color}"/>`;
  // 맨 위는 다 편 자, 아래는 그 자를 마디마다 꺾어 내린 것이다. 마디의 가로 자리는 편 자와 같다.
  const said = [];
  let run = 0, out = [0, 25, 50, 75, 100].map(p => text(X(p / 100), 9, num(p, '%'), { size: 12, at: p === 0 ? 'start' : p === 100 ? 'end' : 'middle', fill: K.sub })).join(''), pins = '';
  rows.forEach((r, i) => {
    const share = r[e.value] / all, on = hot(c, r[e.label]), t = tone[r[e.label]], a = X(run), b = X(run += share), y = y0 + step * i + (step - bh) / 2, pen = on ? 'var(--sc-on-red)' : t === 'ink' ? K.paper : K.ink, pct = num(share * 100, '%', share && share < .01 ? 1 : 0), note = `${r[e.label]}|${num(r[e.value], u)} (${num(share * 100, '%')})`;
    out += box(a, 22, b - a, top - 22, t, note) + marks(a, b, 22, 12, pen);
    // 내려오는 선은 위쪽 항목의 글자를 지나지 않게 그 밑에서 시작한다
    pins += line(b, Math.max(top, ...said.filter(p => b > p[0] - 3 && b < p[1] + 3).map(p => p[2])), b, y + bh - 7, on ? K.red : K.edge, 1, '2 4');
    out += box(a, y, b - a, bh, t, note) + marks(a, b, y, 11, pen);
    const inside = b - a > textWidth(pct, on ? 26 : 17, 800) + 16, right = w - b >= a, x = right ? b + 14 : a - 14, at = right ? 'start' : 'end', room = (right ? w - b : a) - 16, tightRow = room < 46, big = inside ? '' : pct + ' ', name = wrap(r[e.label], room, 14, 800, 1)[0], amount = num(r[e.value], u);
    if (inside) out += text((a + b) / 2, y + bh / 2 + 4, pct, { size: on ? 26 : 17, weight: 800, at: 'middle', fill: pen, halo: t === 'hatch' });
    // 마디가 자를 거의 다 채우면 옆에 자리가 없으므로 마디 안에 적는다
    if (tightRow) out += text(a + 12, y + bh / 2 + 4, wrap(`${r[e.label]} ${amount}`, (b - a) / 2 - 50, 13, 700, 2), { size: 13, weight: 700, fill: pen, halo: t === 'hatch' });
    else out += text(x, y + bh / 2 - 9, name, { size: 14, weight: on ? 800 : 700, at }) + text(x, y + bh / 2 + 9, big + amount, { size: 13, weight: 500, at, fill: K.sub }), (tw => said.push([right ? x : x - tw, right ? x + tw : x, y + bh / 2 + 18]))(Math.max(textWidth(name, 14, 800), textWidth(big + amount, 13, 500)));
    if (i < rows.length - 1) { const next = y0 + step * (i + 1) + (step - bh) / 2; pins += line(b, y + bh - 7, b, next + 7, K.ink, 3) + [y + bh - 7, next + 7].map(q => `<circle cx="${b.toFixed(1)}" cy="${q.toFixed(1)}" r="4.5" fill="${K.paper}" stroke="${K.ink}" stroke-width="1.6"/>`).join(''); }
  });
  return out + pins;
}

/** 와플. 백 칸짜리 벽에서 결론이 아닌 벽돌을 빼내 옆에 따로 쌓는다. 벽의 구멍과 옆의 벽돌 수가 같다. */
export function waffle(c) { return crossingBands(c) ?? hundred(c); }

/** 백 칸 벽. 기한을 넘었는지가 갈림길이 아닌 비율에 쓴다. */
export function hundred(c) {
  c = { ...c, rows: parts(c, c.e.value, c.e.label) };
  const { w, h, e, u } = c, rows = [...c.rows].sort((a, b) => hot(c, b[e.label]) - hot(c, a[e.label])), all = total(rows.map(r => r[e.value])), tone = tones(c, rows.map(r => r[e.label])), tall = w < 480, size = tall ? Math.min(w * .7, h * .52) : Math.min(h - 6, w * .46), gapY = size * .035, cell = (size - gapY) / 10, x0 = tall ? (w - size - 40) / 2 + 40 : 42, y0 = 3;
  const exact = rows.map(r => r[e.value] / all * 100), count = exact.map(v => Math.floor(v + 1e-9)), order = exact.map((v, i) => [v - count[i], i]).sort((a, b) => b[0] - a[0]);
  for (let k = 0, left = 100 - total(count); k < left; k++) count[order[k][1]]++;
  const lead = rows[0], stay = r => r === lead || hot(c, r[e.label]), cells = rows.flatMap((r, i) => Array(count[i]).fill(r)), digits = exact.every(v => Math.abs(v - Math.round(v)) < .05) ? 0 : 1, none = rows.filter((_, i) => !count[i]), X = i => x0 + (i % 10) * cell + (i % 10 > 4 ? gapY : 0), Y = k => y0 + size - k * cell - (k > 5 ? gapY : 0), share = num(exact[0], '%', digits), away = rows.map((r, i) => ({ r, n: count[i], v: exact[i] })).filter(q => !stay(q.r));
  if (none.length) c.key(['none', `칸을 채우지 못한 1% 미만: ${none.map(r => r[e.label]).join(', ')}`]);
  if (away.length) c.key(['none', `벽에서 빠진 칸. 빼낸 벽돌은 ${tall ? '아래' : '오른쪽'}에 쌓음`]);
  // 칸은 왼쪽 아래에서 시작해 한 줄에 열 개씩 올라간다
  let out = cells.map((r, i) => { const [a, b, s] = [X(i) + 1.5, Y(Math.floor(i / 10) + 1) + 1.5, cell - 3], say = `${r[e.label]}|${num(r[e.value], u)}`; return stay(r) ? box(a, b, s, s, tone[r[e.label]], say) : `<rect x="${(a + 1).toFixed(1)}" y="${(b + 1).toFixed(1)}" width="${(s - 2).toFixed(1)}" height="${(s - 2).toFixed(1)}" fill="${K.paper}" stroke="${K.cross}" stroke-dasharray="3 3"${tip(say)}/>`; }).join('');
  out += line(x0 - 7, Y(0), x0 - 7, Y(10), K.ink, 1.6) + Array.from({ length: 11 }, (_, k) => line(x0 - 7, Y(k), x0 - (k % 5 ? 13 : 18), Y(k), K.ink, k % 5 ? 1 : 1.6) + (k % 5 ? '' : text(x0 - 21, Math.min(Y(k), y0 + size - 5) + (k === 10 ? 5 : 0), k * 10, { size: 12, at: 'end', fill: K.sub }))).join('');
  // 1%가 안 되는 결론은 첫 칸을 그 몫만큼만 채운다
  if (!count[0] && exact[0] > 0) out += box(X(0) + 1.5, Y(0) - 1.5 - (cell - 3) * Math.max(.12, exact[0]), cell - 3, (cell - 3) * Math.max(.12, exact[0]), 'red', `${lead[e.label]}|${num(lead[e.value], u)}`);
  const lx = tall ? 0 : x0 + size + 44, side = w - lx, big = num(lead[e.value], u), y1 = tall ? size + 54 : h * .4, per = tall ? 20 : 10, given = u === '%' && part(c, 1, all) === 1;
  out += tall ? text(0, size + 30, `${lead[e.label]} ${share}`, { size: 15, weight: 700 }) + text(w, size + 30, given ? '' : big, { size: 20, weight: 800, at: 'end', fill: K.red }) : text(lx, h * .07, wrap(`${lead[e.label]} ${share}`, side, 16, 700, 1), { size: 16, weight: 700 }) + text(lx, h * .22, big, { size: Math.min(72, w * .1, side / textWidth(big, 100, 800) * 96), weight: 800, fill: K.red });
  if (tall) c.room(size + 60 + total(away.map(q => 28 + Math.ceil(q.n / per) * 14)));
  const lines = total(away.map(q => Math.ceil(q.n / per))) || 1, s = Math.max(5, Math.min(cell, side / (per + .5), (h - y1 - away.length * 28) / lines));
  let y = y1;
  away.forEach(({ r, n, v }) => {
    const say = `${num(v, '%', digits)}${given ? '' : `, ${num(r[e.value], u)}`}`;
    out += text(lx, y + 8, wrap(r[e.label], side - textWidth(say, 14, 700) - 10, 14, 600, 1), { size: 14, weight: 600 }) + text(lx + side, y + 8, say, { size: 14, weight: 700, at: 'end' });
    out += Array.from({ length: n }, (_, i) => box(lx + (i % per) * s + Math.floor((i % per) / 5) * 2 + 1, y + 20 + Math.floor(i / per) * s, s - 2.5, s - 2.5, tone[r[e.label]], `${r[e.label]}|${num(r[e.value], u)}`)).join('');
    y += 28 + Math.ceil(n / per) * s;
  });
  return out;
}

/** 마리메코. 굵기는 묶음의 크기, 길이는 묶음 안의 구성비다. 좁은 화면에서는 가로로 눕힌다. */
export function marimekko(c) { return tanks(c) ?? mosaic(c); }

/** 칸막이 수조. 묶음마다 폭이 다른 칸에 결론 계열을 물처럼 담는다. 노란 선은 칸막이를 뺐을 때 물이 고르게 서는 높이, 곧 전체 평균이다. */
export function tanks(c) {
  const { w, h, e, u } = c, xs = uniq(c.rows.map(r => r[e.x])), all4 = uniq(c.rows.map(r => r[e.series])), main = all4.filter(s => hot(c, s)), find = (x, s) => c.rows.find(r => r[e.x] === x && r[e.series] === s)?.[e.value] ?? 0, small = w < 480;
  if (main.length !== 1 || xs.length < 2 || xs.length > 7 || all4.length < 2 || all4.length > 4 || c.rows.some(r => !(r[e.value] >= 0) || r[e.value] == null)) return null;
  const rest = all4.filter(s => s !== main[0]), sums = xs.map(x => total(all4.map(s => find(x, s)))), all = total(sums);
  if (sums.some(v => !v)) return null;
  if (small) c.room(360);
  if (w < 600) { const laid = troughs(c, { xs, main: main[0], rest, sums, all, find }); if (laid) return laid; }
  const wallW = 3, long = w - wallW * 2, share = xs.map((x, i) => find(x, main[0]) / sums[i]), avg = total(xs.map(x => find(x, main[0]))) / all, names = xs.map((x, i) => wrap(x, Math.max(sums[i] / all * long - 6, 34), 13, 800, 2)), head = names.some(l => l.length > 1) ? 56 : 40, foot = 24, H = h - head - foot, y = v => head + H * (1 - v), tone = Object.fromEntries(rest.map((s, i) => [s, ['hatch', 'paper', 'sand'][i]]));
  if (H < 120 || avg < .12 || avg > .8 || Math.max(...share) > .92 || names.some(l => l.some(s => s.includes('…'))) || xs.some((_, i) => sums[i] / all * long < 15) || total(names.map(l => Math.max(...l.map(s => textWidth(s, 13, 800))) + 5)) > w) return null;
  c.key(['rose', main[0]], ...rest.map(s => [tone[s], s]), ['red', '평균보다 높이 찬 몫'], ['line-gold', `전체 평균 ${num(avg * 100, '%', 1)}. 칸막이를 빼면 서는 높이`]);
  const lost = [];
  let at = wallW, out = '', labels = '', tops = [];
  xs.forEach((n, i) => {
    const bw = sums[i] / all * long, cx = at + bw / 2, level = share[i], pct = v => num(v * 100, bw > 40 ? '%' : '', 1, true), wide = s => textWidth(s, 12, 700) + 4 < bw;
    let base = level;
    rest.forEach(s => { const v = find(n, s) / sums[i]; if (v) { const a = y(base + v), t = y(base); out += box(at, a, bw, t - a, tone[s], `${n} ${s}|${num(find(n, s), u)} (${num(v * 100, '%')})`); const near = Math.abs((a + t) / 2 - y(avg)) < 13; if (t - a > 15 && wide(pct(v))) labels += text(cx, near ? y(avg) - 16 : (a + t) / 2, pct(v), { size: 12, weight: 600, at: 'middle', halo: tone[s] === 'hatch' }); else lost.push(`${n} ${s} ${num(v * 100, '%', 1)}`); } base += v; });
    // 물의 겉면은 잔물결로 그린다. 평균을 넘긴 물만 빨갛다
    const wave = v => { const k = Math.max(2, Math.round(bw / 16)), q = bw / k; return `M${at.toFixed(1)} ${y(v).toFixed(1)}` + Array.from({ length: k }, (_, j) => `q${(q / 4).toFixed(2)} -3 ${(q / 2).toFixed(2)} 0t${(q / 2).toFixed(2)} 0`).join(''); }, water = (v, low, t, s) => `<path d="${wave(v)}V${y(low).toFixed(1)}H${at.toFixed(1)}Z" fill="${K[t]}"${tip(s)}/>`;
    out += water(level, 0, 'rose', `${n} ${main[0]}|${num(find(n, main[0]), u)} (${num(level * 100, '%')})`) + (level > avg + 1e-9 ? water(level, avg, 'red', `${n} ${main[0]}|평균보다 ${gap((level - avg) * 100, '%', 1)}`) : '') + `<path d="${wave(level)}" fill="none" stroke="${K.red}" stroke-width="2" pointer-events="none"/>`;
    const s = pct(level), fs = [20, 15, 13].find(q => textWidth(s, q, 800) + 9 < bw) ?? 12; if (textWidth(s, fs, 800) + 3 < bw) labels += text(cx, y(Math.min(level, avg) / 2), s, { size: fs, weight: 800, at: 'middle' });
    else lost.push(`${n} ${main[0]} ${num(level * 100, '%', 1)}`);
    tops.push({ x: cx, l: names[i], p: num(sums[i] / all * 100, '%', 0), w: Math.max(...names[i].map(q => textWidth(q, 13, 800)), textWidth(num(sums[i] / all * 100, '%', 0), 13, 600)) });
    at += bw;
    if (i < xs.length - 1) out += line(at, y(1), at, y(0), K.ink, 2);
  });
  if (lost.length) c.key(['note', lost.slice(0, 6).join(', ') + (lost.length > 6 ? ` 외 ${lost.length - 6}개` : '')]);
  // 자리가 있으면 비중 옆에 금액도 적는다
  const said = sums.map((v, i) => `${tops[i].p}, ${num(v)}`), sizes = said.every((s, i) => textWidth(s, 13, 600) < sums[i] / all * long + 12) && total(said.map((s, i) => Math.max(tops[i].w, textWidth(s, 13, 600)) + 14)) < w - 12 ? said : null;
  // 비중이 가장 높은 칸이 넓으면 평균과의 차이를 물 안에 적는다
  const best = share.indexOf(Math.max(...share)), bx = wallW + total(sums.slice(0, best)) / all * long, bwBest = sums[best] / all * long, extra = `평균보다 ${gap((share[best] - avg) * 100, '%')}`.replace(/\d+\.\d+/, m => (+m).toFixed(1));
  if (bwBest > textWidth(extra, 13, 700) + 10 && avg * H / 2 > 34) labels += text(bx + bwBest / 2, y(avg / 2) + 20, extra, { weight: 700, at: 'middle' });
  return out + ruler(0, y(avg), w, y(avg), '') + `<path d="${points([[1.5, y(1) - 6], [1.5, y(0) + 1.5], [w - 1.5, y(0) + 1.5], [w - 1.5, y(1) - 6]])}" fill="none" stroke="${K.ink}" stroke-width="4" stroke-linejoin="round"/>` + labels
    + apart(sizes ? tops.map((t, i) => ({ ...t, p: sizes[i], w: Math.max(t.w, textWidth(sizes[i], 13, 600)) })) : tops, sizes ? 6 : 0, sizes ? w - 6 : w, sizes ? 12 : 4).map(p => text(p.x, head - 26 - (p.l.length - 1) * 8, p.l, { weight: 800, at: 'middle' }) + text(p.x, head - 9, p.p, { weight: 600, at: 'middle' })).join('')
    + text(0, y(0) + 14, `칸의 폭은 ${e.x}별 ${e.value}. 전체 ${num(all, u)}`, { size: 12, fill: K.sub });
}

/** 눕힌 수조. 좁은 화면에서는 칸막이를 가로로 눕혀, 작은 묶음의 숫자까지 칸 안에 적는다. */
export function troughs(c, { xs, main, rest, sums, all, find }) {
  const { w, h, e, u } = c, share = xs.map((x, i) => find(x, main) / sums[i]), avg = total(xs.map(x => find(x, main))) / all, mass = i => `${num(sums[i] / all * 100, '%', 0)} ${num(sums[i])}`, left = Math.min(w * .3, Math.max(...xs.map((x, i) => Math.max(textWidth(x, 13, 800), textWidth(mass(i), 12, 500)))) + 8), top = 22, H = h - top - 6, X = v => left + (w - left - 2) * v, tone = Object.fromEntries(rest.map((s, i) => [s, ['hatch', 'paper', 'sand'][i]])), pct = v => num(v * 100, '%', 1, true), low = 30, spare = H - low * xs.length;
  c.room(Math.max(330, low / Math.min(...sums) * all * .62));
  if (spare < 40 || avg < .12 || avg > .8) return null;
  // 가장 작은 묶음도 글자가 들어가야 하므로 넓이를 그대로 지킬 수 있을 때만 그린다
  const k = H / all; if (Math.min(...sums) * k < 17) return null;
  const lost = [], thin = []; let y = top, out = '';
  xs.forEach((n, i) => {
    const t = sums[i] * k, cy = y + t / 2, level = share[i]; let base = level;
    out += text(0, cy - (t > 27 ? 7 : 0), wrap(n, left - 6, 13, 800, 1), { weight: 800 }) + (t > 27 ? text(0, cy + 8, wrap(mass(i), left - 2, 12, 500, 1), { size: 12, fill: K.sub }) : (thin.push(`${n} ${mass(i)}`), ''));
    rest.forEach(s => { const v = find(n, s) / sums[i], a = X(base), b = X(base += v); if (!v) return; out += box(a, y, b - a, t, tone[s], `${n} ${s}|${num(find(n, s), u)} (${pct(v)})`); if (textWidth(pct(v), 12, 600) + 1 < b - a) out += text((a + b) / 2 + (Math.abs((a + b) / 2 - X(avg)) < 24 ? 10 : 0), cy, pct(v), { size: 12, weight: 600, at: 'middle', halo: tone[s] === 'hatch' }); else lost.push(`${n} ${s} ${pct(v)}`); });
    const m = Math.max(2, Math.round(t / 14)), q = t / m, wave = v => `M${X(v).toFixed(1)} ${y.toFixed(1)}` + Array.from({ length: m }, () => `q3 ${(q / 4).toFixed(2)} 0 ${(q / 2).toFixed(2)}t0 ${(q / 2).toFixed(2)}`).join('');
    out += `<path d="${wave(level)}H${X(0).toFixed(1)}V${y.toFixed(1)}Z" fill="${K.rose}"${tip(`${n} ${main}|${num(find(n, main), u)} (${pct(level)})`)}/>` + (level > avg + 1e-9 ? `<path d="${wave(level)}H${X(avg).toFixed(1)}V${y.toFixed(1)}Z" fill="${K.red}"${tip(`${n} ${main}|평균보다 ${gap((level - avg) * 100, '%', 1)}`)}/>` : '') + `<path d="${wave(level)}" fill="none" stroke="${K.red}" stroke-width="2" pointer-events="none"/>` + text(X(0) + 8, cy, pct(level), { size: t > 60 ? 18 : t > 26 ? 14 : 12, weight: 800 });
    y += t; if (i < xs.length - 1) out += line(X(0), y, X(1), y, K.ink, 2);
  });
  c.key(['rose', main], ...rest.map(s => [tone[s], s]), ['red', '평균을 넘긴 몫'], ['note', `칸의 높이는 ${e.value} 규모${thin.length ? `(${thin.join(', ')})` : ''}`], lost.length && ['note', lost.join(', ')]);
  return out + ruler(X(avg), top, X(avg), h - 6, `전체 평균 ${num(avg * 100, '%', 1)}`, w) + `<path d="${points([[X(1) + 1, top], [X(0), top], [X(0), h - 6], [X(1) + 1, h - 6]])}" fill="none" stroke="${K.ink}" stroke-width="3.5"/>`;
}

/** 모자이크. 결론 계열이 없거나 빈 값이 있으면 굵기와 길이로만 그린다. */
export function mosaic(c) {
  const { w, h, e, u } = c, open = c.rows.filter(r => r[c.e.value] == null).map(r => r[c.e.x]), some = parts(c, e.value, e.x, '. 그 묶음은 빼고 나머지로만 비율을 냄'), rows = some.filter(r => !open.includes(r[e.x])), xs = uniq(rows.map(r => r[e.x])), ss = uniq(rows.map(r => r[e.series])).sort((a, b) => hot(c, b) - hot(c, a)), tone = tones(c, ss), find = (x, s) => rows.find(r => r[e.x] === x && r[e.series] === s)?.[e.value] ?? 0;
  const tall = w < 480, sums = xs.map(x => total(ss.map(s => find(x, s)))), all = total(sums), long = (tall ? h : w) - (xs.length - 1) * 4, name = (x, i) => wrap(x, Math.max(sums[i] / all * long, 30), 13, 700, 2), side = tall ? Math.max(...xs.map(n => textWidth(n, 13, 700))) + 44 : 0, top = tall ? 0 : xs.some((x, i) => name(x, i).length > 1) ? 62 : 42;
  if (!xs.length) throw new Error('모든 묶음에 빈 값이 있어 비율을 낼 수 없습니다. 묶은 막대 차트를 쓰세요.');
  // 결론 계열의 전체 평균에 노란 자를 대고, 평균을 넘은 몫만 빨갛게 남긴다
  const avg = hot(c, ss[0]) && xs.length > 1 ? total(xs.map(x => find(x, ss[0]))) / all : null;
  if (avg != null) ss.slice(1).forEach((s, k) => { tone[s] = ['hatch', 'sand', 'ink', 'paper'][k % 4]; });
  c.key(...ss.map((s, k) => [avg != null && !k ? K.rose : tone[s], s]), avg != null && ['red', '전체 평균보다 높은 몫'], avg != null && ['line-gold', `전체 평균 ${num(avg * 100, '%', 1)}`]);
  let at = 0, out = '', heads = [], over = '';
  const line80 = avg == null ? null : tall ? side + avg * (w - side) : h - avg * (h - top);
  xs.forEach((n, i) => {
    const thick = sums[i] / all * long, pct = num(sums[i] / all * 100, '%', sums[i] / all < .01 ? 1 : 0);
    out += tall ? text(0, at + thick / 2, n, { weight: 700 }) + text(side - 8, at + thick / 2, pct, { weight: 800, at: 'end' }) : (heads.push({ x: at + thick / 2, w: Math.max(...name(n, i).map(s => textWidth(s, 13, 700))), s: name(n, i) }), text(at + thick / 2, top - 14, pct, { weight: 800, at: 'middle' }));
    let base = tall ? side : h;
    ss.forEach(s => {
      const v = find(n, s), share = sums[i] ? v / sums[i] : 0, len = share * (tall ? w - side : h - top), t = tone[s], x = tall ? base : at, y = tall ? at : base - len, bw = tall ? len : thick, bh = tall ? thick : len;
      base += tall ? len : -len;
      const soft = avg != null && s === ss[0], cut = soft ? Math.max(0, share - avg) * (tall ? w - side : h - top) : 0;
      if (v) out += box(x, y, bw, bh, soft ? 'rose' : t, `${n} ${s}|${num(v, u)} (${num(share * 100, '%', 0)})`) + (cut ? (over += box(tall ? x + bw - cut : x, y, tall ? cut : bw, tall ? bh : cut, 'red', `${n} ${s}|평균보다 ${gap((share - avg) * 100, '%', 1)}`) + ((t, tw = textWidth(t, 13, 700), Y = h - Math.min(bh, avg * (h - top)) / 2) => tall || cut <= 5 ? '' : bw / 2 - 28 > tw ? text(x + bw / 2 + 24, Y, t, { size: 13, weight: 700 }) : bw > tw + 14 && avg * (h - top) > 64 ? text(x + bw / 2, Y + 19, t, { size: 13, weight: 700, at: 'middle' }) : '')(`평균보다 ${gap(Math.round((share - avg) * 1000) / 10, '%')}`), '') : '') + (soft ? (tall ? bw : bh) > 15 && bw > 24 ? text(tall ? x + Math.min(bw, avg * (w - side)) / 2 : x + bw / 2, tall ? y + bh / 2 : h - Math.min(bh, avg * (h - top)) / 2, num(share * 100, '%', cut > 5 && bw > 48 ? 1 : 0), { size: bw > 34 ? 15 : 12, weight: 800, at: 'middle' }) : '' : bw > (textWidth(num(share * 100, '%', 0), 12, 700) + 4) && bh > 13 ? text(tall && line80 != null && Math.abs(x + bw / 2 - line80) < 21 && bw > 50 ? line80 + 23 : x + bw / 2, !tall && line80 != null && Math.abs(y + bh / 2 - line80) < 12 && bh > 34 ? line80 - 14 : y + bh / 2, num(share * 100, '%', 0), { size: bw > 30 && bh > 15 ? 13 : 12, weight: t === 'red' ? 800 : 500, at: 'middle', fill: t === 'red' ? 'var(--sc-on-red)' : t === 'ink' ? K.paper : K.ink, halo: t === 'hatch' }) : '');
    });
    at += thick + 4;
  });
  apart(heads, 0, w, 6).forEach(p => { out += text(p.x, top > 50 ? 17 : 9, p.s, { weight: 700, at: 'middle' }); });
  if (avg != null) { const q = tall ? side + avg * (w - side) : h - avg * (h - top); out += tall ? ruler(q, 0, q, h, '') : ruler(0, q, w, q, ''); out += over; }
  return out + (tall ? line(side, 0, side, h, K.ink, 2) : line(0, h, w, h, K.ink, 2));
}

/** 민감도. 요인마다 나쁠 때와 좋을 때의 결과를 기준값 양쪽으로 펼치고, 폭이 큰 순서로 세운다. */
export function tornado(c) { return torn(c) ?? swing(c); }

/** 기준 금액을 0부터 쌓은 띠로 놓고, 나쁠 때 사라지는 몫을 종이처럼 뜯어낸다. 뜯기고 남은 길이가 곧 나쁠 때의 결과다. */
export function torn(c) {
  const { w, h, e, u, o } = c, base = o.base, small = w < 480, rows = c.rows.map(r => ({ n: r[e.label], range: r[e.range], lo: Math.min(r[e.low] ?? NaN, r[e.high] ?? NaN), hi: Math.max(r[e.low] ?? NaN, r[e.high] ?? NaN) })).sort((a, b) => a.lo - b.lo), main = rows.find(r => hot(c, r.n));
  if (!(base > 0) || !rows.length || rows.some(r => !(r.lo >= 0 && r.lo <= base && r.hi >= base)) || base - rows[0].lo < base * .22 || (main && main !== rows[0]) || o.side === 'high') return null;
  c.room(30 + rows.length * (small ? 48 : 34));
  const left = small ? 0 : Math.min(w * .26, Math.max(...rows.map(r => textWidth(r.n, 14, 700))) + 16), far = Math.max(...rows.map(r => r.hi)), end = Math.max(...rows.map(r => textWidth(num(r.hi), 13, 600))) + 12, x = scale(0, far, left, w - end), top = 30, step = (h - top) / rows.length, bh = small ? Math.min(24, step - 22) : Math.min(36, step * .7), next = rows[1], over = main && next && next.lo > main.lo, amp = Math.min(5, bh * .18);
  if (bh < 13) return null;
  c.key(['sand', '나쁠 때 남는 몫'], ['paper', '뜯겨 나간 몫'], ['hatch', '좋을 때 붙는 몫'], over && ['red', `2위 ${next.n}보다 더 뜯긴 몫`]);
  // 종이를 찢은 자리처럼 톱니로 자른다
  const teeth = (v, y0, y1) => Array.from({ length: 9 }, (_, i) => [x(v) + (i % 2 ? amp : -amp) * (i && i < 8 ? 1 : 0), y0 + (y1 - y0) * i / 8]);
  return rows.map((r, i) => {
    const on = r === main, y = top + step * (i + .5) + (small ? 9 : 0), y0 = y - bh / 2, y1 = y + bh / 2, cut = teeth(r.lo, y0, y1), lost = base - r.lo, size = small ? 12 : 14, name = small ? `${r.n}${r.range ? ` ${r.range}` : ''}` : wrap(r.n, left - 12, 14, 700, r.range ? 1 : 2);
    let s = small ? text(0, y0 - 10, wrap(name, w - textWidth(`-${num(lost)}`, 13, 800) - 10, 13, 700, 1), { size: 13, weight: on ? 800 : 600 }) : text(left - 12, y, r.range && step > 30 ? [...name, r.range] : name, { size: r.range ? 13 : 14, weight: on ? 800 : 600, at: 'end' });
    if (small) s += line(1, y0 - 1, 1, y1 + 1, K.ink, 2.4);
    if (r.lo) s += shape([[x(0), y0], ...cut, [x(0), y1]], 'sand', `${r.n}, 나쁠 때|${num(r.lo, u)}`);
    if (lost) s += shape([...cut, [x(base), y1], [x(base), y0]], on ? 'rose' : 'paper', `${r.n}, 사라지는 몫|${num(lost, u)}`) + (on && over ? shape([...cut, ...teeth(next.lo, y0, y1).reverse()], 'red', `${next.n}보다 더|${num(next.lo - r.lo, u)}`) : '');
    if (r.hi > base) s += ruled(x, base, r.hi, y0, bh, 'hatch', `${r.n}, 좋을 때|${num(r.hi, u)}`, []);
    const keep = num(r.lo, on && !small ? u : ''), kw = textWidth(keep, on ? 16 : size, 800), away = `-${num(lost)}`, ax = (x(r.lo) + x(base)) / 2, aw = textWidth(away, size, 800) / 2 + 7, both = on && over, dim = both ? line(x(r.lo), y0 - 7, x(base), y0 - 7, K.ink, 1.6) + line(x(r.lo), y0 - 11, x(r.lo), y0 - 3, K.ink, 1.6) + line(x(base), y0 - 11, x(base), y0 - 3, K.ink, 1.6) : '';
    return s + (r.lo && x(r.lo) - left > kw + 16 ? text(x(r.lo) - 10 - amp, y, keep, { size: on ? 16 : size, weight: on ? 800 : 700, at: 'end' }) : '') + (small ? lost ? text(w, y0 - 10, away, { size: 13, weight: on ? 800 : 700, at: 'end', fill: on ? K.red : K.ink }) : '' : lost && x(base) - x(r.lo) > textWidth(away, size, 700) + 14 ? dim + text(both && x(next.lo) + amp + 2 * aw < x(base) ? (x(next.lo) + x(base)) / 2 : ax, y, away, { size, weight: on ? 800 : 600, at: 'middle' }) : '') + (r.hi > base ? text(x(r.hi) + 7, y, num(r.hi), { size: 13, weight: 500 }) : '');
  }).join('') + (small ? '' : line(left, top, left, h, K.ink, 2.4)) + ruler(x(base), top, x(base), h, `기준 ${num(base, u)}`, w);
}

/** 기준 아래로 음수가 있거나 흔들림이 작을 때. 기준에서 양쪽으로 벌어진 폭을 막대로 견준다. */
export function swing(c) {
  const { w, h, e, u } = c, base = c.o.base;
  if (base == null) throw new Error('기준 결과가 없습니다. options.base에 숫자로 적어 주세요.');
  // 어느 열에 적었든 기준보다 낮은 값은 왼쪽, 높은 값은 오른쪽에 놓는다
  const rows = c.rows.map(r => { const v = [r[e.low], r[e.high]].filter(q => q != null); return { n: r[e.label], range: r[e.range], v, lo: Math.min(base, ...v), hi: Math.max(base, ...v), lost: v.length < 2, miss: r[e.low] == null ? -1 : 1 }; }).sort((a, b) => a.lost - b.lost || (b.hi - b.lo) - (a.hi - a.lo)), all = rows.flatMap(r => [r.lo, r.hi]), left = Math.min(w * .3, Math.max(...rows.map(r => textWidth(r.n, 14, 700))) + 14), flat = r => !r.lost && (r.v.every(q => q < base) || r.v.every(q => q > base)), fs = w < 480 ? 12 : 14, pair = r => `${num(Math.min(...r.v))}~${num(Math.max(...r.v))}`, room = Math.max(...rows.map(r => flat(r) ? textWidth(pair(r), fs, 800) : Math.max(...r.v.map(v => textWidth(num(v), fs, 800)), 0)), rows.some(r => r.lost) ? 56 : 0) + 12;
  c.room(28 + rows.length * (rows.some(r => r.range) ? 38 : 30));
  const x = scale(Math.min(...all), Math.max(...all), left + room, w - room), top = 28, step = (h - top) / rows.length, bh = Math.min(38, step * .66), marks = ticks(Math.min(...all), Math.max(...all), 6);
  // 결론 요인은 기준에서 벗어난 폭을 적고, 2위 요인보다 더 벗어난 몫만 진하게 남긴다
  const main = rows.find(r => hot(c, r.n)), down = main && (c.o.side ? c.o.side === 'low' : base - main.lo >= (main.hi - base) * .75), reach = r => down ? base - r.lo : r.hi - base, next = main && [...rows].filter(r => r !== main).sort((a, b) => reach(b) - reach(a))[0], over = next && reach(next) > 0 && reach(main) > reach(next), edge = main && (down ? main.lo : main.hi), mark = over ? down ? next.lo : next.hi : base;
  const ins = w < 480 ? 12 : 14, roomy = v => v !== base && Math.abs(x(v) - x(base)) > textWidth(gap(v - base), ins, 800) + 12;
  c.key(['hatch', '기준보다 줄어듦'], ['sand', '기준보다 늘어남'], main && ['red', over ? `2위 ${next.n}보다 더 ${down ? '줄어드는' : '늘어나는'} 몫` : `${main.n}, 기준보다 ${gap(edge - base, u)}`]);
  if (rows.some(r => r.v.some(v => roomy(v)))) c.key(['note', '막대 안은 기준과의 차이, 밖은 결과']);
  [['낮음', -1], ['높음', 1]].forEach(([s, d]) => { const l = rows.filter(r => flat(r) && Math.sign(r.v[0] - base) === d).map(r => r.n); if (l.length) c.key(['note', `두 경우 모두 기준보다 ${s}: ${l.slice(0, 3).join(', ')}${l.length > 3 ? ` 외 ${l.length - 3}개` : ''}`]); });
  return rows.map((r, i) => {
    const y = top + step * (i + .5), on = r === main, same = flat(r), end = (v, d) => { return text(x(v) + d * 7, y, same ? pair(r) : num(v), { size: fs, weight: on && (d < 0) === down ? 800 : 500, halo: true, at: d < 0 ? 'end' : 'start' }); };
    const side = (v, d) => { if (v === base) return ''; const red = on && (d < 0) === down, s = gap(v - base), fit = roomy(v), lines = fit ? [] : marks; return ruled(x, base, v, y - bh / 2, bh, red ? over ? 'rose' : 'red' : d < 0 ? 'hatch' : 'sand', `${r.n}|${num(v, u)}, 기준보다 ${gap(v - base, u)}`, lines) + (red && over ? ruled(x, mark, v, y - bh / 2, bh, 'red', `${next.n}보다 더|${gap(v - mark, u)}`, []) : '') + (fit ? ((X, o) => d < 0 && !red ? plate(X, y, s, o) : text(X, y, s, o))(x(red && over && Math.abs(x(mark) - x(base)) > textWidth(s, ins, 800) + 8 ? (base + mark) / 2 : (base + v) / 2), { size: ins, weight: red ? 800 : 600, at: 'middle', fill: red ? over ? K.ink : 'var(--sc-on-red)' : K.ink }) : '') + end(v, d); };
    return text(left - 8, y, r.range ? [...wrap(r.n, left - 10, 13, 700, 1), r.range] : wrap(r.n, left - 10, 14, 700), { size: r.range ? 13 : 14, weight: on ? 800 : 600, at: 'end' }) + side(r.lo, -1) + side(r.hi, 1) + (same ? line(x(r.v[0] < base ? Math.max(...r.v) : Math.min(...r.v)), y - bh / 2, x(r.v[0] < base ? Math.max(...r.v) : Math.min(...r.v)), y + bh / 2, K.ink, 2) : '') + (r.lost ? r.v.length ? text(x(base) + (r.v[0] < base ? 9 : -9), y, '자료 없음', { size: 13, at: r.v[0] < base ? 'start' : 'end', fill: K.sub }) : text(x(base) + 9, y, '자료 없음', { size: 13, fill: K.sub }) : '');
  }).join('') + (over ? (k => line(x(mark), top + step * (rows.indexOf(main) + .5) + bh / 2, x(mark), top + step * (k + .5) - bh / 2, K.red, 1.5, '4 3'))(rows.indexOf(next)) : '') + ruler(x(base), top, x(base), h, `기준 ${num(base, u)}`, w);
}

/** 불릿. 목표를 빈 홈으로 파고 실적을 끼운다. 홈의 높이가 목표 금액이라, 비어 남은 홈의 넓이가 곧 모자란 금액이다. 홈이 너무 얇거나 목표가 빈 항목이 있으면 달성률 막대로 그린다. */
export function bullet(c) { return grooves(c) ?? rateBars(c); }

export function grooves(c) {
  const { w, h, rows, e, u } = c, sum = rows.find(r => r[e.sum]), own = rows.filter(r => !r[e.sum]), goal = total(own.map(r => r[e.target])), rate = r => r[e.value] / r[e.target] * 100;
  if (own.length < 2 || own.length > 8 || own.some(r => !(r[e.target] > 0) || r[e.value] == null || r[e.value] < 0) || sum && (sum[e.value] == null || Math.abs(goal - sum[e.target]) > goal * .002)) return null;
  if (w < 480) c.room(330);
  const top = 30, foot = sum ? 62 : 6, H = h - top - foot, left = Math.min(w * .26, Math.max(...rows.map(r => textWidth(r[e.label], 14, 800))) + 14), high = r => H * r[e.target] / goal;
  if (own.some(r => high(r) < 26) || own.some(r => rate(r) > 180)) return null;
  const x = scale(0, Math.max(100, ...own.map(rate)), left, w - 58 - Math.max(0, ...own.filter(r => rate(r) > 100).map(r => textWidth(gap(r[e.value] - r[e.target]), 13, 800) + 8))), lack = total(own.map(r => Math.max(0, r[e.target] - r[e.value]))), over = total(own.map(r => Math.max(0, r[e.value] - r[e.target])));
  c.key(['note', '홈의 높이는 목표 금액'], lack > 0 && ['paper', '빈 홈: 못 채운 금액'], over > 0 && ['ink', '홈 밖: 넘친 금액']);
  let y = top, spill = '';
  const body = own.map(r => {
    const t = high(r), Y = y, on = hot(c, r[e.label]), v = r[e.value], g = r[e.target], p = rate(r), miss = gap(+(v - g).toFixed(6), u), short = gap(+(v - g).toFixed(6)), hole = x(100) - x(Math.min(100, p)), fill = Math.max(0, x(Math.min(100, p)) - x(0)), hs = hole > textWidth(miss, 14, 800) + 8 ? miss : hole > textWidth(short, 14, 800) + 6 ? short : '', says = [`${num(v)} / ${num(g, u)}`, `${num(v)} / ${num(g)}`, num(v)], say = says.find(s => textWidth(s, 13, 600) + 16 < Math.max(fill, p > 100 ? 0 : w - 60 - x(0) - fill)) ?? num(v), inside = p > 100 || fill > textWidth(say, 13, 600) + 16; y += t;
    return `<rect x="${x(0).toFixed(1)}" y="${(Y + 2).toFixed(1)}" width="${(x(100) - x(0)).toFixed(1)}" height="${(t - 4).toFixed(1)}" fill="${K.paper}" stroke="${on ? K.red : K.ink}" stroke-width="1.5"${tip(`${r[e.label]} 목표|${num(g, u)}`)}/>` + (fill ? box(x(0), Y + 5, fill, t - 10, on ? 'red' : 'sand', `${r[e.label]}|${num(v, u)}, 목표의 ${percent(p)}`) : '')
      + (p > 100 ? (spill += box(x(100), Y + 5, Math.max(5, x(p) - x(100)), t - 10, 'ink', `${r[e.label]} 넘친 몫|${miss}`), '') + text(Math.max(x(p), x(100) + 5) + 6, Y + t / 2, short, { size: 13, weight: 800 }) : '')
      + (inside ? text(x(0) + 10, Y + t / 2, say, { size: 13, weight: 600, fill: on ? 'var(--sc-on-red)' : K.ink }) : text(x(0) + fill + 8, Y + t / 2, say, { size: 13, weight: 600, halo: true })) + (hs && (inside || hole > textWidth(say, 13, 600) + textWidth(hs, 14, 800) + 30) ? text(inside ? x(100) - hole / 2 : x(100) - textWidth(hs, 14, 800) / 2 - 8, Y + t / 2, hs, { size: 14, weight: 800, at: 'middle', fill: on ? K.red : K.ink }) : '')
      + text(left - 10, Y + t / 2, wrap(r[e.label], left - 12, 14, 700, t > 40 ? 2 : 1), { size: 14, weight: on ? 800 : 600, at: 'end' }) + text(w, Y + t / 2, percent(p), { size: 18, weight: 800, at: 'end', fill: on ? K.red : K.ink });
  }).join('');
  let end = '';
  if (sum) {
    const Y = h - foot + 22, d = +(sum[e.value] - sum[e.target]).toFixed(6), why = lack && over ? `빈 홈 ${num(lack)}에 넘친 ${num(over)}을 ${d < 0 ? `메워도 ${num(-d)}이 모자람` : d ? `메우고 ${num(d)}이 남음` : '메우면 딱 맞음'}`.replace(/(\d)을/g, (m, n) => n + ('2459'.includes(n) ? '를' : '을')).replace(/(\d)이/g, (m, n) => n + ('2459'.includes(n) ? '가' : '이')) : `목표와의 차이 ${gap(d, u)}`;
    end = line(0, h - foot + 6, w, h - foot + 6, K.ink, 2) + text(left - 10, Y, wrap(sum[e.label], left - 12, 14, 800, 1), { size: 14, weight: 800, at: 'end' }) + text(left, Y, `${num(sum[e.value])} / ${num(sum[e.target], u)}`, { size: 14, weight: 700 }) + text(w, Y, percent(rate(sum)), { size: 18, weight: 800, at: 'end' }) + text(w < 480 ? 0 : left, Y + 22, wrap(why, w - (w < 480 ? 0 : left), 13, 500, 1), { size: 13, fill: K.sub });
  }
  return body + ruler(x(100), top - 4, x(100), top + H, '목표 100%', w) + spill + end;
}

/** 달성률 막대. 목표를 100%로 맞춘 축에서 견준다. */
export function rateBars(c) {
  const { w, h, rows, e, u } = c, rate = r => r[e.value] == null || r[e.value] < 0 || !(r[e.target] > 0) ? null : r[e.value] / r[e.target] * 100, rates = rows.map(rate).filter(v => v != null), left = Math.min(w * .3, Math.max(...rows.map(r => textWidth(r[e.label], 14, 700))) + 14), bare = rows.filter(r => !r[e.sum] && r[e.target] == null && r[e.value] != null), sum = rows.find(r => r[e.sum]), diff = r => minus(r[e.value], r[e.target]);
  if (sum && bare.length && Math.abs(total(rows.filter(r => !r[e.sum]).map(r => r[e.value])) - sum[e.value]) < 1e-6 * Math.abs(sum[e.value]) + 1e-9) c.key(['none', `${sum[e.label]} 실적에 목표 없는 ${bare.map(r => r[e.label]).join(', ')} 포함`]);
  c.key((rates.some(v => v < 99.95) || rows.some(r => r[e.value] < 0 && r[e.target] > 0)) && ['hatch', '목표까지 모자란 만큼'], rows.some(r => r[e.value] < 0) && ['note', '적자는 달성률 대신 모자란 금액만 적음']);
  let notes = '';
  if (w < 480) c.room(28 + rows.length * (rows.some(r => wrap(r[e.label], left - 12, 14, 700).length > 1) ? 50 : 38));
  // 넓은 화면에서는 금액 차이를 차례로 이어 붙인다. 합계 줄이 있으면 마지막 자리가 전체의 차이와 만난다.
  const known = rows.filter(r => diff(r) != null), chain = sum && diff(sum) != null && Math.abs(total(known.filter(r => !r[e.sum]).map(diff)) - diff(sum)) < Math.abs(diff(sum)) * .001 + 1e-9, side = w >= 600 && known.length ? 176 : 0, end = side ? w - side - 24 : w, ends = [0], top = 28, step = (h - top) / rows.length;
  if (side) { let run = 0; known.forEach(r => { if (chain && !r[e.sum]) run += diff(r); ends.push(chain && !r[e.sum] ? run : diff(r)); }); }
  // 행이 많아 얇아지면 실적과 목표를 막대 위가 아니라 막대 오른쪽의 칸에 적는다
  const said = r => { const aim = r[e.target] > 0; return `${r[e.value] == null ? '실적 자료 없음' : num(r[e.value], aim ? '' : u)} / ${aim ? num(r[e.target], u) : r[e.target] == null ? '목표 없음' : `목표 ${num(r[e.target], u)}`}`; };
  const rest = r => rate(r) != null ? percent(rate(r)) : r[e.target] < 0 && r[e.value] != null ? `${w < 480 ? '' : '목표보다 '}${gap(r[e.value] - r[e.target], u)}` : r[e.value] < 0 ? '적자' : r[e.target] == null || r[e.value] == null ? '달성률 없음' : '계산 안 함';
  const tight = step < 34, tail = tight ? Math.max(48, ...rows.map(r => rate(r) != null ? textWidth(rest(r), 14, 800) : textWidth(rest(r), 12, 500))) + 14 : 62, column = tight ? Math.max(...rows.map(r => textWidth(said(r), 12, 500))) + 16 : 0, listed = tight && end - tail - column - left > 80, gapW = tight ? Math.max(0, ...known.map(r => textWidth(gap(diff(r)), 12, 800))) + 10 : 8;
  const z = scale(Math.min(...ends), Math.max(...ends), w - side + 8, w - gapW);
  const x = scale(0, Math.max(110, ...rates), left, end - tail - (listed ? column : 0)), bh = Math.min(30, step * (tight ? .58 : .4)), drop = tight ? 0 : 8, marks = [20, 40, 60, 80];
  let run = 0;
  const owed = r => { const v = diff(r); if (!side || v == null) return ''; const own = r[e.sum] || !chain, a = own ? 0 : run, b = own ? v : run + v, i = rows.indexOf(r), j = rows.findIndex((q, k) => k > i && diff(q) != null), y = top + step * (i + .5) + drop, s = gap(v), tw = textWidth(s, 14, 800), on = hot(c, r[e.label]); if (!own) run = b; const half = (z(a) + z(b)) / 2, zero = z(0), m = Math.max(w - side + tw / 2, Math.min(w - tw / 2, Math.abs(half - zero) < tw / 2 + 4 ? zero + (half < zero ? -1 : 1) * (tw / 2 + 5) : half)); return ruled(z, a, b, y - bh / 2, bh, on ? 'red' : r[e.sum] ? 'ink' : v < 0 ? 'hatch' : 'sand', `${r[e.label]} 목표와의 차이|${gap(v, u)}`, []) + (tight ? text(w, y, s, { size: 12, weight: 800, at: 'end', fill: on ? K.red : K.ink }) : text(m, y - bh / 2 - 11, s, { size: 14, weight: 800, at: 'middle', fill: on ? K.red : K.ink, halo: true })) + (chain && !r[e.sum] && j > 0 ? line(z(b), y + bh / 2, z(b), y + step * (j - i) - bh / 2, K.ink, 1.2, '3 3') : ''); };
  const shown = new Set(), draw = rows.map((r, i) => {
    const y = top + step * (i + .5) + drop, on = hot(c, r[e.label]), p = rate(r), aim = r[e.target] > 0;
    const say = said(r), red = r[e.value] < 0;
    const sx = Math.max(0, Math.min(left + 4, end - textWidth(say, 13, 500)));
    if (tight) notes += listed ? text(end - tail + 2, y, say, { size: 12, at: 'end', fill: K.sub }) : '';
    else notes += (x(100) > sx - 6 && x(100) < sx + textWidth(say, 13, 500) + 6 ? plate : text)(sx, y - bh / 2 - 11, say, { size: 13, fill: K.sub, halo: true });
    return text(left - 10, y, wrap(r[e.label], left - 12, tight ? 12 : 14, 700, tight ? 1 : 2), { size: tight ? 12 : 14, weight: on ? 800 : 600, at: 'end' })
      + (aim ? box(x(0), y - bh / 2, x(100) - x(0), bh, red || p != null && p < 99.95 ? 'hatch' : 'paper') + (lack => !side && !tight && x(100) - x(Math.max(0, p)) > textWidth(lack, 13, 800) + 14 && (red || p != null) ? (shown.add(r), plate((x(Math.max(0, p)) + x(100)) / 2 - 1, y, lack, { size: 13, weight: 800, at: 'middle', fill: on ? K.red : K.ink })) : '')(gap(r[e.value] - r[e.target], u)) : '') + (p == null ? text(end, y, rest(r), { size: 12, at: 'end', fill: K.sub }) : ruled(x, 0, p, y - bh / 2, bh, on ? 'red' : r[e.sum] ? 'ink' : 'sand', `${r[e.label]}|${num(r[e.value], u)}, 목표의 ${percent(p)}`, marks) + text(end, y, percent(p), { size: tight ? 14 : 18, weight: 800, at: 'end' })) + owed(r);
  }).join(''), hid = side ? [] : rows.filter(r => r[e.target] > 0 && r[e.value] != null && r[e.value] / r[e.target] < .9995 && !shown.has(r));
  if (hid.length) c.key(['note', `모자란 금액: ${hid.slice(0, 4).map(r => `${r[e.label]} ${gap(r[e.value] - r[e.target], u)}`).join(', ')}${hid.length > 4 ? ` 외 ${hid.length - 4}곳` : ''}`]);
  return (side ? line(z(0), top, z(0), h, K.ink, 2) : '') + draw + ruler(x(100), top, x(100), h, '목표 100%', w) + notes + line(x(0), top, x(0), h, K.ink, 2) + (side ? text(w, 9, wrap(`목표와의 차이${u.trim() ? `(${u.trim()})` : ''}`, side, 12, 700, 1), { size: 12, weight: 700, at: 'end', fill: K.sub }) : '');
}

/** 게이지. 줄자를 지금 값만큼 뽑아 놓는다. 못 뽑은 만큼은 점선으로 남는다. options.steps에 지나온 분기의 몫을 적으면 줄자에 마디가 생기고, 남은 몫을 지난 분기 평균과 견준다. */
export function gauge(c) {
  const { w, h, e, u, o } = c, r = c.rows[0], v = r[e.value], plan = r[e.target], label = o.targetLabel ?? '계획', big = Math.max(v ?? 0, plan ?? 0), full = o.max ?? 100, max = big > full ? (t => t.at(-1) + t[1] - t[0])(ticks(0, big * 1.12, 5)) : full, narrow = (w < 480 && c.room(Array.isArray(o.steps) ? 250 : 0), w < 480), D = narrow ? 74 : Math.min(150, w * .24), x = scale(0, max, D, w - 10), pp = u === '%' ? '%p' : u;
  const steps = v > 0 && Array.isArray(o.steps) && o.steps.every(s => s.value > 0) && Math.abs(total(o.steps.map(s => s.value)) - v) < Math.max(.11, v * .002) ? o.steps : null, avg = steps ? v / steps.length : 0, rest = steps ? +(full - v).toFixed(6) : 0, ahead = rest > 0;
  const band = Math.min(64, c.h * .2), y = ahead ? Math.min(h * .42, h - band - 80 - Math.min(26, h * .09)) : h * .5, body = Math.min(D * .92, h * .42), by = y + band - body, off = gap(minus(v, plan), u), fs = Math.min(46, (D - 16) / textWidth(num(v, v == null ? '' : u), 10, 800) * 10), hot1 = v != null && plan != null;
  // 몸통. 모서리를 접은 상자에 지금 값을 적는다
  let out = `<path d="${points([[0, by + 16], [16, by], [D - 16, by], [D, by + 16], [D, y + band], [0, y + band]], true)}" fill="${K.ink}"${tip(`${r[e.label] ?? '지금 값'}|${num(v, u)}`)}/>` + text(D / 2, by + body * .5, num(v, v == null ? '' : u), { size: fs, weight: 800, at: 'middle', fill: K.paper });
  out += line(D, y + band, x(max), y + band, K.edge, 1.5, '2 4') + line(x(max), y - 6, x(max), y + band + 6, K.ink, 5);
  if (v > 0) {
    out += box(D, y + 4, x(v) - D, band - 8, plan == null ? 'red' : 'sand', `${r[e.label] ?? '실적'}|${num(v, u)}`) + (hot1 && plan >= 0 && v > plan ? box(x(plan), y + 4, x(v) - x(plan), band - 8, 'red', `${label}보다 더|${gap(v - plan, u)}`) : '');
    out += `<path pointer-events="none" d="${Array.from({ length: 51 }, (_, i) => i).filter(i => i && max * i / 50 < v - max * .004).map(i => `M${x(max * i / 50).toFixed(1)} ${(y + 4).toFixed(1)}v${i % 5 ? 6 : 12}`).join('')}" stroke="${plan == null ? 'var(--sc-on-red)' : K.ink}"/>` + `<rect x="${(x(v) - 2).toFixed(1)}" y="${(y + 2).toFixed(1)}" width="5" height="${(band + 8).toFixed(1)}" fill="${K.ink}"/>`;
    let run = 0;
    const whole = steps?.every(s => textWidth(`${s.label} ${num(s.value)}`, 12, 700) < x(s.value) - D - 8), pair = !whole && steps?.every(s => Math.max(textWidth(s.label, 12, 700), textWidth(num(s.value), 12, 700)) < x(s.value) - D - 6) && band > 44;
    if (steps) out += steps.map((s, i) => { const a = x(run), b = x(run += s.value), t = pair ? [s.label, num(s.value)] : [`${s.label} ${num(s.value)}`, s.label, num(s.value)].find(q => textWidth(q, 12, 700) < b - a - 8); return (i ? line(a, y + 4, a, y + band - 4, K.ink, 2) : '') + (t ? text((a + b) / 2, y + band / 2 + (pair ? 6 : 8), t, { size: 12, weight: 700, at: 'middle' }) : ''); }).join('');
  } else if (v != null) out += text(D + 12, y + band / 2, v < 0 ? '0보다 작아 줄자를 뽑지 않음' : '아직 뽑지 않음', { fill: K.sub });
  if (hot1 && plan > v && plan > 0) out += `<rect x="${(x(Math.max(0, v)) + 3).toFixed(1)}" y="${(y + 4).toFixed(1)}" width="${Math.max(1, x(plan) - x(Math.max(0, v)) - 3).toFixed(1)}" height="${(band - 8).toFixed(1)}" fill="${K.rose}" stroke="${K.red}" stroke-width="1.6" stroke-dasharray="4 3"${tip(`${label}까지|${num(plan - v, pp)}`)}/>`;
  if (hot1) out += (s => text(w, Math.min(24, y * .22), `${josa(label, '과', '와')}의 차이`, { size: 13, fill: K.sub, at: 'end' }) + text(w, Math.min(24, y * .22) + s * .5 + 13, off, { size: s, weight: 800, at: 'end', fill: K.red }))(Math.min(38, h * .11, (w - D) * .5 / textWidth(off, 10, 800) * 10));
  else if (plan == null) out += text(w, 12, `${label} 자료 없음`, { fill: K.sub, at: 'end' });
  out += plan != null && plan >= 0 ? ruler(x(plan), x(plan) - textWidth(`${label} ${num(plan, u)}`, 13, 800) / 2 - 12 < D ? by - 10 : y - 12, x(plan), y + band, `${label} ${num(plan, u)}`, w) : '';
  // 줄자 아래에는 끝까지 남은 몫을 지난 평균과 견준다
  if (ahead) {
    const Y = y + band + 34, a = x(v), b = x(full), m = Math.min(b, x(v + avg)), hh = Math.min(26, h * .09), more = rest / avg, n = o.rest ?? '남은 몫', s1 = `${n} ${num(rest, pp)}`, s2 = `지난 ${steps.length}번 평균 ${num(+avg.toFixed(1), pp)}의 ${num(more, '배', 1)}`;
    out += line(a, y + band + 12, a, Y + hh, K.ink, 1, '3 3') + box(a, Y, m - a, hh, 'hatch', `지난 평균|${num(+avg.toFixed(1), pp)}`) + (rest > avg ? box(m, Y, b - m, hh, 'red', `평균보다 더|${gap(+(rest - avg).toFixed(1), pp)}`) : `<rect x="${a.toFixed(1)}" y="${Y.toFixed(1)}" width="${(b - a).toFixed(1)}" height="${hh.toFixed(1)}" fill="none" stroke="${K.ink}" stroke-width="2"/>`) + text(w, Y + hh + 16, s1, { size: 15, weight: 800, at: 'end' }) + text(w, Y + hh + 36, s2, { size: 13, at: 'end', fill: K.sub });
  }
  out += tickText([0, .25, .5, .75, 1].map(k => max * k).filter(t => !ahead || Math.abs(x(t) - x(v)) > 16), x, y + band + 20, t => num(t, u), w, D - 6);
  if (hot1 && v !== plan) c.key(['sand', r[e.label] ?? '실적'], [v < plan ? 'rose' : 'red', v < plan ? `${label}까지 모자란 몫` : `${label}보다 더 한 몫`], ahead && ['hatch', `지난 ${steps.length}번의 평균`], ahead && rest > avg && ['red', '평균보다 더 낼 몫']);
  return out;
}

/** 지표 표. 단위가 다른 지표들의 목표를 물 높이 하나로 맞추고, 지표마다 물 위로 떠오르는지 가라앉는지 흐름을 그린다. 위쪽이 목표보다 나은 쪽이다. 좁거나 지표가 많으면 물을 세로로 세운다. */
export function scoreTable(c) {
  const { w, h, rows, e } = c, names = uniq(rows.map(r => r[e.label])), axis = timeAxis(rows.map(r => r[e.x])), wide = w >= 480 && w / names.length >= 96;
  const info = names.map(n => {
    const own = rows.filter(r => r[e.label] === n), list = axis.xs.map(x => own.find(r => r[e.x] === x) ?? { [e.x]: x }), m = c.o.metrics?.[n] ?? {}, u = m.unit ?? '', v = list.map(r => r[e.value]), known = v.map((q, k) => q == null ? -1 : k).filter(k => k >= 0), goal = list.map(r => r[e.target]).filter(q => q != null).at(-1), side = m.better === 'down' ? -1 : 1;
    if (!known.length) return { n, u, none: true, dev: [] };
    const first = v[known[0]], now = v[known.at(-1)], d = now - first, worse = d * side < 0, bad = worse && (c.o.highlight == null || hot(c, n)), dev = v.map(q => q == null || !goal ? null : Math.max(-100, Math.min(100, (q - goal) / Math.abs(goal) * 100 * side))), last = goal ? (now - goal) / Math.abs(goal) * 100 * side : null;
    const move = known.length < 2 ? '비교 없음' : u === '%' ? gap(d, '%') : first <= 0 || now < 0 ? gap(d, u) : gap(+(d / first * 100).toFixed(1), '%').replace('%p', '%');
    const met = side < 0 ? now <= goal : now >= goal, say = last == null ? goal == null ? '' : met ? '달성' : side < 0 ? '초과' : '미달' : Math.abs(last) < .05 ? '딱 맞음' : `${u === '%' ? num(+Math.abs(now - goal).toFixed(2), '%p') : num(Math.abs(last), '%', Math.abs(last) < 10 ? 1 : 0)} ${side < 0 ? last > 0 ? '낮음' : '초과' : last > 0 ? '나음' : '미달'}`;
    return { n, u, v, side, first, known, goal, now, worse, bad, dev, move, say, late: known.at(-1) < v.length - 1 ? `${shortDate(list[known.at(-1)][e.x])} 기준` : '', holes: known.length < axis.xs.length };
  });
  const all = info.flatMap(p => p.dev).filter(q => q != null), lo = Math.min(-3, ...all), hi = Math.max(3, ...all);
  c.key(all.length && ['line-gold', `목표. ${wide || (names.length <= 7 && w < 480 && axis.xs.length > 2) ? '위로' : '오른쪽으로'} 갈수록 나음, 모두 목표 대비 %`], info.some(p => p.worse) && ['red', c.o.highlight == null ? '나빠진 지표' : `${[].concat(c.o.highlight).join(', ')}, 빨간 테두리도 나빠진 지표`], !wide && info.some(p => p.side < 0) && ['note', `${info.filter(p => p.side < 0).map(p => p.n).join(', ')}: 낮아야 좋음`], ['note', `변화는 ${shortDate(axis.xs[0])}보다`], info.some(p => p.holes || p.none) && ['none', '선이 끊긴 곳은 자료 없음']);
  const badge = (p, x, y, at, fs) => { const tw = textWidth(p.move, fs, 800) + 12, X = at === 'end' ? x - tw : x; return p.worse ? `<rect x="${X.toFixed(1)}" y="${(y - fs * .8).toFixed(1)}" width="${tw.toFixed(1)}" height="${(fs * 1.6).toFixed(1)}" fill="${p.bad ? K.red : 'none'}" stroke="${K.red}" stroke-width="1.5"/>` + text(X + tw / 2, y, p.move, { size: fs, weight: 800, at: 'middle', fill: p.bad ? 'var(--sc-on-red)' : K.ink }) : text(x, y, p.move, { size: fs, weight: 600, at: at === 'end' ? 'end' : 'start', fill: K.sub }); };
  if (wide) {
    const cw = w / names.length, top = 92, y = scale(lo, hi, h - 62, top), zero = y(0), ends = [];
    return info.map((p, i) => {
      const x0 = cw * i, X = x0 + 2, sx = k => x0 + 6 + (cw - 20) * (axis.xs.length > 1 ? axis.at(k) : .5), fs = Math.min(24, (cw - 14) / textWidth(num(p.now, p.u), 10, 800) * 10);
      let out = (i ? line(x0 - 5, 4, x0 - 5, h - 4, K.cross) : '') + text(X, 10, wrap(p.n, cw - 12, 14, 700, 1), { size: 14, weight: 700 });
      if (p.none) return out + text(X, 40, '자료 없음', { fill: K.sub });
      out += text(X, 38, num(p.now, p.u), { size: fs, weight: 800, fill: p.bad ? K.red : K.ink }) + badge(p, X, 66, 'start', 13) + (s => p.side < 0 && textWidth(p.move, 13, 800) + 20 + textWidth(s, 12, 600) < cw - 12 ? text(X + textWidth(p.move, 13, 800) + 20, 66, s, { size: 12, weight: 600, fill: K.sub }) : '')('낮아야 좋음');
      if (!p.goal) return out + text(X, zero + 26, p.goal == null ? '목표 없음' : `목표 ${num(p.goal, p.u)}, ${p.say}`, { size: 12, fill: K.sub });
      // 물 아래로 잠긴 넓이와 물 위로 나온 넓이를 나눠 칠한다
      const at = p.dev.map((q, k) => [sx(k), q]);
      out += at.slice(1).map((b, k) => { const a = at[k]; if (a[1] == null || b[1] == null) return ''; const cut = a[1] * b[1] < 0 ? a[0] + (b[0] - a[0]) * a[1] / (a[1] - b[1]) : null, piece = (l, up) => `<path d="${points(l, true)}" fill="${up ? K.sand : p.bad ? K.rose : K.hatch}" pointer-events="none"/>`, A = [a[0], y(a[1])], B = [b[0], y(b[1])]; return cut == null ? piece([[a[0], zero], A, B, [b[0], zero]], a[1] + b[1] > 0) : piece([[a[0], zero], A, [cut, zero]], a[1] > 0) + piece([[cut, zero], B, [b[0], zero]], b[1] > 0); }).join('');
      const end = p.known.at(-1), notes = wrap(`${p.bad ? `처음 ${num(p.first, p.u)}, ` : ''}목표 ${num(p.goal, p.u)}${p.bad && textWidth(`처음 ${num(p.first, p.u)}, 목표 ${num(p.goal, p.u)}, ${p.say}`, 12, 800) > cw - 12 ? '' : `, ${p.say}`}`, cw - 12, 12, p.bad ? 800 : 600, 2);
      out += trail(at.map(([a, q]) => [a, q == null ? null : y(q)]), p.bad ? K.red : K.ink, p.bad ? 3.5 : 2); if (p.bad && at.length > 2 && p.dev[p.known[0]] != null && p.dev[end] != null) { const s0 = num(p.first, p.u), s1 = num(p.now, p.u), f = p.known[0], low = p.dev[end] < p.dev[f]; if (textWidth(s0, 12, 800) + textWidth(s1, 12, 800) + 12 < cw - 20) ends.push(text(sx(f) - 4, y(p.dev[f]) + (low ? -13 : 14), s0, { size: 12, weight: 800, fill: K.red, halo: true }) + text(sx(end) + 4, y(p.dev[end]) + (low ? 15 : -14), p.side < 0 && textWidth(s0 + s1 + ' 나빠짐', 12, 800) + 24 < cw ? `${s1} 나빠짐` : s1, { size: 12, weight: 800, at: 'end', fill: K.red, halo: true })); }
      if (p.side < 0 && !p.worse && p.dev[end] != null && textWidth('나아짐', 12, 800) < cw * .5) ends.push(text(sx(end) + 4, y(p.dev[end]) - 15, '나아짐', { size: 12, weight: 700, at: 'end', halo: true }));
      if (p.dev[end] != null) ends.push(`<rect x="${(sx(end) - 5).toFixed(1)}" y="${(y(p.dev[end]) - 5).toFixed(1)}" width="10" height="10" fill="${p.bad ? K.red : K.ink}" stroke="${K.paper}" stroke-width="1.5"${tip(`${p.n}|${num(p.now, p.u)}, 목표보다 ${p.say}`)}/>`);
      return out + text(X, h - 24, notes, { size: 12, weight: p.bad ? 800 : 500, fill: p.bad ? K.red : K.sub }) + (p.late ? text(X, h - 24 + notes.length * 7.5 + 8, p.late, { size: 12, fill: K.sub }) : '');
    }).join('') + (all.length ? line(0, zero, w, zero, K.gold, 6) + line(0, zero, w, zero, K.ink, 1.4) : '') + ends.join('');
  }
  if (names.length <= 7 && names.length * 80 <= 560 && w < 480 && axis.xs.length > 2) { const got = pools(c, { info, axis, lo, hi, badge }); if (got) return got; }
  const step = h / names.length, x = scale(lo, hi, 10, w - 10), low = step < 48;
  c.room(names.length * 58);
  return info.map((p, i) => {
    const y = step * i, a = y + Math.min(16, step * .28), b = y + step * .72, vs = low ? 14 : 16;
    let out = line(0, y + step - .5, w, y + step - .5, K.cross);
    if (p.none) return out + text(0, a, wrap(p.n, w * .5, 13, 700, 1), { weight: 700 }) + text(w, a, '자료 없음', { at: 'end', fill: K.sub });
    const bw = textWidth(p.move, 12, 800) + 12, vw = textWidth(num(p.now, p.u), vs, 800), room = w - bw - vw - 20, name = wrap(p.n, room, 13, 700, 1), tw = textWidth(name[0], 13, 700), hit = p.goal == null ? '목표 없음' : `목표 ${num(p.goal, p.u)}`, after = p.goal ? [p.say, p.late].filter(Boolean).join(', ') : '', aim = [`${hit}${after && `, ${after}`}`, after || hit, p.say].find(s => tw + 8 + textWidth(s, 12, 500) < room) ?? '';
    out += text(0, a, name, { weight: p.bad ? 800 : 700 }) + text(tw + 8, a, aim, { size: 12, weight: p.bad ? 700 : 500, fill: p.bad ? K.red : K.sub }) + text(w - bw - 6, a, num(p.now, p.u), { size: vs, weight: 800, at: 'end', fill: p.bad ? K.red : K.ink }) + badge(p, w, a, 'end', 12);
    if (!p.goal) return out;
    const f = x(p.dev[p.known[0]]), t = x(p.dev[p.known.at(-1)]), d = Math.sign(t - f) || 1, color = p.bad ? K.red : K.ink, far = Math.abs(t - f), hh = Math.min(9, step * .16);
    out += line(x(0), b - hh - 2, x(0), b + hh + 2, K.gold, 6) + line(x(0), b - hh - 2, x(0), b + hh + 2, K.ink, 1.4) + line(f, b, t - d * Math.min(9, far), b, color, p.bad ? 5 : 3) + (far > 12 ? `<rect x="${(f - 4).toFixed(1)}" y="${(b - 4).toFixed(1)}" width="8" height="8" fill="${K.paper}" stroke="${color}" stroke-width="2"/>` : '') + (far > 3 ? `<path d="${points([[t, b], [t - d * 11, b - 7], [t - d * 11, b + 7]], true)}" fill="${color}"${tip(`${p.n}|목표보다 ${p.say}`)}/>` : `<rect x="${(t - 4).toFixed(1)}" y="${(b - 4).toFixed(1)}" width="8" height="8" fill="${color}"/>`);
    // 나빠진 지표는 화살이 떠난 자리에 처음 값을 적는다
    const was = `처음 ${num(p.first, p.u)}`, ww = textWidth(was, 12, 700), X = d > 0 ? f - 10 - ww : f + 10;
    return out + (p.bad && far > 3 && X >= 0 && X + ww <= w ? text(X, b, was, { size: 12, weight: 700, fill: K.red, halo: true }) : '');
  }).join('');
}

/** 좁은 화면의 지표 표. 지표마다 물 한 칸을 가로로 펴고 모든 주의 흐름을 그린다. */
export function pools(c, { info, axis, lo, hi, badge }) {
  const { w, h } = c, step = h / info.length;
  c.room(info.length * 82);
  return info.map((p, i) => {
    const y0 = step * i, a = y0 + 12, head = 28, y = scale(lo, hi, y0 + step - 10, y0 + head + 2), sx = k => 4 + (w - 12) * axis.at(k), zero = y(0);
    let out = i ? line(0, y0 - 1, w, y0 - 1, K.cross) : '';
    if (p.none) return out + text(0, a, wrap(p.n, w * .5, 13, 700, 1), { weight: 700 }) + text(w, a, '자료 없음', { at: 'end', fill: K.sub });
    const bw = textWidth(p.move, 12, 800) + 12, vw = textWidth(num(p.now, p.u), 16, 800), room = w - bw - vw - 20, name = wrap(p.n, room, 13, 800, 1), tw = textWidth(name[0], 13, 800), aim = p.goal == null ? '목표 없음' : `목표 ${num(p.goal, p.u)}`, note = [p.bad && `처음 ${num(p.first, p.u)}, ${aim}`, p.bad && `처음 ${num(p.first, p.u)}`, `${aim}${[p.say, p.late].filter(Boolean).length ? `, ${[p.say, p.late].filter(Boolean).join(', ')}` : ''}`, aim, p.say].filter(Boolean).find(s => tw + 8 + textWidth(s, 12, 500) < room) ?? '';
    out += text(0, a, name, { weight: 800 }) + text(tw + 8, a, note, { size: 12, weight: p.bad ? 700 : 500, fill: p.bad ? K.red : K.sub }) + text(w - bw - 6, a, num(p.now, p.u), { size: 16, weight: 800, at: 'end', fill: p.bad ? K.red : K.ink }) + badge(p, w, a, 'end', 12);
    if (!p.goal) return out;
    const at = p.dev.map((q, k) => [sx(k), q]), end = p.known.at(-1);
    out += p.dev.slice(1).map((q, k) => { const o = p.dev[k]; if (q == null || o == null) return ''; const m = o * q < 0 ? sx(k) + (sx(k + 1) - sx(k)) * o / (o - q) : null, piece = (l, up) => `<path d="${points(l, true)}" fill="${up ? K.sand : p.bad ? K.rose : K.hatch}" pointer-events="none"/>`, A = [sx(k), y(o)], B = [sx(k + 1), y(q)]; return m == null ? piece([[A[0], zero], A, B, [B[0], zero]], o + q > 0) : piece([[A[0], zero], A, [m, zero]], o > 0) + piece([[m, zero], B, [B[0], zero]], q > 0); }).join('') + line(0, zero, w, zero, K.gold, 5) + line(0, zero, w, zero, K.ink, 1.2) + trail(at.map(([X, q]) => [X, q == null ? null : y(q)]), p.bad ? K.red : K.ink, p.bad ? 3 : 2);
    return out + `<rect x="${(sx(end) - 4.5).toFixed(1)}" y="${(y(p.dev[end]) - 4.5).toFixed(1)}" width="9" height="9" fill="${p.bad ? K.red : K.ink}" stroke="${K.paper}" stroke-width="1.5"${tip(`${p.n}|${num(p.now, p.u)}, 목표보다 ${p.say}`)}/>`;
  }).join('');
}

/** 손익분기. 매출선이 비용선을 넘는 자리에 깃발을 꽂고, 바닥에는 판매량을 칸으로 잘라 몇 칸이 고정비를 갚고 몇 칸이 이익으로 남는지 보인다. 팔수록 손해면 손익분기 없음으로 적는다. */
export function breakEven(c) { return pit(c) ?? crossing(c); }

/** 고정비를 땅에 판 구덩이로 놓는다. 하나 팔 때 남는 돈을 한 층씩 넣어, 땅까지 차오르는 판매량이 손익분기이고 땅 위로 솟은 층이 이익이다. */
export function pit(c) {
  const { w, h, e, u, o } = c, r = c.rows[0], [fixed, price, cost, plan] = [r[e.fixed], r[e.price], r[e.variable], r[e.plan]];
  if ([fixed, price, cost, plan].some(v => v == null || v < 0) || !(price > cost) || !fixed || !plan || h < 200) return null;
  const each = price - cost, bep = fixed / each, uq = o.quantityUnit ?? '', most = Math.max(plan, bep), over = plan - bep, small = w < 480;
  if (plan > bep * 3 || bep > plan * 6) return null;
  const top = over > 0 ? 34 : 56, foot = h - 24, y = scale(0, most, foot, top), ground = y(bep), left = small ? 46 : 62, pw = small ? w * .4 : Math.min(230, w * .37), right = left + pw, step = (q => q[1] - q[0])(ticks(0, most, small ? 12 : 18)), cut = (a, b) => Array.from({ length: Math.ceil(most / step) }, (_, k) => k * step).filter(q => q > a + most * 1e-6 && q < b - most * 1e-6), full = Math.min(plan, bep), marks = ticks(0, most, 4).filter(m => Math.abs(y(m) - ground) > 14), money = num(Math.abs(over) * each, u);
  c.key(['hatch', '고정비를 메운 층'], over > 0 && ['red', '땅 위로 남은 층, 이익'], over < 0 && ['none', '아직 못 메운 깊이'], ['note', `한 층이 ${num(step, uq)}, ${num(step * each, u)}`]);
  // 땅. 구덩이 자리만 비운다
  let out = `<path d="M0 ${ground.toFixed(1)}H${left.toFixed(1)}V${foot.toFixed(1)}H${right.toFixed(1)}V${ground.toFixed(1)}H${w.toFixed(1)}V${h.toFixed(1)}H0Z" fill="${K.sand}"/>` + ruled(y, 0, full, left, pw, 'hatch', `고정비를 메운 몫|${num(full, uq)}, ${num(full * each, u)}`, [], true) + cut(0, full).map(q => line(left, y(q), right, y(q), K.edge, 1.2)).join('');
  if (over > 0) out += ruled(y, bep, plan, left, pw, 'red', `이익으로 남는 몫|${num(over, uq)}, ${money}`, cut(bep, plan), true);
  out += `<path d="M0 ${ground.toFixed(1)}H${left.toFixed(1)}V${foot.toFixed(1)}H${right.toFixed(1)}V${ground.toFixed(1)}H${w.toFixed(1)}" fill="none" stroke="${K.ink}" stroke-width="2.6"/>`;
  if (over < 0) out += line(left, ground, right, ground, K.red, 2, '5 4');
  // 왼쪽 자는 판매량이다
  out += marks.map(m => line(left - 6, y(m), left, y(m), K.ink) + text(left - 10, y(m), num(m), { size: 12, at: 'end' })).join('') + text(left + pw / 2, foot + 13, `판매량(${uq || '개'})`, { size: 12, weight: 700, at: 'middle' });
  // 구덩이의 깊이가 고정비다
  const x0 = right + (small ? 12 : 22), rw = w - x0, deep = foot - ground, tellY = ground + Math.min(26, deep / 2);
  if (deep > 40) out += line(x0, ground + 6, x0, foot, K.ink, 1.6) + line(x0 - 5, ground + 6, x0 + 5, ground + 6, K.ink, 1.6) + line(x0 - 5, foot, x0 + 5, foot, K.ink, 1.6) + text(x0 + 12, small ? ground + 20 : tellY, small ? ['구덩이는', `고정비 ${num(fixed, u)}`] : `구덩이의 깊이는 고정비 ${num(fixed, u)}`, { weight: 700, size: 13 });
  else c.key(['note', `구덩이의 깊이는 고정비 ${num(fixed, u)}`]);
  // 한 층이 어디서 나오는지 단가를 갈라 보인다
  const bx = x0 + 12, bw = rw - 12, by = ground + 76;
  if (!small && foot - by > 50 && bw > 190) { const mid = bx + bw * cost / price, own = [`변동비 ${num(cost)}`, `남는 돈 ${num(+each.toPrecision(6))}`], fits = [mid - bx, bx + bw - mid].every((q, i) => textWidth(own[i], 12, 700) + 6 < q); out += text(bx, by - 13, `${num(1, uq)} 팔 때마다 매출 ${num(price, u)}`, { size: 12, weight: 700 }) + box(bx, by, mid - bx, 28, 'paper', own[0]) + box(mid, by, bx + bw - mid, 28, 'hatch', own[1]) + (fits ? text((bx + mid) / 2, by + 14, own[0], { size: 12, weight: 700, at: 'middle' }) + plate((mid + bx + bw) / 2, by + 14, own[1], { size: 12, weight: 700, at: 'middle' }) : (c.key(['note', own.join(', ')]), '')) + (foot - by > 66 ? text(bx, by + 46, '남는 돈만 구덩이로 들어감', { size: 12, fill: K.sub }) : ''); }
  const gs = `땅에 닿는 ${num(bep, uq)}`, flagY = ground - 17;
  if (over > 0) {
    const mid = (y(plan) + ground) / 2, s = `이익 ${money}`, tight = Math.abs(mid - flagY) < 24;
    out += text(x0, tight ? flagY - 26 : mid - (ground - y(plan) > 70 ? 8 : 14), s, { size: small ? 15 : 19, weight: 800, fill: K.red });
  } else if (over < 0) out += text(left + pw / 2, (y(plan) + ground) / 2, y(plan) - ground > 34 ? [`${num(-over, uq)} 모자람`, `손실 ${money}`] : `손실 ${money}`, { size: 13, weight: 800, at: 'middle', fill: K.red });
  else out += '';
  out += text(x0, flagY, small ? `손익분기 ${num(bep, uq)}` : `손익분기 ${num(bep, uq)}에서 땅까지 참`, { size: small ? 13 : 14, weight: 800 });
  const ps = `계획 ${num(plan, uq)}`, tw = textWidth(ps, 12, 700) + 14, py = y(plan), px = left, ty = over < 0 ? py + 4 : py - 24;
  return out + line(left - 8, py, right + 8, py, K.gold, 6) + line(left - 8, py, right + 8, py, K.ink, 1.4) + `<rect x="${px.toFixed(1)}" y="${ty.toFixed(1)}" width="${tw.toFixed(1)}" height="21" fill="${K.gold}" stroke="${K.ink}"/>` + text(px + tw / 2, ty + 10.5, ps, { size: 12, weight: 700, at: 'middle', fill: 'var(--sc-on-gold)' });
}

/** 매출선과 비용선의 만남. 계획이 없거나 남는 돈이 없을 때 그린다. */
export function crossing(c) {
  const { w, h, e, u } = c, r = c.rows[0], [fixed, price, cost] = [r[e.fixed], r[e.price], r[e.variable]], plan = r[e.plan], lost = [e.fixed, e.price, e.variable].filter(k => r[k] == null);
  if (lost.length) throw new Error(`자료 없음: ${lost.join(', ')}. 이 값이 있어야 손익분기점을 셈할 수 있습니다.`);
  if ([fixed, price, cost, plan].some(v => v < 0)) throw new Error('고정비, 단가, 변동비, 계획 판매량은 0 이상으로 적어 주세요.');
  const ok = price > cost, bep = ok ? fixed / (price - cost) : null, max = c.o.max ?? ((Math.max(plan ?? 0, bep ?? 0) || (price ? fixed / price * 2 : 1)) * 1.35), sum = q => fixed + cost * q, most = Math.max(price * max, sum(max));
  const left = Math.max(46, textWidth(num(ticks(0, most, 4).at(-1)), 12, 500) + 14), x = scale(0, max, left, w - 6), y = scale(0, ok ? Math.max(price * max, fixed) : most, h - (ok ? 58 : 44), 28), base = y(0), xt = ticks(0, max, w < 480 ? 4 : 6), yt = ticks(0, ok ? price * max : most, 4), uq = c.o.quantityUnit ?? '';
  if (plan == null) c.key(['none', '계획 판매량은 자료 없음']);
  let out = crosses(xt.map(x), yt.map(y)) + tickText(xt, x, base + 14, t => num(t), w) + yt.map(t => text(left - 8, y(t), num(t), { size: 12, at: 'end', fill: K.sub })).join('') + text(w - 6, ok ? base + 14 : h - 10, ok && x(xt.at(-1)) > w - 6 - textWidth(`판매량(${uq})`, 12, 500) - 14 ? '' : `판매량(${uq})`, { size: 12, at: 'end', fill: K.sub }) + (plan == null || x(plan) > 110 ? text(0, 10, u.trim(), { size: 12, fill: K.sub }) : (c.key(['note', `세로축 단위는 ${u.trim()}`]), ''));
  out += ok ? shape([[x(0), y(0)], [x(bep), y(price * bep)], [x(0), y(fixed)]], 'hatch', '손실 구간') + shape([[x(bep), y(price * bep)], [x(max), y(price * max)], [x(max), y(sum(max))]], 'rose', '이익 구간') : shape([[x(0), y(0)], [x(max), y(price * max)], [x(max), y(sum(max))], [x(0), y(fixed)]], 'hatch', '손실 구간');
  out += line(x(0), y(fixed), x(max), y(sum(max)), K.ink, 2.5) + line(x(0), y(0), x(max), y(price * max), K.red, 4) + line(left, y(0), w, y(0), K.ink, 2);
  if (plan != null) { const left = price * plan - sum(plan), s = `${left < 0 ? '손실' : '이익'} ${num(Math.abs(left), u)}`, tw = textWidth(s, 13, 800); out += ruler(x(plan), 26, x(plan), y(0), `계획 ${num(plan, uq)}`, w) + line(x(plan), y(price * plan), x(plan), y(sum(plan)), K.red, 7) + text(Math.min(x(plan) + 10, w - (x(plan) + 10 + tw > w ? textWidth(num(Math.abs(left), u), 13, 800) : tw)), Math.min(y(0) - 24, y(Math.min(sum(plan), price * plan)) + 30), x(plan) + 10 + tw > w ? s.split(/ (.*)/).slice(0, 2) : s, { weight: 800, halo: true }); }
  // 한 대가 남기는 돈은 늘 같다. 그래서 같은 크기의 칸으로 고정비를 갚은 칸과 이익으로 남은 칸을 센다.
  if (ok) {
    const top = base + 28, tall = 22, step = (q => q[1] - q[0])(ticks(0, max, w < 480 ? 14 : 26)), cut = (a, b) => Array.from({ length: Math.ceil(max / step) }, (_, k) => k * step).filter(q => q > a && q < b), paid = plan == null ? bep : Math.min(plan, bep), far = plan == null ? 0 : plan - bep, spare = `${far > 0 ? '여유' : '부족'} ${num(Math.abs(far), uq)}`, own = `고정비를 갚는 ${num(bep, uq)}`;
    c.key(['note', `바닥의 한 칸은 ${num(step, uq)}`]);
    out += (paid > 0 ? ruled(x, 0, paid, top, tall, 'hatch', `고정비를 갚는 몫|${num(paid, uq)}`, cut(0, paid)) : '') + (far > 0 ? ruled(x, bep, plan, top, tall, 'red', `이익으로 남는 몫|${num(far, uq)}, ${num(far * (price - cost), u)}`, cut(bep, plan)) : far < 0 ? `<rect x="${x(plan).toFixed(1)}" y="${top.toFixed(1)}" width="${(x(bep) - x(plan)).toFixed(1)}" height="${tall}" fill="${K.paper}" stroke="${K.red}" stroke-width="1.6" stroke-dasharray="4 3"${tip(`손익분기까지|${spare}`)}/>` : '');
    const say = far > 0 ? own : `고정비를 갚은 ${num(paid, uq)}`, sw = textWidth(say, 12, 700), edge = x(Math.max(plan ?? 0, bep)) + 9, tw = textWidth(spare, 13, 800);
    if (paid > 0 && sw + 14 < x(paid) - x(0)) out += plate((x(0) + x(paid)) / 2, top + tall / 2, say, { size: 12, weight: 700, at: 'middle' });
    if (far) out += edge + tw < w ? text(edge, top + tall / 2, spare, { weight: 800, fill: K.red }) : (c.key([far > 0 ? 'red' : 'note', `손익분기까지 ${spare}`]), '');
    out += line(x(bep), base + 21, x(bep), top + tall, K.red, 1.6, '3 3');
  }
  // 고정비는 두 선 사이에 들어갈 때만 안에 적고, 좁으면 비용선 위로 올린다
  const said = `고정비 ${num(fixed, u)}`, sw = textWidth(said, 13, 600), q = (sw + 14) / (x(1) - x(0)), [hi, lo, low] = [y(sum(q)), y(price * q), y(fixed)], above = lo - low <= 26, fw = textWidth(`손익분기 ${num(bep ?? 0, uq)}`, 14, 800) + 30, own = w < 480 || (plan != null && x(plan) < x(0) + sw + 24) || (above && ok && x(bep) - fw < x(0) + sw + 14) ? (c.key(['note', said]), '') : text(x(0) + 8, lo - low > 26 ? (lo + low) / 2 : hi - 14, said, { weight: 600, halo: true });
  out += (k => text(x(max * k), y(sum(max * k)) - 18, '총비용', { weight: 700, at: 'end', halo: true }))(w >= 480 ? .42 : ok && bep < max * .2 ? .6 : .26) + (low => text(low ? x(bep * .5) + 12 : x(max * (ok ? .87 : .52)) - 8, Math.min(y(0) - 14, low ? y(price * bep * .5) + 12 : y(price * max * (ok ? .87 : .52)) + (ok ? -12 : 18)), '매출', { weight: 800, at: low ? 'start' : 'end', halo: true }))(w < 480 && ok && bep > max * .3) + own;
  return out + (ok ? flag(x(bep), y(price * bep), `손익분기 ${num(bep, uq)}`, w, { left: true, pole: 22 }) : text(left + 14, 52, wrap('손익분기 없음. 하나 팔 때마다 손해가 커집니다.', w - left - 24, 14, 800, 2), { size: 14, weight: 800, fill: K.red, halo: true }));
}

/** 묶은 막대 위에 따로 놓는 비율 칸. 금액과 비율을 한 축에 겹치지 않고 위아래로 나눠 견준다. */
export function rateStrip(c, xs, gw, top, h) {
  const { rows, e, o } = c, of = (x, s) => rows.find(r => r[e.x] === x && r[e.rate] != null && (s == null || r[e.series] === s))?.[e.rate] ?? null, ss = e.series ? uniq(rows.filter(r => r[e.rate] != null).map(r => r[e.series])) : [];
  // 같은 자리에서 계열마다 비율이 다르면 계열마다 선을 따로 긋는다
  const split = ss.length > 1 && xs.some(x => new Set(ss.map(s => of(x, s)).filter(v => v != null)).size > 1), sets = split ? ss : [null], u = o.rateUnit ?? '%', known = xs.flatMap(x => sets.map(s => of(x, s))).filter(v => v != null), d = places(known);
  if (!known.length) return text(0, top + 9, `${o.rateLabel ?? e.rate} 자료 없음`, { size: 12, fill: K.sub });
  if (split) c.key(['line-ink', `${o.rateLabel ?? e.rate} ${ss.at(-1)}`], ['line-edge', `${o.rateLabel ?? e.rate} ${ss.slice(0, -1).join(', ')}`]);
  const y = scale(Math.min(...known), Math.max(...known), top + h - (split ? 24 : 12), top + 40);
  return `<rect x="0" y="${top}" width="${c.w}" height="${h}" fill="${K.sand}" opacity=".35"/>` + text(8, top + 12, o.rateLabel ?? e.rate, { size: 12, weight: 700 }) + sets.map((s, k) => {
    const last = k === sets.length - 1, v = xs.map(x => of(x, s)), p = v.map((q, i) => [gw * (i + .5), q == null ? null : y(q)]);
    return trail(p, last ? K.ink : K.edge, last ? 2.5 : 2) + p.map(([a, b], i) => { if (b == null) return last ? text(a, top + h - 14, '자료 없음', { size: 12, at: 'middle', fill: K.sub }) : ''; const on = last && hot(c, xs[i]), rival = split ? sets.filter(q => q !== s).map(q => of(xs[i], q)).filter(q => q != null) : [], under = rival.length && v[i] < Math.max(...rival); return `<rect x="${(a - 5).toFixed(1)}" y="${(b - 5).toFixed(1)}" width="10" height="10" fill="${on ? K.red : last ? K.ink : K.edge}"/>` + text(a, b + (under ? 15 : -15), num(v[i], u, d, true), { size: last ? 13 : 12, weight: on ? 800 : last ? 700 : 500, at: 'middle', halo: true }); }).join('');
  }).join('');
}

/** 기한을 넘는 띠. 띠의 두께가 건수다. 이어진 것은 기한선을 넘어 끝까지 가고, 끝난 것은 선에서 찢기고, 정하지 못한 것은 점선으로 남는다. */
export function crossingBands(c) {
  const { w, e, u } = c, cut = c.o.deadline, rows = parts(c, e.value, e.label).filter(r => r[e.value] > 0), small = w < 480, keep = rows.filter(r => hot(c, r[e.label])), wait = rows.filter(r => [].concat(cut?.waiting ?? []).includes(r[e.label])), gone = rows.filter(r => !keep.includes(r) && !wait.includes(r));
  if (!cut?.label || keep.length !== 1 || !gone.length || rows.length > 5 || wait.includes(keep[0])) return null;
  const all = total(rows.map(r => r[e.value])), top = 34, foot = wait.length ? 30 : 8;
  if (small) c.room(top + 250 + foot);
  const list = [...keep, ...wait, ...gone], H = c.h - top - foot, k = (H - 14 * (list.length - 1)) / all, G = small ? w * .3 : w * .32, last = small ? w : w - 4, unitH = k, share = r => num(r[e.value] / all * 100, '%', 0);
  if (list.some(r => r[e.value] * k < 15)) return null;
  c.key(['red', `${keep[0][e.label]}, ${cut.label} 너머로 이어짐`], wait.length && ['hatch', wait.map(r => r[e.label]).join(', ')], ['sand', `${gone.map(r => r[e.label]).join(', ')}, 만료일에서 끊김`.replace('만료일', cut.label)], ['note', `띠의 두께가 ${e.value}${u.trim() ? `(${u.trim()})` : ''}`]);
  let out = '', y = top, side = top + 14 * (list.length - 1) / 2;
  const say = r => `${num(r[e.value], u)}`, notch = (x, a, b, d) => { const m = Math.max(2, Math.round((b - a) / 9)), s = (b - a) / m; return Array.from({ length: m }, (_, i) => [[x + (i % 2 ? d : 0), a + s * i], [x + (i % 2 ? 0 : d), a + s * (i + .5)]]).flat().concat([[x, b]]); };
  list.forEach(r => {
    const t = r[e.value] * k, a = side, y0 = y, on = keep.includes(r), hold = wait.includes(r), tone = on ? K.red : hold ? K.hatch : K.sand, bend = small ? 26 : 60, stop = on || hold ? G : G - 16, neck = G - bend, tag = `${r[e.label]}|${num(r[e.value], u)} (${share(r)})`;
    // 왼쪽은 한 묶음으로 붙어 있다가 기한 앞에서 셋으로 벌어진다. 두께는 끝까지 같다
    const upper = `M0 ${a.toFixed(1)}H${(neck * .5).toFixed(1)}C${(neck * .5 + bend * .8).toFixed(1)} ${a.toFixed(1)} ${(stop - bend * .8).toFixed(1)} ${y0.toFixed(1)} ${stop.toFixed(1)} ${y0.toFixed(1)}`, back = `C${(stop - bend * .8).toFixed(1)} ${(y0 + t).toFixed(1)} ${(neck * .5 + bend * .8).toFixed(1)} ${(a + t).toFixed(1)} ${(neck * .5).toFixed(1)} ${(a + t).toFixed(1)}H0Z`, end = on ? [[last - 14, y0], [last, y0 + t / 2], [last - 14, y0 + t], [G, y0 + t]] : hold ? [[G, y0], [G, y0 + t]] : [...notch(G - 16, y0, y0 + t, 8), [G - 16, y0 + t]];
    out += `<path d="${upper}L${end.map(p => p.map(q => q.toFixed(1)).join(' ')).join('L')}${back}" fill="${tone}" stroke="${on ? K.red : K.edge}"${tip(tag)}/>`;
    if (hold) out += `<path d="${points([[G, y0], [last - 14, y0], [last, y0 + t / 2], [last - 14, y0 + t], [G, y0 + t]])}" fill="none" stroke="${K.ink}" stroke-width="1.4" stroke-dasharray="5 4"/>`;
    // 열 건마다 금을 그어 셀 수 있게 한다
    const ten = [100, 50, 20, 10, 5, 2, 1].find(q => r[e.value] / q >= 2 && q * unitH > 8) ?? 0;
    if (on && ten) for (let q = ten; q < r[e.value] - 1e-9; q += ten) out += line(G + (small ? 8 : 12), y0 + q * k, last - 16, y0 + q * k, 'var(--sc-on-red)', .8, '1 5');
    const X = G + (small ? 12 : 22), cy = y0 + t / 2;
    if (on) { const s = say(r), fs = Math.min(small ? 44 : 72, t * .5, (last - X - 24) / textWidth(s, 10, 800) * 10), nw = Math.max(textWidth(s, fs, 800), textWidth(`${r[e.label]} ${share(r)}`, 16, 700)) + 16; out += `<rect x="${(X - 6).toFixed(1)}" y="${(cy - fs * .5 - 26).toFixed(1)}" width="${nw.toFixed(1)}" height="${(fs + 40).toFixed(1)}" fill="${K.red}" pointer-events="none"/>` + text(X, cy - fs * .5 - 10, `${r[e.label]} ${share(r)}`, { size: 16, weight: 700, fill: 'var(--sc-on-red)' }) + text(X, cy + 10, s, { size: fs, weight: 800, fill: 'var(--sc-on-red)' }); }
    else { const s = `${r[e.label]} ${say(r)}(${share(r)})`, fs = [16, 14, 13, 12].slice(small || t < 22 ? 1 : 0).find(q => textWidth(s, q, 700) < last - X - 16) ?? 12, room = last - X - 16; out += text(X, cy, textWidth(s, fs, 700) < room ? s : t + 14 > 30 ? wrap(s, room, 12, 700, 2) : wrap(s, room, 12, 700, 1), { size: fs, weight: 700 }); }
    side += t; y += t + 14;
  });
  const span = side - top - 14 * (list.length - 1) / 2, mid = top + 14 * (list.length - 1) / 2 + span / 2;
  out += `<rect x="4" y="${(mid - 20).toFixed(1)}" width="${(Math.max(textWidth(cut.short ?? '전체', 13, 800), textWidth(num(all, u), 13, 800)) + 13).toFixed(1)}" height="40" fill="${K.paper}" stroke="${K.ink}"/>` + text(10, mid, [cut.short ?? '전체', num(all, u)], { size: 13, weight: 800 });
  out += ruler(G, 20, G, y - 6, cut.label, w);
  if (wait.length) { const w1 = total(wait.map(r => r[e.value])), best = keep[0][e.value] + w1, s = [`${josa(wait.map(r => r[e.label]).join(', '), '이', '가')} 모두 이어지면 ${num(best, u)}, 모두 끊기면 ${num(keep[0][e.value], u)}`, `최종 ${num(keep[0][e.value])}~${num(best, u)}`].find(s => textWidth(s, 14, 700) < w); if (s) out += text(w, c.h - 10, s, { size: 14, weight: 700, at: 'end' }); }
  return out;
}
