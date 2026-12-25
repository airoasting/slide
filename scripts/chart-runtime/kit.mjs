/**
 * 차트를 그리는 공통 부품. 바깥 라이브러리를 쓰지 않는다.
 *
 * 그림 규칙
 * - 빨강은 결론에 해당하는 항목, 노랑은 목표나 평균 같은 기준선, 모래색과 빗금은 나머지에만 쓴다.
 * - 결론 값에는 깃발을, 기준선에는 노란 자를 단다. 막대에는 자처럼 눈금 홈을 판다.
 * - 격자는 선 대신 모눈의 십자만 남긴다. 모서리는 각지게, 바닥선은 굵게 그린다.
 *
 * 함수 하나하나가 차트 프롬프트에 그대로 실리므로 바깥 변수에 기대지 않고 짧게 쓴다.
 */

export const K = { red: 'var(--sc-red)', rose: 'var(--sc-rose)', gold: 'var(--sc-gold)', ink: 'var(--sc-ink)', sub: 'var(--sc-sub)', edge: 'var(--sc-edge)', sand: 'var(--sc-sand)', cross: 'var(--sc-cross)', paper: 'var(--sc-paper)', hatch: 'url(#sc-hatch)' };

/** 화면에 나가는 글자는 모두 여기를 지난다. spec.words에 낱말 표가 있으면 코드가 만든 한글을 그 말로 바꾼다. 표의 {}는 숫자나 이름이 들어가는 자리이고, 옮긴 글에서 {1}, {2}로 순서를 바꿀 수 있다. */
export function say(s) {
  s = String(s ?? '').replace(/\{\}/g, '');
  const words = say.words, pp = words?.['%p'];
  const last = t => pp ? t.split('%p').join(pp) : t; // %p는 다른 말을 다 옮긴 뒤에 바꾼다
  if (!words || !/[가-힣]/.test(s)) return last(s);
  if (s.includes('|')) return s.split('|').map(say).join('|');
  if (say.from !== words) {
    say.from = words; say.memo = new Map();
    say.rules = Object.keys(words).filter(k => k.includes('{}')).sort((a, b) => b.replace(/\{\}/g, '').length - a.replace(/\{\}/g, '').length).map(k => [new RegExp(`^${k.split('{}').map(q => q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('(.+?)')}$`), words[k]]);
    say.plain = Object.keys(words).filter(k => !k.includes('{}')).sort((a, b) => b.length - a.length);
  }
  if (say.memo.has(s)) return say.memo.get(s);
  let out = words[s];
  if (out == null) for (const [rule, to] of say.rules) { const m = s.match(rule); if (m) { let n = 0; out = to.replace(/\{(\d?)\}/g, (_, k) => say(m[k || ++n])); break; } }
  out ??= say.plain.reduce((t, k) => t.split(k).join(words[k]), s);
  out = last(out);
  say.memo.set(s, out);
  return out;
}

/** 태그에 넣을 글자. 낱말 표가 있는데도 한글이 남으면 say.left에 모은다. 줄을 나눈 조각은 온전한 글로 이미 모았으므로 뺀다. */
export function esc(s) { const t = say(s); if (say.words && /[가-힣]/.test(t) && !say.bits?.has(t)) (say.left ??= new Set()).add(t); return t.replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[m]); }

/** 숫자를 한국식 자릿수와 단위로 적는다. 빈 값은 0으로 채우지 않는다. */
export function num(v, unit = '', digits, fixed = false) {
  if (v == null || v === '' || Number.isNaN(+v)) return '자료 없음';
  return (+v).toLocaleString('ko-KR', { maximumFractionDigits: digits ?? precision(v), minimumFractionDigits: fixed ? digits : 0 }).replace(/^-0$/, '0').replace(/^(-?)(.*)$/, (_, sign, n) => sign + (unit.includes('{}') ? unit.replace('{}', () => n) : n + unit));
}

/** 두 값의 차이. 비율끼리의 차이는 %p로 적고, 한쪽이 비면 셈하지 않는다. */
export function gap(v, unit = '') { return (v > 0 ? '+' : '') + num(v, unit === '%' ? '%p' : unit); }

export function textWidth(s, size = 13, weight = 600) {
  const pen = textWidth.pen ??= document.createElement('canvas').getContext('2d');
  pen.font = `${weight} ${size}px ${textWidth.face ?? '"Pretendard Variable", Pretendard, "SL Malgun", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif'}`;
  return pen.measureText(say(s)).width;
}

