/** 차트 한 장의 틀. 결론을 맨 위에 크게 적고, 제목과 단위는 그 위에 작게 둔다. */
import { K, box, esc, line, say, textWidth, uniq, wrap } from './kit.mjs';

/** 색은 모두 여기 있는 변수로 바꾼다. 템플릿에 맞출 때도 이 변수만 덮어쓴다. */
export const CSS = `
/* 윈도우에서 Pretendard가 없으면 맑은 고딕이 나오는데 폭이 약 14% 넓다. 글자가 겹치지 않게 Pretendard의 폭과 줄 높이에 맞춘다. */
@font-face { font-family: "SL Malgun"; src: local("Malgun Gothic"); font-weight: 100 599; size-adjust: 87%; ascent-override: 109%; descent-override: 27.6%; line-gap-override: 0%; }
@font-face { font-family: "SL Malgun"; src: local("Malgun Gothic Bold"), local("MalgunGothicBold"); font-weight: 600 900; size-adjust: 87%; ascent-override: 109%; descent-override: 27.6%; line-gap-override: 0%; }
.sc { --sc-paper: #FFFDF8; --sc-ink: #1F1B1C; --sc-sub: #665D57; --sc-edge: #8C7D68; --sc-sand: #EADFC7; --sc-cross: #D3C6AC; --sc-red: #CF331F; --sc-on-red: #FFFFFF; --sc-rose: #F7D4C8; --sc-gold: #F8BF41; --sc-on-gold: #1F1B1C; --sc-s1: #FBEDE2; --sc-s2: #F4C9B4; --sc-s3: #EA9C81; --sc-s4: #DE6E52; --sc-s5: #A92415; --sc-on-step: #1F1B1C;
  box-sizing: border-box; display: flex; flex-direction: column; height: 100%; padding: 20px 24px 14px; background: var(--sc-paper); color: var(--sc-ink); font-family: "Pretendard Variable", Pretendard, "SL Malgun", "Apple SD Gothic Neo", "Malgun Gothic", sans-serif; word-break: keep-all; position: relative; print-color-adjust: exact; -webkit-print-color-adjust: exact; }
.sc:lang(ja) { font-family: "Noto Sans JP", "Hiragino Sans", "Yu Gothic", Meiryo, sans-serif; word-break: normal; }
.sc:lang(zh) { font-family: "Noto Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif; word-break: normal; }
.sc.is-dark { --sc-paper: #1B1718; --sc-ink: #F6EFE2; --sc-sub: #BDB0A2; --sc-edge: #96866F; --sc-sand: #4A4034; --sc-cross: #4D443A; --sc-red: #FF6B50; --sc-on-red: #1B1718; --sc-rose: #5B2A20; --sc-gold: #F8BF41; --sc-on-gold: #1F1B1C; --sc-s1: #3A2822; --sc-s2: #5F3327; --sc-s3: #8E4130; --sc-s4: #C7533B; --sc-s5: #FF8A70; --sc-on-step: #F6EFE2; }
.sc p { margin: 0; text-wrap: pretty; }
.sc .sc-topic { font-size: 13px; line-height: 1.5; font-weight: 400; color: var(--sc-sub); }
.sc .sc-topic b { font-size: inherit; color: var(--sc-ink); font-weight: 700; margin-right: 8px; }
.sc .sc-topic b::before { content: ""; display: inline-block; width: 9px; height: 9px; margin-right: 7px; background: var(--sc-red); }
.sc .sc-say { margin-top: 6px; font-size: 21px; line-height: 1.38; font-weight: 800; letter-spacing: -.01em; color: var(--sc-ink); }
.sc .sc-say em { font-style: normal; color: var(--sc-red); }
.sc .sc-key { display: flex; flex-wrap: wrap; gap: 4px 16px; margin-top: 10px; font-size: 13px; line-height: 20px; }
.sc .sc-key span { display: inline-flex; align-items: center; gap: 6px; }
.sc .sc-key svg { flex: none; }
.sc .sc-key:empty { display: none; }
.sc .sc-plot { flex: 1 1 0; min-height: 0; margin-top: 14px; }
.sc .sc-plot svg { display: block; overflow: visible; font-family: inherit; }
.sc .sc-plot text { font-family: inherit; letter-spacing: normal; }
.sc .sc-from { margin-top: 10px !important; padding-top: 8px; border-top: 1px solid var(--sc-cross); font-size: 12px; line-height: normal; font-weight: 400; color: var(--sc-sub); }
.sc .sc-tip { position: absolute; z-index: 2; padding: 6px 10px; background: var(--sc-ink); color: var(--sc-paper); font-size: 13px; line-height: 1.4; pointer-events: none; white-space: nowrap; }
.sc .sc-tip b { display: block; font-weight: 800; }
.sc [data-tip]:hover { filter: brightness(.93); }
.sc.is-bare { padding: 0; background: none; }
.sc.is-bare .sc-plot { margin-top: 0; }
.sc.is-narrow { padding: 16px 14px 12px; }
.sc.is-narrow .sc-say { font-size: 17px; }
.sc.is-pale .sc-say em { color: inherit; background: linear-gradient(transparent 58%, var(--sc-red) 58%); }
@media print { .sc { break-inside: avoid; height: auto !important; } .sc-plot { flex: none; } .sc-tip { display: none; } .sc { width: 100% !important; max-width: none !important; } .sc-plot svg { width: 100% !important; height: auto !important; max-width: 100%; max-height: 170mm; } }
`;

