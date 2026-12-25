/**
 * 슬라이드 라이브러리의 차트 실행기. 바깥 라이브러리 없이 이 폴더의 코드만 쓴다.
 *
 *   <div data-slide-chart>{ ...spec... }</div>
 *   SlideCharts.render(요소, spec, { theme: 'light' | 'dark', height })
 *
 * data-ztd-chart와 ZtdCharts는 예전에 만든 HTML이 계속 열리도록 남긴 옛 이름이다.
 */
import { CSS, mount } from './card.mjs';
import { TYPES } from './types.mjs';

const SELECTOR = '[data-slide-chart], [data-ztd-chart]';
const live = new Map(); // 차트 칸 -> 지우는 함수

function style() {
  if (document.getElementById('sc-style')) return;
  const tag = document.createElement('style');
  tag.id = 'sc-style';
  tag.textContent = CSS;
  document.head.prepend(tag); // 페이지가 색 변수를 덮어쓸 수 있게 맨 앞에 둔다
}

/** 예전 설정에서 이름이 달랐던 종류를 지금 이름으로 바꾼다 */
function typeOf(spec) {
  const { type, encoding: e = {}, options: o = {} } = spec;
  if (type === 'bar' && o.layout === 'diverging') return 'butterfly';
  if (type === 'bar' && e.series) return 'groupedBar';
  if (type === 'sparkTable') return 'scoreTable';
  return type;
}

function fail(box, message) {
  box.innerHTML = '<pre role="alert" style="margin:0;padding:12px 14px;border:1px solid #c62828;background:#fff5f5;color:#a31515;font:13px/1.5 ui-monospace,Menlo,monospace;white-space:pre-wrap"></pre>';
  box.firstChild.textContent = '차트를 그리지 못했습니다.\n' + message;
}

function destroy(box) { live.get(box)?.(); live.delete(box); }

function render(target, spec, { theme = 'light', height } = {}) {
  const box = typeof target === 'string' ? document.querySelector(target) : target;
  if (!box) throw new Error(`차트를 넣을 요소가 없습니다: ${target}`);
  style();
  destroy(box);
  live.set(box, () => {});
  try {
    const draw = TYPES[typeOf(spec)];
    if (!draw) throw new Error(`없는 차트 종류입니다: ${spec.type}\n쓸 수 있는 종류: ${Object.keys(TYPES).join(', ')}`);
    if (!Array.isArray(spec.data) || !spec.data.length) throw new Error('data에 행이 하나도 없습니다.');
    const lost = Object.values(spec.encoding ?? {}).flat().filter(f => typeof f === 'string' && !spec.data.some(r => f in r));
    if (lost.length) throw new Error(`data에 없는 필드 이름입니다: ${lost.join(', ')}`);
    live.set(box, mount(box, spec, draw, { dark: theme === 'dark', height: height ?? (box.clientHeight > 160 ? undefined : 440) }));
  } catch (error) { fail(box, error.message); } // 하나가 실패해도 다른 차트는 그대로 그린다
}

/** 아직 그리지 않은 차트 칸을 찾아 그린다 */
function scan(scope = document) {
  for (const box of scope.querySelectorAll(SELECTOR)) {
    if (live.has(box)) continue;
    const source = box.querySelector('script[type="application/json"]') ?? box, raw = source.textContent;
    box.textContent = '';
    try { render(box, JSON.parse(raw), { theme: box.dataset.theme || 'light' }); } catch (error) { live.set(box, () => {}); fail(box, error.message); }
  }
}

window.SlideCharts = { render, scan, destroy, types: Object.keys(TYPES) };
window.ZtdCharts ??= window.SlideCharts;

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => scan());
else scan();