/** 어절 단위로 줄을 나눈다. 정한 줄 수를 넘으면 말줄임표를 붙이고, 온전한 이름을 wrap.cut에 남겨 범례에 적게 한다. */
export function wrap(s, width, size = 13, weight = 600, max = 2) {
  s = say(s);
  const out = [''];
  for (const word of String(s).split(' ')) {
    const last = out.at(-1), next = last ? last + ' ' + word : word;
    if (textWidth(next, size, weight) <= width) { out[out.length - 1] = next; continue; }
    if (last) out.push('');
    // 붙여 쓴 긴 이름은 본부, 센터 같은 말 앞에서 끊고, 한 글자만 남기지 않는다
    const end = word.match(/^(.{2,}?)(사업본부|추진단|사업부|본부|부문|센터|지점|하우스|시스템|엔지니어링|소프트웨어|머티리얼즈|로지스틱스|이노베이션|솔루션)$/)?.slice(1);
    if (end && end.every(q => textWidth(q, size, weight) <= width)) { out[out.length - 1] = end[0]; out.push(end[1]); continue; }
    let piece = '';
    for (const ch of word) {
      if (piece && textWidth(piece + ch, size, weight) > width) { out[out.length - 1] = piece; out.push(''); piece = ''; }
      piece += ch;
    }
    const up = out.at(-2);
    if (piece.length === 1 && up?.length > 3 && word.endsWith(up + piece)) { out[out.length - 2] = up.slice(0, -1); piece = up.at(-1) + piece; }
    out[out.length - 1] = piece;
  }
  if (say.words && /[가-힣]/.test(s)) { (say.left ??= new Set()).add(s); out.forEach(q => q !== s && (say.bits ??= new Set()).add(q)); }
  if (out.length <= max) return out;
  const cut = out.slice(0, max);
  let end = cut[max - 1];
  const tail = String(s).match(/\d+\S{0,2}$/)?.[0] ?? '', rest = tail.length < 6 && textWidth('가…' + tail, size, weight) < width ? '…' + tail : '…';
  while (end && textWidth(end + rest, size, weight) > width) end = end.slice(0, -1);
  cut[max - 1] = end.trimEnd() + rest;
  (wrap.cut ??= []).push([cut[max - 1], String(s)]);
  return cut;
}

/** 글자. y는 글자의 세로 가운데이고, 배열을 주면 여러 줄로 적는다. */
export function text(x, y, s, { size = 13, weight = 500, at = 'start', fill = K.ink, halo = false } = {}) {
  const rows = Array.isArray(s) ? s : [s], step = size * 1.25;
  // 덱의 CSS(svg text { fill })가 속성을 이기므로 모양은 모두 인라인 style로 적는다
  const css = `font-size:${size}px;font-weight:${weight};text-anchor:${at};fill:${fill}${halo ? `;stroke:${K.paper};stroke-width:4px;stroke-linejoin:round;paint-order:stroke` : ''}`;
  return rows.map((r, i) => `<text x="${x.toFixed(1)}" y="${(y + (i - (rows.length - 1) / 2) * step).toFixed(1)}" dy=".35em" style="${css}">${esc(r)}</text>`).join('');
}

/** 줄어든 값을 뜻하는 빗금을 빨간 막대 위에 긋는다 */
export function slash(x, y, w, h) {
  let d = '';
  for (let k = 8; k < w + h; k += 9) { const a = Math.max(0, k - h), b = Math.min(w, k); d += `M${(x + a).toFixed(1)} ${(y + k - a).toFixed(1)}L${(x + b).toFixed(1)} ${(y + k - b).toFixed(1)}`; }
  return `<path d="${d}" stroke="var(--sc-on-red)" stroke-width="2" fill="none" pointer-events="none"/>`;
}

/** 선이나 도형 위에 겹쳐 적는 글. 종이색 바탕을 깐다. */
export function plate(x, y, s, o = {}) {
  const w = textWidth(s, o.size ?? 13, o.weight ?? 500) + 6, a = o.at === 'end' ? x - w + 3 : o.at === 'middle' ? x - w / 2 : x - 3;
  return `<rect x="${a.toFixed(1)}" y="${(y - 9).toFixed(1)}" width="${w.toFixed(1)}" height="18" fill="${K.paper}" pointer-events="none"/>` + text(x, y, s, o);
}