/** 범례에 놓는 작은 그림 */
export function swatch(kind) {
  if (kind === 'note') return '';
  const art = { 'line-red': line(0, 8, 20, 8, K.red, 4), 'line-ink': line(0, 8, 20, 8, K.ink, 4), 'line-edge': line(0, 8, 20, 8, K.edge, 2.5), 'line-gold': line(0, 8, 20, 8, K.gold, 6) + line(0, 8, 20, 8, K.ink, 1.4), 'none': `<rect x="1" y="1" width="14" height="14" fill="${K.paper}" stroke="${K.edge}" stroke-dasharray="3 2"/>` + line(5, 5, 11, 11, K.edge) + line(11, 5, 5, 11, K.edge), 'mark-circle': `<circle cx="8" cy="8" r="6" fill="${K.sand}" stroke="${K.ink}" stroke-width="1.5"/>`, 'arrow': `<path d="M3 2l11 6-11 6z" fill="${K.ink}"/>`, 'mark-empty': `<circle cx="8" cy="8" r="6" fill="${K.paper}" stroke="${K.ink}" stroke-width="1.5"/>`, 'none-dot': `<path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4" fill="none" stroke="${K.ink}" stroke-width="1.8"/>`, 'half': `<rect x="1" y="5" width="14" height="6" fill="${K.paper}" stroke="${K.ink}"/><rect x="1" y="5" width="8" height="6" fill="${K.ink}"/>`, 'bead': `<path d="M1 8l4-6h6l4 6-4 6H5z" fill="${K.sand}" stroke="${K.ink}"/>`, 'mark-dot': `<circle cx="8" cy="8" r="6" fill="${K.red}"/>`, 'mark-hatch': `<circle cx="8" cy="8" r="6" fill="${K.hatch}" stroke="${K.edge}"/>`, 'mark-diamond': `<path d="M8 1l7 7-7 7-7-7z" fill="${K.paper}" stroke="${K.ink}" stroke-width="1.5"/>` };
  return `<svg style="width:${kind.startsWith('line') ? 20 : 16}px;height:16px" aria-hidden="true">${art[kind] ?? box(1, 1, 14, 14, kind) + (kind === 'rose' ? line(2.5, 1, 2.5, 15, K.red, 3) : '')}</svg>`;
}

