/**
 * 슬라이드 라이브러리의 차트 실행기.
 * ztd-charts의 <Chart spec>을 React 코드 없이 HTML에서 쓰게 한다.
 *
 *   <div data-slide-chart>{ ...spec... }</div>
 *   SlideCharts.render(요소, spec, { theme, locale, height })
 *
 * data-ztd-chart와 ZtdCharts는 예전에 만든 HTML이 계속 열리도록 남긴 옛 이름이다.
 */
import { Component, createElement as el } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { Chart, registerMap, validateSpec, formatIssues } from 'ztd-charts';
import { krSido } from 'ztd-charts/geo/kr-sido';
import { usStates } from 'ztd-charts/geo/us-states';
import { world } from 'ztd-charts/geo/world';
import { THEMES } from './theme.mjs';

registerMap(krSido, usStates, world);

const SELECTOR = '[data-slide-chart], [data-ztd-chart]';
const mounts = new WeakMap(); // 차트 칸 -> { root, host }

const ERROR_STYLE = {
  margin: 0, padding: '12px 14px', border: '1px solid #c62828', borderRadius: 6,
  background: '#fff5f5', color: '#a31515', font: '13px/1.5 ui-monospace, Menlo, monospace', whiteSpace: 'pre-wrap',
};
const errorBox = (message) => el('pre', { role: 'alert', style: ERROR_STYLE }, `차트를 그리지 못했습니다.\n${message}`);

/** 차트 하나가 실패해도 페이지의 다른 차트는 그대로 두고, 그 칸에 이유를 보여 준다. */
class Guard extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  componentDidUpdate(prev) {
    if (prev.spec !== this.props.spec && this.state.error) this.setState({ error: null });
  }
  render() { return this.state.error ? errorBox(this.state.error.message) : this.props.children; }
}

function mountFor(box) {
  const known = mounts.get(box);
  if (known && known.host.parentNode === box) return known;
  if (known) known.root.unmount(); // 바깥에서 칸을 비운 경우
  const host = document.createElement('div');
  host.style.display = 'contents'; // 칸에 준 크기가 차트 카드에 바로 닿게 한다
  box.replaceChildren(host);
  const mount = { root: createRoot(host), host };
  mounts.set(box, mount);
  return mount;
}

function render(target, spec, options = {}) {
  const box = typeof target === 'string' ? document.querySelector(target) : target;
  if (!box) throw new Error(`차트를 넣을 요소가 없습니다: ${target}`);
  const { root } = mountFor(box);
  const theme = THEMES[options.theme ?? 'light'] ?? options.theme; // 이름이면 고유 테마, 객체면 그대로
  const checked = validateSpec(spec, { lang: 'ko' });
  const view = checked.valid
    ? el(Guard, { spec }, el(Chart, { spec, ...options, theme }))
    : errorBox(formatIssues(checked));
  flushSync(() => root.render(view)); // 부른 쪽이 바로 높이를 잴 수 있게 한다
}

function destroy(box) {
  const mount = mounts.get(box);
  if (!mount) return;
  mount.root.unmount();
  mount.host.remove();
  mounts.delete(box);
}

/** 아직 그리지 않은 차트 칸을 찾아 그린다. */
function scan(scope = document) {
  for (const box of scope.querySelectorAll(SELECTOR)) {
    if (mounts.has(box)) continue;
    const source = box.querySelector('script[type="application/json"]') ?? box;
    try {
      render(box, JSON.parse(source.textContent), {
        theme: box.dataset.theme || 'light',
        locale: box.dataset.locale || 'ko-KR',
      });
    } catch (error) {
      flushSync(() => mountFor(box).root.render(errorBox(error.message)));
    }
  }
}

window.SlideCharts = { render, scan, destroy };
window.ZtdCharts ??= window.SlideCharts;

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => scan());
else scan();