/** 도형에 마우스를 올렸을 때 보일 글 */
export function tip(s) { return s ? ` data-tip="${esc(s)}"` : ''; }

/** 사각형. 색 이름은 red, ink, gold, sand, hatch, rose 가운데 하나다. */
export function box(x, y, w, h, tone = 'sand', label = '') {
  if (w < 0) { x += w; w = -w; }
  if (h < 0) { y += h; h = -h; }
  const line = { red: K.red, ink: K.ink, gold: K.ink }[tone] ?? K.edge;
  return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${K[tone] ?? tone}" stroke="${line}"${tip(label)}/>`;
}

export function line(x1, y1, x2, y2, color = K.ink, width = 1, dash = '') {
  return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
}

export function points(list, close = false) { return 'M' + list.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + (close ? 'Z' : ''); }

export function shape(list, tone, label = '', width = 1) {
  return `<path d="${points(list, true)}" fill="${K[tone] ?? tone}" stroke="${tone === 'red' ? K.red : K.edge}" stroke-width="${width}" stroke-linejoin="round"${tip(label)}/>`;
}

/** 꺾은선. 빈 값에서는 선을 끊는다. */
export function trail(list, color = K.edge, width = 2, dash = '') {
  const runs = [[]];
  for (const p of list) p[1] == null || Number.isNaN(p[1]) ? runs.push([]) : runs.at(-1).push(p);
  return runs.filter(r => r.length).map(r => r.length === 1
    ? `<circle cx="${r[0][0].toFixed(1)}" cy="${r[0][1].toFixed(1)}" r="${width + 1}" fill="${color}"/>`
    : `<path d="${points(r)}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`).join('');
}

/** 결론 값에 다는 빨간 깃발. (x, y)에 깃대를 꽂고, 자리가 모자라면 반대로 펼친다. */
export function flag(x, y, s, width, { down = false, pole = 12, left = false } = {}) {
  const w = textWidth(s, 13, 800) + 24, h = 25;
  const turn = left ? x - w >= 0 : x + w > width;
  const d = turn && x - w >= 0 ? -1 : 1, slide = d === 1 ? Math.max(0, x + w - width) : 0;
  const top = down ? y + pole : y - pole - h, x0 = x - slide;
  const tail = [[x0, top], [x0 + d * w, top], [x0 + d * (w - 7), top + h / 2], [x0 + d * w, top + h], [x0, top + h]];
  return line(x, y, x, down ? top + h : top, K.red, 2) + `<path d="${points(tail, true)}" fill="${K.red}"/>` + text(x0 + d * (w - 5) / 2, top + h / 2, s, { size: 13, weight: 800, at: 'middle', fill: 'var(--sc-on-red)' });
}

/** 목표, 평균, 오늘 같은 기준에 대는 노란 자. 세로 자는 이름표를 위에, 가로 자는 오른쪽 끝에 단다. */
export function ruler(x1, y1, x2, y2, s, width) {
  const band = line(x1, y1, x2, y2, K.gold, 6) + line(x1, y1, x2, y2, K.ink, 1.4);
  if (!s) return band;
  const w = textWidth(s, 12, 700) + 14, flat = Math.abs(y1 - y2) < 1;
  const x = flat ? Math.max(x1, x2) - w : Math.max(0, Math.min(width - w, x1 - w / 2)), y = flat ? y1 - 24 : Math.min(y1, y2) - 10;
  return band + `<rect x="${x.toFixed(1)}" y="${(y - (flat ? 0 : 11)).toFixed(1)}" width="${w.toFixed(1)}" height="21" fill="${K.gold}" stroke="${K.ink}"/>` + text(x + w / 2, y + (flat ? 10.5 : -.5), s, { size: 12, weight: 700, at: 'middle', fill: 'var(--sc-on-gold)' });
}

/** 값을 화면 좌표로 옮기는 함수 */
export function scale(a, b, from, to) { return v => from + (v - a) / (b - a || 1) * (to - from); }

/** 읽기 쉬운 눈금 값 */
export function ticks(min, max, count = 4) {
  const raw = (max - min || 1) / count, unit = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 5, 10].map(m => m * unit).find(s => s >= raw * .99);
  const out = [];
  for (let v = Math.ceil(min / step - 1e-9) * step; v <= max + step * 1e-6; v += step) out.push(+v.toFixed(10));
  return out;
}