/** 바탕색 --sc-paper나 강조색 --sc-red 하나만 바꿔도 되게 나머지 색을 맞춰 준다. 어두운 바탕이면 글자와 보조색을 밝게, 연한 강조색이면 그 위의 글자를 어둡게 한다. 손으로 바꾼 색은 그대로 둔다. */
export function tune(root) {
  // 캔버스로 색을 읽으면 추적을 막는 브라우저나 바쁜 기기에서 빈 값이 나와 색이 검어진다. 브라우저가 계산한 색 글자를 읽는다.
  const probe = document.createElement('i'), dark = root.classList.contains('is-dark'); probe.style.display = 'none'; root.append(probe);
  const parse = s => { const n = s.match(/-?[\d.]+(?:e-?\d+)?/g)?.map(Number); return !n ? null : /^rgb/.test(s) ? n.slice(0, 3) : /^color\(srgb/.test(s) ? n.slice(0, 3).map(v => Math.round(Math.max(0, Math.min(1, v)) * 255)) : null; };
  const read = name => { const v = `var(${name})`; for (const q of [v, `color-mix(in srgb, ${v} 100%, white)`]) { probe.style.color = ''; probe.style.color = q; const got = parse(getComputedStyle(probe).color); if (got) return got; } return was[name.slice(5)]; };
  const mix = (a, b, k) => a.map((v, i) => Math.round(v * k + b[i] * (1 - k))), css3 = v => `rgb(${v.join(' ')})`, set = (n, v) => root.style.setProperty(n, v), same = (a, b) => a.every((v, i) => v === b[i]);
  const light = v => { const [r, g, b] = v.map(q => (q /= 255) <= .03928 ? q / 12.92 : ((q + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; }, contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const was = dark ? { paper: [27, 23, 24], ink: [246, 239, 226], sub: [189, 176, 162], edge: [150, 134, 111], sand: [74, 64, 52], cross: [77, 68, 58], red: [255, 107, 80] } : { paper: [255, 253, 248], ink: [31, 27, 28], sub: [102, 93, 87], edge: [140, 125, 104], sand: [234, 223, 199], cross: [211, 198, 172], red: [207, 51, 31] }, kept = n => same(read('--sc-' + n), was[n]);
  // 카드 없이 덱에 얹으면 그 장의 바탕색을 읽어 글자 테두리와 빈칸의 색으로 쓴다
  if (root.classList.contains('is-bare') && kept('paper')) for (let box = root.parentElement; box; box = box.parentElement) { const color = getComputedStyle(box).backgroundColor; if (/^rgb\(/.test(color)) { set('--sc-paper', color); break; } }
  const paper = read('--sc-paper'), moved = contrast(paper, was.paper) > 1.35, dim = light(paper) < .18;
  if (moved) {
    if (kept('ink')) set('--sc-ink', css3([[31, 27, 28], [246, 239, 226]].sort((a, b) => contrast(b, paper) - contrast(a, paper))[0]));
    const pen = read('--sc-ink');
    Object.entries({ sub: .74, edge: .55, sand: dim ? .24 : .16, cross: .26 }).forEach(([n, k]) => { if (kept(n)) set('--sc-' + n, css3(mix(pen, paper, k))); });
    if (kept('red')) set('--sc-red', css3([[207, 51, 31], [255, 107, 80]].sort((a, b) => contrast(b, paper) - contrast(a, paper))[0]));
  }
  const red = read('--sc-red'), ink = read('--sc-ink'); probe.remove();
  if (!moved && same(red, was.red)) return;
  const pale = contrast(red, [255, 255, 255]) < 3.6;
  set('--sc-on-red', pale ? css3(contrast(red, ink) > 4 ? ink : [31, 27, 28]) : '#fff');
  set('--sc-rose', css3(mix(red, paper, dim ? .32 : .2)));
  [.1, .26, .45, .68, 1].forEach((k, i) => set(`--sc-s${i + 1}`, css3(i === 4 ? red : mix(red, paper, k))));
  set('--sc-on-step', contrast(mix(red, paper, .68), ink) > 3 ? css3(ink) : '#fff');
  root.classList.toggle('is-pale', contrast(red, paper) < 3);
}

/** 칸 하나에 차트를 그리고, 칸의 크기가 바뀌면 다시 그린다. draw는 이 차트를 그리는 함수다. */
export function mount(host, spec, draw, { height, dark = false } = {}) {
  const card = spec.card, o = spec.options ?? {}, keep = s => esc(s).replace(/([억만천]) (?=원)/g, '$1\u00a0').replace(/([%)])(?=[가-힣])/g, '$1\u2060'), head = keep(card?.takeaway), key = keep(card?.key);
  say.words = spec.words; say.left = new Set();
  host.innerHTML = `<div class="sc${dark ? ' is-dark' : ''}${card ? '' : ' is-bare'}"${height ? ` style="height:${height}px"` : ''}>
${card ? `<p class="sc-topic"><b>${esc(card.title)}</b>${keep(card.subtitle)}</p><p class="sc-say">${key ? head.replace(key, `<em>${key}</em>`) : head}</p>` : ''}
<div class="sc-key"></div><div class="sc-plot"></div>
${card ? `<p class="sc-from">${esc('출처')}: ${esc(card.source || '확인 필요')}${card.note ? `. ${esc(card.note)}` : ''}</p>` : ''}</div>`;
  // 숫자 칸의 빈 글자와 자리표시 글자는 빈 값으로, 쉼표가 든 숫자는 숫자로 읽는다
  const loss = v => String(v).replace(/^\s*(?:[△▲−–]\s*([\d,.]+)|\(\s*([\d,.]+)\s*\))\s*$/, '-$1$2'), plain = { test: v => /^\s*[-+]?[\d,]+(\.\d+)?\s*$/.test(loss(v)) }, void0 = /^\s*(-|–|—|N\/A|미정|자료 없음|)\s*$/i, enc = spec.encoding ?? {}, values = ['value', 'size', 'low', 'high', 'base', 'actual', 'target', 'fixed', 'price', 'variable', 'plan', 'rate', 'rank', 'lon', 'lat', ...(enc.value ? [] : ['y'])].flatMap(k => enc[k] ?? []);
  const digits = new Set(spec.data.flatMap(r => Object.keys(r).filter(k => typeof r[k] === 'number')).concat(values.filter(k => spec.data.every(r => typeof r[k] !== 'string' || plain.test(r[k]) || void0.test(r[k])))));
  const tidy = v => typeof v === 'number' ? (Number.isFinite(v) ? v : null) : void0.test(v ?? '') ? null : plain.test(v) ? +loss(v).replace(/[,\s]/g, '') : v;
  const rows = spec.data.map(r => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, digits.has(k) ? tidy(v) : v])));
  const root = host.firstElementChild, plot = root.querySelector('.sc-plot'), legend = root.querySelector('.sc-key');
  tune(root);
  let last = '', tallest = 0, wide = 0, spent = 0, when = 0;
  const wrong = rows.flatMap(r => Object.entries(r).filter(([k, v]) => digits.has(k) && typeof v === 'string')).map(([k, v]) => `${k} "${v}"`);
  const paint = () => {
    if (wrong.length) throw new Error(`숫자 칸에 글자가 있습니다: ${wrong.slice(0, 3).join(', ')}. 단위와 설명을 빼고 숫자만 적어 주세요.`);
    root.classList.toggle('is-narrow', root.clientWidth < 480);
    if (root.clientWidth >= 480) host.style.minHeight = '';
    for (let pass = 0; pass < 8; pass++) {
      const w = plot.clientWidth, h = Math.max(120, plot.clientHeight), size = w + 'x' + h, keys = [];
      let need = 230;
      if (!w || size === last) return;
      const now = Date.now();
      if (w !== wide || now - when > 500) { wide = w; spent = 0; }
      when = now;
      if (++spent > 12) return;
      last = size;
      wrap.cut = [];
      say.words = spec.words; textWidth.face = getComputedStyle(root).fontFamily;
      const inner = draw({ w, h, rows, e: spec.encoding ?? {}, o, u: o.unit ?? '', key: (...list) => keys.push(...list.filter(Boolean)), room: px => { need = Math.max(need, px); } });
      if (/NaN|Infinity/.test(inner.replace(/data-tip="[^"]*"|>[^<]*</g, ''))) throw new Error('숫자 칸에 글자가 있거나 계산할 수 없는 값이 있습니다. 쉼표와 단위를 빼고 숫자만 적어 주세요.');
      // 좁아서 줄여 적은 이름은 범례에 온전히 적는다. 손으로 두드리지 않아도 읽힌다.
      const short = uniq(wrap.cut.filter(([line]) => inner.includes(esc(line))).map(([, full]) => full));
      if (short.length) keys.push(['note', `줄여 적은 이름: ${short.join(', ')}`]);
      if (card) legend.innerHTML = keys.map(([kind, name]) => `<span>${swatch(kind)}${keep(name)}</span>`).join('');
      // 범례 줄 수가 오락가락하면 그림 높이도 흔들리므로, 세 번째부터는 가장 높았던 범례에 맞춘다
      legend.style.minHeight = pass > 1 ? `${tallest = Math.max(tallest, legend.offsetHeight)}px` : '';
      if (pass < 2) tallest = legend.offsetHeight;
      plot.innerHTML = `<svg style="position:static;width:${w}px;height:${h}px" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc([card?.title, card?.takeaway].filter(Boolean).join('. ') || '차트')}"><defs><pattern id="sc-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="${K.paper}"/><path d="M0 0v6" stroke="${K.edge}" stroke-width="2.4"/></pattern></defs>${inner}</svg>`;
      // 좁은 화면에서 줄이 많아 눌리면 카드의 키를 늘린다
      if (card && w < 480 && plot.clientHeight < Math.min(need, 1400) - 2) host.style.minHeight = `${Math.ceil(host.clientHeight + Math.min(need, 1400) - plot.clientHeight)}px`;
    }
  };
  try { paint(); if (spec.words && say.left?.size) console.warn(`words에 없는 말: ${JSON.stringify([...say.left])}`); } catch (error) { plot.textContent = error.message; throw error; }
  const watch = new ResizeObserver(paint);
  watch.observe(plot);
  // 글꼴이 늦게 도착하면 글자 폭이 달라지므로 다시 재어 그린다
  const again = () => { last = ''; spent = 0; paint(); };
  document.fonts?.addEventListener('loadingdone', again);
  let bubble = null;
  // 손가락은 가는 표시를 맞히기 어려우므로 둘레 14px까지 찾는다. 두드리면 떠 있고, 다른 곳을 두드리면 사라진다.
  const near = ev => { const own = ev.target.closest?.('[data-tip]'); if (own || ev.pointerType !== 'touch') return own; for (const d of [7, 14]) for (const [a, b] of [[d, 0], [-d, 0], [0, d], [0, -d]]) { const hit = document.elementFromPoint(ev.clientX + a, ev.clientY + b)?.closest?.('[data-tip]'); if (hit && root.contains(hit)) return hit; } };
  const show = ev => {
    const s = near(ev)?.dataset.tip;
    if (!s) { bubble?.remove(); bubble = null; return; }
    if (!bubble) { bubble = document.createElement('div'); bubble.className = 'sc-tip'; root.append(bubble); }
    const [name, value] = s.split('|'), r = root.getBoundingClientRect(), k = r.width / root.offsetWidth || 1;
    bubble.innerHTML = value ? `<b>${esc(value)}</b>${esc(name)}` : esc(name);
    bubble.style.left = Math.max(4, Math.min(root.clientWidth - bubble.offsetWidth - 4, (ev.clientX - r.left) / k - bubble.offsetWidth / 2)) + 'px';
    bubble.style.top = Math.max(4, (ev.clientY - r.top) / k - bubble.offsetHeight - (ev.pointerType === 'touch' ? 26 : 14)) + 'px';
  }, hide = () => { bubble?.remove(); bubble = null; }, away = ev => { if (!root.contains(ev.target)) hide(); };
  root.addEventListener('pointermove', ev => { if (ev.pointerType !== 'touch') show(ev); });
  root.addEventListener('pointerup', ev => { if (ev.pointerType === 'touch') show(ev); });
  root.addEventListener('pointerleave', ev => { if (ev.pointerType !== 'touch') hide(); });
  document.addEventListener('pointerdown', away);
  return () => { watch.disconnect(); document.fonts?.removeEventListener('loadingdone', again); document.removeEventListener('pointerdown', away); host.replaceChildren(); };
}