/** 눈금 숫자. 숫자가 길어 서로 닿으면 하나씩 건너뛰며 적고, 양 끝은 화면 안으로 당긴다. */
export function tickText(marks, at, y, say, width, low = 0) {
  const long = Math.max(...marks.map(m => textWidth(say(m), 12, 500))) + 8, gapX = marks.length > 1 ? Math.abs(at(marks[1]) - at(marks[0])) : Infinity, every = Math.max(1, Math.ceil(long / (gapX || 1)));
  let edge = -Infinity;
  return marks.filter((_, i) => i % every === 0).map(m => { const half = textWidth(say(m), 12, 500) / 2, x = Math.max(low + half, Math.min(width - half, at(m))); if (x - half < edge + 5) return ''; edge = x + half; return text(x, y, say(m), { size: 12, at: 'middle', fill: K.sub }); }).join('');
}

/** 격자 대신 찍는 모눈 십자 */
export function crosses(xs, ys) {
  return `<path d="${xs.flatMap(x => ys.map(y => `M${(x - 4).toFixed(1)} ${y.toFixed(1)}h8m-4 -4v8`)).join('')}" stroke="${K.cross}" fill="none"/>`;
}

/** 눈금 홈을 판 막대. at은 값을 좌표로 옮기는 함수다. */
export function ruled(at, from, to, y, h, tone, label, marks, upright = false) {
  const a = at(from), b = at(to), lo = Math.min(a, b), hi = Math.max(a, b);
  const body = upright ? box(y, lo, h, hi - lo, tone, label) : box(lo, y, hi - lo, h, tone, label);
  const cut = marks.map(at).filter(p => p > lo + 3 && p < hi - 3);
  return body + (cut.length ? `<path pointer-events="none" d="${cut.map(p => upright ? `M${y.toFixed(1)} ${p.toFixed(1)}h${h.toFixed(1)}` : `M${p.toFixed(1)} ${y.toFixed(1)}v${h.toFixed(1)}`).join('')}" stroke="${K.paper}" stroke-width="1.5" opacity=".75"/>` : '');
}

/** 겹치는 이름표를 위아래로 벌린다 */
export function spread(items, room, low, high) {
  const list = [...items].sort((a, b) => a.y - b.y);
  list.forEach((p, i) => { p.y = Math.max(p.y, i ? list[i - 1].y + room : low); });
  for (let i = list.length - 1; i >= 0; i--) list[i].y = Math.min(list[i].y, i === list.length - 1 ? high : list[i + 1].y - room);
  return items;
}

/** 큰 값일수록 진한 다섯 단계 */
export function shade(v, min, max) {
  const i = Math.max(0, Math.min(4, Math.floor((v - min) / (max - min || 1) * 5 + 1e-9)));
  return { fill: `var(--sc-s${i + 1})`, ink: i > 3 ? 'var(--sc-on-red)' : 'var(--sc-on-step)' };
}

/** 단계 색의 범례. 단계마다 실제 값을 적는다. */
export function shadeKey(x, y, min, max, unit, cell = 30) {
  let out = '';
  for (let i = 0; i < 5; i++) out += `<rect x="${x + i * cell}" y="${y}" width="${cell}" height="10" fill="var(--sc-s${i + 1})" stroke="${K.edge}"/>`;
  return out + text(x, y + 21, num(min, unit), { size: 12, fill: K.sub }) + text(x + cell * 5, y + 21, num(max, unit), { size: 12, fill: K.sub, at: 'end' });
}

export function quantile(list, q) {
  const s = [...list].sort((a, b) => a - b), i = (s.length - 1) * q, f = Math.floor(i);
  return s[f] + (s[Math.min(s.length - 1, f + 1)] - s[f]) * (i - f);
}

/** 값들에 나오는 가장 긴 소수 자릿수. 3과 3.1이 섞이면 3.0으로 맞춰 적게 한다. */
export function places(list) { return Math.max(0, ...list.filter(v => v != null).map(precision)); }

/** 받침에 따라 조사를 고른다. 한글이 아니면 받침 없는 쪽을 쓴다. */
export function josa(s, a, b) { const z = String(s).replace(/\)$/, '').at(-1) ?? '', k = z.charCodeAt(0) - 44032; return s + (/[LMNR013678]/.test(z) || (k >= 0 && k < 11172 && k % 28) ? a : b); }

export function uniq(list) { return [...new Set(list)]; }
export function total(list) { return list.reduce((a, b) => a + (+b || 0), 0); }

/** 결론에 해당하는 항목인가 */
export function hot(c, name) { return [].concat(c.o.highlight ?? []).includes(name); }

/** 결론이 아닌 계열의 색을 차례로 준다 */
export function tones(c, names) {
  const rest = ['sand', 'hatch', 'ink', 'paper'];
  let i = 0;
  return Object.fromEntries(names.map(n => [n, hot(c, n) ? 'red' : rest[i++ % 4]]));
}

/** 날짜 글을 눈금용 숫자로 */
export function day(s) { return Date.parse(String(s).length === 7 ? s + '-01' : s) / 864e5; }

/** 가로축 이름. 자리가 모자라면 일정하게 건너뛰며 적고, 마지막은 남긴다. */
export function axisNames(names, xs, y, size = 12) {
  names = names.map(n => wrap(n, 128, size, 500, 1)[0]);
  const widest = Math.max(...names.map(n => textWidth(n, size, 500))) + 10, room = Math.abs((xs.at(-1) - xs[0]) / (xs.length - 1 || 1)), every = Math.max(1, Math.ceil(widest / (room || 1)));
  let edge = Infinity;
  return names.map((_, k) => names.length - 1 - k).filter(i => (names.length - 1 - i) % every === 0).map(i => { const half = textWidth(names[i], size, 500) / 2; if (xs[i] + half > edge - 6) return ''; edge = xs[i] - half; return text(Math.max(half, xs[i]), y, names[i], { size, at: 'middle', fill: K.sub }); }).join('');
}

/** 전체를 나누거나 쌓는 차트는 음수를 그릴 수 없다. 음수나 합계 행이 있으면 멈추고, 빈 값은 빼고 적는다. */
/** 전체에서 차지하는 몫. 이미 비율로 받은 값(합이 100 안팎)은 다시 나누지 않는다. */
export function part(c, v, all) { return c.u === '%' && Math.abs(all - 100) <= 3 ? v : v / all * 100; }

export function parts(c, field, name, why = '(비율에서 뺌)') {
  if (c.rows.some(r => r[field] < 0)) throw new Error('음수가 있어 이 차트로 그릴 수 없습니다. 막대 차트나 폭포 차트를 쓰세요.');
  const rows = filled(c, [field], name, why), words = Object.keys(rows[0]).filter(k => rows.some(r => typeof r[k] === 'string'));
  if (!total(rows.map(r => r[field]))) throw new Error('값이 모두 0이라 비율을 나눌 수 없습니다.');
  // 이름이 합계이고 값이 나머지의 합과 같으면 합계 행이 섞인 것이다
  const sum = rows.find(r => words.some(k => /^(합계|소계|총계|총합|전체|계|total)$/i.test(r[k] ?? '') && [rows.filter(q => q !== r), rows.filter(q => q !== r && words.every(j => j === k || q[j] === r[j]))].some(list => list.length > 1 && Math.abs(total(list.map(q => q[field])) - r[field]) <= r[field] * .01)));
  if (sum) throw new Error('합계 행이 섞여 있어 비율이 틀어집니다. 합계와 소계 행을 빼고 다시 넣어 주세요.');
  return rows;
}

/** 숫자를 몇째 자리까지 적을지 고른다. 받은 값은 그대로, 나눠서 나온 값은 한 자리로 줄이고 작은 값은 지워지지 않게 늘린다. */
export function precision(v) {
  const a = Math.abs(v), d = (String(+(+v).toPrecision(12)).split('.')[1] ?? '').length;
  if (a >= 1000) return 0;
  if (d <= (a < 1 ? 4 : a < 100 ? 2 : 1)) return d;
  let k = 1;
  while (k < 4 && a < 1 && Math.abs(+(+v).toFixed(k) - v) > a * .05) k++;
  return k;
}

/** 두 값 가운데 하나라도 비면 null을 준다. 빈 값이 0으로 셈에 섞이지 않게 막는다. */
export function minus(a, b) { return a == null || b == null ? null : a - b; }

/** 값이 빈 행을 빼고, 무엇을 뺐는지 범례에 적는다 */
export function filled(c, fields, name, why = '') {
  const gone = c.rows.filter(r => fields.some(f => r[f] == null)), names = uniq(gone.map(r => r[name]).filter(v => v != null));
  if (gone.length === c.rows.length) throw new Error('자료 없음: 그릴 값이 하나도 없습니다.');
  if (gone.length) c.key(['none', `자료 없음: ${names.length ? names.slice(0, 3).join(', ') + (names.length > 3 ? ` 외 ${names.length - 3}건` : '') : `${gone.length}건`}${why}`]);
  return c.rows.filter(r => !gone.includes(r));
}

/** 자료가 없는 칸. 빈 네모에 가위표를 긋는다. */
export function blank(x, y, w, h, label = '자료 없음') {
  return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${K.paper}" stroke="${K.edge}" stroke-dasharray="3 3"${tip(label)}/>` + line(x + w * .3, y + h * .3, x + w * .7, y + h * .7, K.edge) + line(x + w * .7, y + h * .3, x + w * .3, y + h * .7, K.edge);
}

/** 2026-01 같은 날짜를 1월로 줄여 적는다. 해를 함께 적으면 '26.1이 된다. */
export function shortDate(s, year = false) {
  const m = String(s).match(/^(\d{2})(\d{2})-(\d\d)(?:-(\d\d))?$/);
  if (!m) return year ? String(s).replace(/^\d\d(\d\d)년 ?(\d\d?)(분기|월)$/, (_, y, q, k) => `'${y}.${q}${k === '분기' ? 'Q' : ''}`) : String(s);
  return year ? `'${m[2]}.${+m[3]}${m[4] ? `.${+m[4]}` : ''}` : `${+m[3]}월${m[4] ? ` ${+m[4]}일` : ''}`;
}

/** 가로축의 시점. 실제 간격대로 놓고, 빠진 달이나 분기, 주는 빈 자리로 채운다. 순서를 알 수 없는 이름이면 같은 간격이다. */
export function timeAxis(list) {
  const raw = uniq(list), two = v => String(v).padStart(2, '0');
  if (raw.length > 1 && raw.every(s => /^\d{4}-\d\d-\d\d$/.test(s))) {
    const xs = raw.sort(), n = xs.map(day), step = Math.min(...n.slice(1).map((v, i) => v - n[i])), iso = d => new Date(d * 864e5).toISOString().slice(0, 10), rest = d => [0, 6].includes(new Date(d * 864e5).getUTCDay()), weekend = n.some(rest), many = (n.at(-1) - n[0]) / step;
    const all = many <= 400 && n.every(v => (v - n[0]) % step === 0) ? Array.from({ length: many + 1 }, (_, i) => n[0] + i * step).filter(d => step > 1 || weekend || !rest(d) || n.includes(d)).map(iso) : xs, years = xs[0].slice(0, 4) !== xs.at(-1).slice(0, 4);
    return { xs: all, at: i => (day(all[i]) - n[0]) / (n.at(-1) - n[0]), names: all.map(s => shortDate(s, years)), gone: all.filter(s => !xs.includes(s)) };
  }
  const kinds = [[/^(\d{4})-(\d\d)$/, 12, (y, q) => `${y}-${two(q)}`], [/^(\d{4})년 ?([1-4])분기$/, 4, (y, q) => `${y}년 ${q}분기`], [/^()([1-4])분기$/, 4, (y, q) => `${q}분기`], [/^(\d{4})년 ?(\d\d?)월$/, 12, (y, q) => `${y}년 ${q}월`], [/^()(\d\d?)월$/, 12, (y, q) => `${q}월`], [/^()(\d+)주차$/, 1e4, (y, q) => `${q}주차`], [/^()(\d{4})년$/, 1e4, (y, q) => `${q}년`]];
  const kind = kinds.find(k => raw.every(s => k[0].test(s))), order = s => { const m = String(s).match(kind[0]); return m[1] * kind[1] + +m[2]; };
  if (kind && kind[0].source.startsWith('^(\\d{4})')) raw.sort((a, b) => order(a) - order(b));
  const n = kind ? raw.map(order) : [], step = Math.min(...n.slice(1).map((v, i) => v - n[i]));
  if (!kind || raw.length < 2 || step < 1) return { xs: raw, at: i => i / (raw.length - 1 || 1), names: raw.map(s => shortDate(s)), gone: [] };
  const same = raw.length > 2 && n.every(v => (v - n[0]) % step === 0) && (n.at(-1) - n[0]) / step < 400, all = same ? Array.from({ length: (n.at(-1) - n[0]) / step + 1 }, (_, i) => { const v = n[0] + i * step, y = Math.ceil(v / kind[1]) - 1; return raw[n.indexOf(v)] ?? kind[2](y, v - y * kind[1]); }) : raw;
  const years = all[0].slice(0, 4) !== all.at(-1).slice(0, 4);
  return { xs: all, at: i => (order(all[i]) - n[0]) / (n.at(-1) - n[0]), names: all.map(s => shortDate(s, years)), gone: all.filter(s => !raw.includes(s)) };
}

/** 값이 이어진 구간끼리 묶는다. 빈 자리에서 끊는다. */
export function runs(list, ok) {
  const out = [[]];
  list.forEach((v, i) => ok(v, i) ? out.at(-1).push(i) : out.push([]));
  return out.filter(r => r.length);
}

/** 색 단계의 양 끝. 눈금에 맞춰 내리고 올리며, 0.02 같은 작은 비율도 갈라 보이게 한다. */
export function bounds(v) {
  if (!v.length) throw new Error('자료 없음: 그릴 값이 하나도 없습니다.');
  const lo = Math.min(...v), hi = Math.max(...v);
  if (lo === hi) return lo > 0 ? [0, hi] : [lo, 0 || lo + 1];
  const step = 10 ** Math.floor(Math.log10((hi - lo) / 2)), fix = q => +q.toFixed(8);
  return [fix(Math.floor(lo / step + 1e-9) * step), fix(Math.ceil(hi / step - 1e-9) * step)];
}

/** 가로로 늘어선 이름들이 서로 붙지 않게 가운데 자리를 밀어낸다 */
export function apart(items, low, high, room = 8) {
  const list = items.map(p => ({ ...p })).sort((a, b) => a.x - b.x);
  let edge = low;
  list.forEach(p => { p.x = Math.max(p.x, edge + p.w / 2); edge = p.x + p.w / 2 + room; });
  edge = high;
  [...list].reverse().forEach(p => { p.x = Math.min(p.x, edge - p.w / 2); edge = p.x - p.w / 2 - room; });
  return list;
}

/** 비율을 정수로 적는다. 0%, 50%, 100%가 아닌데 그렇게 반올림되면 한 자리를 더 적는다. */
export function percent(v) { return num(v, '%', [0, 50, 100].some(t => Math.abs(v - t) > 1e-9 && Math.abs(v - t) < .5) ? 1 : 0); }

/** '기타'처럼 묶은 항목인가. 이런 항목은 값과 상관없이 맨 끝에 둔다. */
export function other(name) { return /^(기타|그 밖|그 외|나머지|others?\b|その他|其他)/i.test(String(name)); }

/** 값만큼 벽돌을 쌓는다. 벽돌 하나가 unit이고, 모자란 몫은 마지막 벽돌을 그만큼 잘라 그린다. cols를 주면 그 폭의 탑이 된다. */
export function pile(x, y, v, unit, cell, tone, label, cols) {
  const n = v / unit, k = cols ?? Math.max(1, Math.ceil(Math.sqrt(n) - 1e-9)), rows = Math.max(1, Math.ceil(n / k - 1e-9)), W = Math.min(k, Math.max(1, n)) * cell, x0 = x - W / 2, low = cols ? y : y + rows * cell / 2, edge = tone === 'red' ? K.paper : K.ink;
  const svg = Array.from({ length: Math.ceil(n - 1e-9) }, (_, i) => `<rect x="${(x0 + (i % k) * cell).toFixed(1)}" y="${(low - (Math.floor(i / k) + 1) * cell).toFixed(1)}" width="${Math.max(1.5, Math.min(1, n - i) * cell).toFixed(1)}" height="${cell.toFixed(1)}" fill="${K[tone]}" stroke="${edge}" stroke-width=".9"/>`).join('');
  return { svg: `<g${tip(label)}>${svg}</g>`, area: [x0, low - rows * cell, W, rows * cell] };
}

/** 두 단계 색 사이를 재는 말. 가로축에서 빠진 시점을 범례에 적는다. */
export function skipped(c, gone, say = '비워 둠') { if (gone.length) c.key(['none', `빠진 때: ${gone.slice(0, 3).map(s => shortDate(s, true)).join(', ')}${gone.length > 3 ? ` 외 ${gone.length - 3}곳` : ''}. ${say}`]); }
