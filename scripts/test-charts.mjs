#!/usr/bin/env node
/**
 * 차트 50종에 까다로운 데이터를 넣어 넓은 화면과 좁은 화면에서 그려 본다.
 *
 * 왜: 예시 데이터로는 멀쩡해도 실제 엑셀에는 빈칸, 0, 음수, 빠진 달, 긴 이름이 섞여 있다.
 * 통과 기준: 멈추지 않고, NaN 같은 깨진 값이 없고, 그릴 수 없으면 한국어로 까닭을 알려 준다.
 *            빈칸을 넣으면 화면 어딘가에 "없음"이나 까닭이 보여야 한다.
 *            글자가 겹치거나 카드 밖으로 나가도 안 되고, 줄여 적은 이름은 범례에 온전히 있어야 한다.
 *            견본 50종은 폭 335부터 1100까지 16가지 크기로 그려, 글자를 지나가는 선과 글자 바탕에 가려진 선이 없는지 본다.
 *            견본에 없는 쓰임(문항 여러 개, 22행, 목표선, 깃발 둘, 강조 둘)도 같은 시험을 거친다.
 *            덱의 CSS가 글자를 덮어쓰거나 장의 바탕이 어두워도 글자가 보여야 한다.
 *
 * Run: node scripts/test-charts.mjs [차트 id,...]
 */
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const DOCS = join(dirname(fileURLToPath(import.meta.url)), '..', 'docs');
const only = process.argv[2]?.split(',');
const browser = await chromium.launch();

/** 견본에는 없지만 실제로 자주 부탁받는 쓰임. 이름 앞의 차트 id로 그린다. */
const places22 = ['강남', '서초', '송파', '마포', '영등포', '성수', '분당', '판교', '일산', '수원', '인천', '부천', '대전', '세종', '청주', '천안', '대구', '부산', '울산', '창원', '광주', '전주'];
const levels = ['매우 불만', '불만', '보통', '만족', '매우 만족'], asks = ['업무 자율성', '성장 기회', '보상 공정성', '상사 피드백', '협업 문화', '근무 환경', '회의 효율', '평가 투명성', '복리후생', '일과 삶의 균형', '경영진 소통', '추천 의향'];
const months = Array.from({ length: 12 }, (_, i) => `2026-${String(i + 1).padStart(2, '0')}`), churn = [2.1, 2, 2.9, 3.1, 3, 4.2, 4.4, 4.1, 3.8, 3.6, 3.5, 3.3];
const card = { title: '시험', subtitle: '가상 데이터', takeaway: '시험용 결론', source: '가상 데이터' };
const EXTRA = {
  'segmented+문항': { type: 'segmented', encoding: { label: '응답', value: '비율', row: '문항' }, options: { unit: '%', levels, highlight: '평가 투명성' }, data: asks.flatMap((q, i) => [[4, 9, 22, 41, 24], [7, 16, 28, 33, 16], [18, 27, 25, 21, 9], [21, 29, 24, 18, 8]][i === 7 ? 3 : i % 3].map((v, k) => ({ 문항: q, 응답: levels[k], 비율: v }))) },
  'segmented+짝수': { type: 'segmented', encoding: { label: '응답', value: '명', row: '문항' }, options: { unit: '명', highlight: '재택 유지' }, data: [['재택 유지', 20, 15, 52, 71], ['사무실 이전', 60, 30, 18, 12], ['주 4일제', 31, 22, 40, 65]].flatMap(([q, ...v]) => ['반대', '다소 반대', '다소 찬성', '찬성'].map((s, k) => ({ 문항: q, 응답: s, 명: v[k] }))) },
  'bullet+22행': { type: 'bullet', encoding: { label: '지점', value: '실적', target: '목표' }, options: { unit: '억 원', highlight: '성수' }, data: places22.map((d, i) => ({ 지점: d, 실적: +(40 + ((i * 37) % 60) * (1 + (i % 3) * .2)).toFixed(1), 목표: 60 + (i * 13) % 40 })) },
  'bar+22행': { type: 'bar', encoding: { label: '지점', value: '달성률' }, options: { unit: '%', highlight: '강남' }, data: places22.map((d, i) => ({ 지점: d, 달성률: +(128 - i * 3.1).toFixed(1) })) },
  'dumbbell+9항목': { type: 'dumbbell', encoding: { label: '지점', start: '전', end: '후' }, options: { unit: '%', highlight: '성수' }, data: places22.slice(0, 9).map((d, i) => ({ 지점: d, 전: 70 + i * 2, 후: 74 + ((i * 5) % 11) })) },
  'parallel+강조 없음': { type: 'parallel', encoding: { label: '후보' }, options: { dimensions: ['가격', '품질', '납기'], invert: ['가격'] }, data: [['가', 12, 80, 90], ['나', 15, 88, 82], ['다', 11, 71, 95]].map(([후보, 가격, 품질, 납기]) => ({ 후보, 가격, 품질, 납기 })) },
  'tree+세 단계': { type: 'tree', encoding: { id: '조직', parent: '상위', label: '조직', value: '인원' }, options: { unit: '명', highlight: '개발팀' }, data: [['대표', null, null], ['제품본부', '대표', null], ['지원본부', '대표', null], ['개발팀', '제품본부', null], ['디자인팀', '제품본부', 8], ['앱파트', '개발팀', 12], ['서버파트', '개발팀', 9], ['인사팀', '지원본부', 5]].map(([조직, 상위, 인원]) => ({ 조직, 상위, ...(인원 ? { 인원 } : {}) })) },
  'lollipop+22행': { type: 'lollipop', encoding: { label: '지점', value: '점수' }, options: { unit: '점', highlight: '전주' }, data: places22.map((d, i) => ({ 지점: d, 점수: +(92 - i * 1.7).toFixed(1) })) },
  'bar+목표선': { type: 'bar', encoding: { label: '지점', value: '달성률' }, options: { unit: '%', goal: 100, highlight: '전주' }, data: places22.map((d, i) => ({ 지점: d, 달성률: +(128 - i * 3.1).toFixed(1) })) },
  'bar+강조 까닭': { type: 'bar', encoding: { label: '지점', value: '매출' }, options: { unit: '억 원', highlight: ['서초', '마포'], highlightLabel: '올해 새로 연 지점' }, data: places22.slice(0, 8).map((d, i) => ({ 지점: d, 매출: 124 - i * 6 })) },
  'lollipop+목표선': { type: 'lollipop', encoding: { label: '지점', value: '달성률' }, options: { unit: '%', goal: 100, highlight: ['창원', '광주', '전주'], highlightLabel: '석 달째 미달' }, data: places22.map((d, i) => ({ 지점: d, 달성률: +(128 - i * 3.1).toFixed(1) })) },
  'sparkline+고른 잔고': { type: 'sparkline', encoding: { x: '월', y: '잔고' }, options: { unit: '억 원', highlight: 'min', floor: { value: 150, label: '최소 운영 잔고' } }, data: months.map((월, i) => ({ 월, 잔고: [212, 205, 198, 201, 190, 184, 179, 186, 193, 199, 204, 210][i] })) },
  'line+늘 뒤짐': { type: 'line', encoding: { x: '월', y: '매출', series: '채널' }, options: { unit: '억 원', highlight: '온라인', between: ['온라인', '매장'] }, data: months.flatMap((월, i) => [['온라인', 40 + i * 2], ['매장', 78 + i % 3]].map(([채널, 매출]) => ({ 월, 채널, 매출 }))) },
  'waffle+기한 없음': { type: 'waffle', encoding: { label: '결과', value: '고객' }, options: { unit: '곳', highlight: '만족' }, data: [['만족', 64], ['보통', 25], ['불만', 11]].map(([결과, 고객]) => ({ 결과, 고객 })) },
  'waffle+기한 넷': { type: 'waffle', encoding: { label: '결과', value: '구독' }, options: { unit: '건', highlight: '자동 갱신', deadline: { label: '갱신일', waiting: ['결제 재시도'] } }, data: [['자동 갱신', 1240], ['직접 해지', 420], ['결제 실패', 260], ['결제 재시도', 180]].map(([결과, 구독]) => ({ 결과, 구독 })) },
  'cohort+강조 둘': { type: 'cohort', encoding: { cohort: '가입', period: '경과', size: '입사인원', value: '남음' }, options: { periodUnit: '개월', highlight: ['3월', '4월'] }, data: ['1월', '2월', '3월', '4월'].flatMap((가입, i) => Array.from({ length: 5 - i }, (_, 경과) => ({ 가입, 경과, 입사인원: 200, 남음: Math.round(200 * (.7 + i * .05) ** 경과) }))) },
  'ridgeline+적자': { type: 'ridgeline', encoding: { group: '업종', value: '이익률' }, options: { unit: '%', highlight: '유통' }, data: ['유통', '제조', '서비스'].flatMap((업종, g) => Array.from({ length: 24 }, (_, i) => ({ 업종, 이익률: +((i * 37 % 24) - 6 + g * 4).toFixed(1) }))) },
  'line+깃발 둘': { type: 'line', encoding: { x: '월', y: '이탈률', series: '요금제' }, options: { unit: '%', highlight: '기본', mark: [{ x: '2026-03', label: '1차 요금 인상' }, { x: '2026-06', label: '2차 요금 인상' }] }, data: months.flatMap((m, i) => [{ 월: m, 요금제: '기본', 이탈률: churn[i] }, { 월: m, 요금제: '프리미엄', 이탈률: +(churn[i] / 3 + .5).toFixed(1) }]) },
  'stacked-bar+강조 둘': { type: 'stackedBar', encoding: { x: '분기', series: '채널', y: '매출' }, options: { unit: '억 원', highlight: ['온라인', 'B2B'] }, data: ['1분기', '2분기', '3분기', '4분기'].flatMap((q, i) => [['매장', 220 + i * 5], ['온라인', 136 + i * 40], ['B2B', 90 + i * 22]].map(([c, v]) => ({ 분기: q, 채널: c, 매출: v }))) },
  'bar+계단': { type: 'bar', encoding: { label: '지점', value: '매출' }, options: { unit: '억 원', highlight: '서초', gap: true }, data: ['서초', '마포', '성수', '송파', '강서'].map((d, i) => ({ 지점: d, 매출: [31, 24, 19, 18, 9][i] })) },
  'risk-matrix+대응 없음': { type: 'riskMatrix', encoding: { label: '위험', x: '가능성', y: '영향' }, options: { limit: 12 }, data: [['납기 지연', 5, 4], ['원가 상승', 4, 4], ['인력 부족', 3, 4], ['품질 사고', 1, 5], ['소송', 1, 5]].map(([위험, 가능성, 영향]) => ({ 위험, 가능성, 영향 })) },
  'sankey+세 갈래': { type: 'sankey', encoding: { source: '출발', target: '도착', value: '건수' }, options: { unit: '건', highlight: '완료', stop: ['취소', '반려'] }, data: [['앱', '접수', 300], ['전화', '접수', 200], ['접수', '심사', 380], ['접수', '취소', 120], ['심사', '승인', 300], ['심사', '반려', 80], ['승인', '완료', 260], ['승인', '대기', 40]].map(([출발, 도착, 건수]) => ({ 출발, 도착, 건수 })) },
  'sankey+두 줄기': { type: 'sankey', encoding: { source: '출발', target: '도착', value: '건수' }, options: { unit: '건', highlight: '구매' }, data: [['검색', '상품', 300], ['광고', '행사', 200], ['상품', '구매', 120], ['상품', '이탈', 180], ['행사', '구매', 50], ['행사', '이탈', 150]].map(([출발, 도착, 건수]) => ({ 출발, 도착, 건수 })) },
  'heatmap+칸 지정': { type: 'heatmap', encoding: { x: '월', y: '팀', value: '건수' }, options: { unit: '건', highlight: ['5월', '지원'] }, data: [['영업', 30, 44, 38, 41, 39, 60], ['지원', 12, 13, 11, 14, 28, 12], ['개발', 20, 19, 24, 22, 21, 25]].flatMap(([t, ...v]) => v.map((n, i) => ({ 팀: t, 월: `${i + 1}월`, 건수: n }))) },
  'chord+여덟 곳': { type: 'chord', encoding: { source: '보내는 곳', target: '받는 곳', value: '금액' }, options: { unit: '억 원', highlight: '가' }, data: [...'가나다라마바사아'].flatMap((s, i, l) => [1, 3].map(k => ({ '보내는 곳': s, '받는 곳': l[(i + k) % 8], 금액: 40 + i * 23 + k * 11 }))) },
  'treemap+잔 항목': { type: 'treemap', encoding: { group: '묶음', label: '항목', value: '매출' }, options: { unit: '억 원', highlight: '항목 1' }, data: Array.from({ length: 14 }, (_, i) => ({ 묶음: `묶음 ${i % 3 + 1}`, 항목: `항목 ${i + 1}`, 매출: Math.round(400 / (i + 1) ** 1.3) })) },
  'donut+작은 결론': { type: 'donut', encoding: { label: '항목', value: '비용' }, options: { unit: '억 원', highlight: '임차료' }, data: [['인건비', 312], ['광고비', 148], ['임차료', 86], ['수수료', 64], ['기타', 42]].map(([항목, 비용]) => ({ 항목, 비용 })) },
  'donut+절반 넘음': { type: 'donut', encoding: { label: '항목', value: '비율' }, options: { unit: '%', highlight: '온라인' }, data: [['온라인', 58], ['매장', 27], ['도매', 15]].map(([항목, 비율]) => ({ 항목, 비율 })) },
  'marimekko+낮은 비중': { type: 'marimekko', encoding: { x: '권역', series: '채널', value: '매출' }, options: { unit: '억 원', highlight: '도매' }, data: [['북부', 80, 60, 9], ['중부', 50, 44, 8], ['남부', 30, 41, 4]].flatMap(([x, ...v]) => ['매장', '온라인', '도매'].map((s, i) => ({ 권역: x, 채널: s, 매출: v[i] }))) },
  'symbol-map+열네 곳': { type: 'symbolMap', encoding: { label: '거점', lon: '경도', lat: '위도', size: '출고' }, options: { unit: '건', highlight: '거점 1' }, data: Array.from({ length: 14 }, (_, i) => ({ 거점: `거점 ${i + 1}`, 경도: 126.8 + (i % 4) * .6, 위도: 37.6 - Math.floor(i / 4) * .7, 출고: 900 + i * 410 })) },
  'flow-map+강조 없음': { type: 'flowMap', encoding: { source: '출발', target: '도착', value: '물량' }, options: { unit: '팔레트', places: { 창원: [128.68, 35.23], 용인: [127.18, 37.24], 광주: [126.85, 35.16], 부산: [129.08, 35.18] } }, data: [['창원', '부산', 2600], ['창원', '용인', 1100], ['창원', '광주', 900]].map(([출발, 도착, 물량]) => ({ 출발, 도착, 물량 })) },
};

const open = async () => {
  const page = await browser.newPage();
  // 추적을 막는 브라우저처럼 캔버스에서 빈 색이 나와도 차트의 색은 그대로여야 한다
  await page.addInitScript(() => { window.__blind = false; const real = CanvasRenderingContext2D.prototype.getImageData; CanvasRenderingContext2D.prototype.getImageData = function (...a) { const d = real.apply(this, a); if (window.__blind) d.data.fill(0); return d; }; });
  await page.setContent('<body></body>');
  for (const f of ['charts/charts.js', 'vendor/slide-charts.js']) await page.addScriptTag({ path: join(DOCS, f) });
  await page.evaluate((more) => { for (const [id, spec] of Object.entries(more)) window.CHART_LIBRARY.push({ id, spec }); }, Object.fromEntries(Object.entries(EXTRA).map(([id, spec]) => [id, { ...spec, card }])));
  return page;
};

/** 페이지 안에서 차트 하나를 모든 경우로 그린다 */
function trial([W, H, id]) {
  const c = window.CHART_LIBRARY.find((x) => x.id === id), fail = [], warn = [], count = { 그림: 0, 알림: 0 }, second = (d, k) => d.find((r, i) => i && (k == null || r[k] != null)) ?? d[0];
  const cells = {
    '빈칸 하나': (d, k) => { second(d, k)[k] = null; }, '빈칸 여럿': (d, k) => { second(d, k)[k] = null; d.forEach((r, i) => { if (i % 4 === 1) r[k] = null; }); }, '모두 빈칸': (d, k) => d.forEach((r) => { r[k] = null; }),
    '빈 글자': (d, k) => { second(d, k)[k] = '-'; }, '0 하나': (d, k) => { second(d, k)[k] = 0; }, '모두 0': (d, k) => d.forEach((r) => { r[k] = 0; }),
    '음수 하나': (d, k) => { second(d, k)[k] *= -1; }, '적자에서 흑자': (d, k) => d.forEach((r, i) => { if (i < d.length / 2) r[k] *= -1; }),
    '아주 작은 값': (d, k) => d.forEach((r) => { if (r[k] != null) r[k] = +(r[k] / 1e4).toPrecision(3); }), '아주 큰 값': (d, k) => d.forEach((r) => { if (r[k] != null) r[k] *= 1e4; }),
    '모두 같음': (d, k) => d.forEach((r) => { r[k] = d[0][k] ?? 5; }), '쉼표 숫자': (d, k) => { const r = second(d, k); if (r[k] != null) r[k] = r[k].toLocaleString('ko-KR'); }, '글자 섞임': (d, k) => { second(d, k)[k] = '약 30'; },
  };
  const rows = {
    '가운데 행 빠짐': (d) => d.splice(Math.floor(d.length / 2), 1), '한 행': (d) => d.splice(1), '두 행': (d) => d.splice(2),
    '긴 이름': (d, s) => {
      const f = Object.keys(d[0]).find((k) => typeof d[0][k] === 'string' && !/^\d{4}-/.test(d[0][k])); if (!f) return;
      const was = second(d)[f], now = `${was} 글로벌전략사업추진단`;
      d.forEach((r) => Object.keys(r).forEach((k) => { if (r[k] === was) r[k] = now; }));
      for (const k of ['places', 'metrics']) if (s.options[k]?.[was]) s.options[k][now] = s.options[k][was];
    },
  };
  const draw = (name, spec) => {
    const box = document.createElement('div'); box.style.cssText = `width:${W}px;height:${H}px`; document.body.append(box);
    window.SlideCharts.render(box, spec);
    const note = box.querySelector('pre'), say = (list, m) => list.push(`${W} ${id} [${name}] ${m}`);
    count[note ? '알림' : '그림']++;
    if (note) { const m = note.textContent.replace('차트를 그리지 못했습니다.', ''); if (!/[가-힣]/.test(m) || /undefined|NaN/.test(m)) say(fail, `영어 오류: ${m.trim().slice(0, 90)}`); } else {
      const html = box.innerHTML, broken = html.match(/.{0,20}(NaN|Infinity|undefined|∞).{0,20}/), minus = html.match(/ (width|height|r)="-[\d.]+/);
      if (broken) say(fail, `깨진 값: ${broken[0]}`);
      if (minus) say(fail, `음수 크기:${minus[0]}`);
      // 코호트의 처음 인원은 다른 행에 있으면 되므로 뺀다
      if (name.startsWith('빈칸') && !name.endsWith('입사인원') && !/없음|제외|끊음|비워|빠진|미확정|뺌/.test(html)) say(fail, '빈칸을 알리지 않음');
      const t = [...box.querySelectorAll('svg[role] text')].map((e) => ({ s: e.textContent, r: e.getBoundingClientRect() })), edge = box.getBoundingClientRect();
      const out = t.find((a) => a.r.width && (a.r.left < edge.left - 2 || a.r.right > edge.right + 2)); if (out) say(warn, `밖으로 나감: ${out.s}`);
      const area = box.querySelector('.sc-plot').getBoundingClientRect(), deep = t.find((a) => a.r.width && (a.r.top < area.top - 4 || a.r.bottom > area.bottom + 4)); if (deep) say(warn, `위아래로 나감: ${deep.s}`);
      const cut = t.find((a) => a.s.includes('…')); if (cut && !html.includes('줄여 적은 이름')) say(warn, `이름이 잘림: ${cut.s}`);
      const wild = [...box.querySelectorAll('svg[role] path, svg[role] rect, svg[role] circle')].find((q) => { const r = q.getBoundingClientRect(); return !q.closest('defs') && !q.closest('[style*="overflow:hidden"]') && (r.left < edge.left - 30 || r.right > edge.right + 30 || r.top < edge.top - 30 || r.bottom > edge.bottom + 30); }); if (wild) say(fail, '도형이 카드 밖으로 크게 나감');
      const hits = []; t.forEach((a, i) => t.slice(i + 1).forEach((b) => { if (a.s !== b.s && Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left) > 3 && Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top) > 6) hits.push(`${a.s}×${b.s}`); })); if (hits.length) say(warn, `글자 겹침 ${hits.length}곳: ${hits.slice(0, 4).join(' / ')}`);
    }
    window.SlideCharts.destroy(box); box.remove();
  };
  const copy = () => JSON.parse(JSON.stringify(c.spec)), fields = [...new Set(Object.values(c.spec.encoding).flat())].filter((k) => !['경도', '위도'].includes(k) && c.spec.data.some((r) => typeof r[k] === 'number'));
  draw('예시 그대로', copy());
  for (const [n, f] of Object.entries(cells)) for (const k of fields) { const s = copy(); f(s.data, k); draw(`${n} ${k}`, s); }
  for (const [n, f] of Object.entries(rows)) { const s = copy(); f(s.data, s); draw(n, s); }
  return { fail, warn, count };
}

/** 선 위에 값을 올리도록 설계한 곳. 여기 적은 것만 글자와 선의 겹침에서 뺀다. */
const ON_LINE = {
  network: '관계의 굵은 선 위에 그 값을 적는다. 이름표는 바탕을 깔고 선 위에 놓는다', chord: '관과 띠 위에 그 값을 적는다',
  'symbol-map': '지도의 시도 경계 위에 값을 적는다', 'flow-map': '지도의 시도 경계와 확대한 길 위에 이름을 적는다',
  'gantt-timeline': '남은 날의 길이를 재는 선 위에 날수를 적는다', bubble: '겹친 거품의 번호는 바탕을 깔고 적는다',
};

/** 페이지 안에서 견본 하나를 그려 글자 상자를 지나가는 선을 찾는다 */
function crossed([W, H, id, allowed]) {
  const box = document.createElement('div'), bad = []; box.style.cssText = `width:${W}px;height:${H}px;position:absolute;left:0;top:0`; document.body.append(box);
  window.__blind = true; window.SlideCharts.render(box, window.CHART_LIBRARY.find((c) => c.id === id).spec); window.__blind = false;
  const rose = getComputedStyle(box.querySelector('.sc')).getPropertyValue('--sc-rose').trim(); if (rose !== '#F7D4C8') bad.push(`${W} ${id} [견본] 캔버스가 막히면 색이 바뀜: ${rose}`);
  const all = [...box.querySelectorAll('svg[role] *')].filter((q) => !q.closest('defs')), shapes = all.map((q, i) => ({ q, i })).filter(({ q }) => q.getTotalLength).map((g) => ({ ...g, r: g.q.getBoundingClientRect(), css: getComputedStyle(g.q), ink: g.q.getAttribute('stroke') }));
  all.forEach((t, i) => {
    if (t.tagName !== 'text') return;
    // 글자 상자는 위아래 여백을 뺀 실제 글자 높이로 잡는다
    const r = t.getBoundingClientRect(), size = parseFloat(getComputedStyle(t).fontSize), mid = (r.top + r.bottom) / 2, [l, e, a, b] = [r.left + 1, r.right - 1, mid - size * .36, mid + size * .36];
    if (!r.width) return;
    for (const g of shapes) {
      // 옅은 눈금 십자는 바탕 무늬다. 시도 경계는 지도에서만 뺀다
      if (g.css.stroke === 'none' || g.ink === 'var(--sc-cross)' || g.r.right < l || g.r.left > e || g.r.bottom < a || g.r.top > b) continue;
      if (allowed && (!id.endsWith('-map') || g.ink === 'var(--sc-paper)')) continue;
      const m = g.q.getScreenCTM(), long = g.q.getTotalLength(); let over = 0, under = 0;
      for (let k = 0; k <= long; k += 1.5) {
        const p = g.q.getPointAtLength(k).matrixTransform(m); if (p.x <= l || p.x >= e || p.y <= a || p.y >= b) continue;
        const lid = g.i < i && shapes.filter((o) => o.i > g.i && o.i < i && o.q.tagName !== 'line' && o.css.fill !== 'none' && !o.css.fill.includes('url') && +o.css.fillOpacity > .9 && o.q.isPointInFill(new DOMPoint(p.x, p.y).matrixTransform(o.q.getScreenCTM().inverse()))).at(-1);
        if (!lid) over++;
        // 글자 바탕이 막대의 눈금 홈을 덮는 것은 괜찮고, 다른 선을 덮으면 안 된다
        else if (g.ink !== 'var(--sc-paper)' && lid.q.tagName === 'rect' && lid.q.getAttribute('fill') === 'var(--sc-paper)' && lid.r.width < r.width + 30 && lid.r.height < 44) under++;
      }
      if (over > 1) bad.push(`${W} ${id} [견본] 선이 글자를 지나감: ${t.textContent}`); else if (under > 1) bad.push(`${W} ${id} [견본] 글자 바탕이 선을 가림: ${t.textContent}`);
    }
  });
  // 결론이 데이터의 값을 그대로 말하면 그 숫자가 그림이나 범례에도 있어야 한다
  const { spec } = window.CHART_LIBRARY.find((c) => c.id === id), key = spec.card?.key?.match(/[\d,.]*\d/)?.[0], said = [...box.querySelectorAll('svg[role] text, .sc-key')].map((q) => q.textContent).join(' ');
  if (key && spec.data.some((r) => Object.values(r).includes(+key.replace(/,/g, ''))) && !said.includes(key)) bad.push(`${W} ${id} [견본] 결론의 숫자가 그림에 없음: ${key}`);
  window.SlideCharts.destroy(box); box.remove();
  return [...new Set(bad)];
}

const first = await open(), ids = (await first.evaluate(() => window.CHART_LIBRARY.map((c) => c.id))).filter((i) => !only || only.includes(i.split('+')[0]));
const jobs = ids.flatMap((id) => [[760, 520, id], [335, 480, id], [320, 460, id]]), fail = [], warn = [], sum = { 그림: 0, 알림: 0 };
await Promise.all(Array.from({ length: 6 }, async () => {
  let page = await open();
  while (jobs.length) {
    const job = jobs.shift(); let timer;
    const got = await Promise.race([page.evaluate(trial, job), new Promise((done) => { timer = setTimeout(done, 15000); })]); clearTimeout(timer);
    if (!got) { fail.push(`${job[0]} ${job[2]} 15초 안에 끝나지 않음`); page = await open(); continue; }
    fail.push(...got.fail, ...got.warn); warn.push(...got.warn); sum.그림 += got.count.그림; sum.알림 += got.count.알림;
  }
}));
/** 덱에 넣었을 때를 흉내 낸다. 덱의 CSS가 글자를 덮어쓰는지, 장의 바탕에서 글자가 읽히는지 본다 */
function onDeck([ids, paper]) {
  const bad = [], pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const rgb = (v) => { pen.fillStyle = '#000'; pen.fillStyle = v; pen.fillRect(0, 0, 1, 1); return [...pen.getImageData(0, 0, 1, 1).data].slice(0, 3); }, light = (v) => { const [r, g, b] = v.map((q) => (q /= 255) <= .03928 ? q / 12.92 : ((q + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; }, contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  const look = (svg) => [...svg.querySelectorAll('text')].map((t) => { const s = getComputedStyle(t); return [t.textContent, s.fill, s.fontSize, s.fontWeight, s.textAnchor, s.letterSpacing, t.getBoundingClientRect().width.toFixed(0)].join(' '); });
  for (const id of ids) {
    const spec = JSON.parse(JSON.stringify(window.CHART_LIBRARY.find((c) => c.id === id).spec)); delete spec.card;
    const deck = document.createElement('section'); deck.style.cssText = `position:absolute;left:0;top:0;width:900px;height:500px;background:${paper}`; deck.innerHTML = '<div style="width:900px;height:500px"></div>'; document.body.append(deck);
    window.SlideCharts.render(deck.firstChild, spec); const plain = look(deck.querySelector('svg[role]')), root = deck.querySelector('.sc'), ink = (n) => rgb(getComputedStyle(root).getPropertyValue(n).trim());
    const css = document.createElement('style'); css.textContent = 'svg { width: 100%; height: 100%; position: absolute; } svg text { fill: #3a7; font-size: 18px; font-weight: 600; text-anchor: start; letter-spacing: -.03em; } p { color: #3a7; font-size: 30px; }'; document.head.append(css);
    const after = look(deck.querySelector('svg[role]')), at = plain.findIndex((s, i) => s !== after[i]); if (at >= 0) bad.push(`${id} [덱 CSS] 글자 모양이 바뀜: ${plain[at]} → ${after[at]}`);
    css.remove();
    const back = rgb(paper);
    if (ink('--sc-paper').some((v, i) => v !== back[i])) bad.push(`${id} [바탕 ${paper}] 장의 바탕색을 따르지 않음`);
    for (const [n, least] of [['--sc-ink', 7], ['--sc-sub', 4.5], ['--sc-red', 3], ['--sc-edge', 2.5]]) if (contrast(ink(n), back) < least) bad.push(`${id} [바탕 ${paper}] ${n}가 바탕과 비슷함: ${contrast(ink(n), back).toFixed(1)}`);
    if (contrast(ink('--sc-ink'), ink('--sc-sand')) < 4.5) bad.push(`${id} [바탕 ${paper}] 막대 위의 글자가 안 읽힘`);
    if (contrast(ink('--sc-on-red'), ink('--sc-red')) < 3) bad.push(`${id} [바탕 ${paper}] 빨강 위의 글자가 안 읽힘`);
    window.SlideCharts.destroy(deck.firstChild); deck.remove();
  }
  return bad;
}

const SIZES = [[1100, 560], [1000, 520], [860, 540], [760, 520], [720, 500], [680, 460], [640, 500], [600, 500], [560, 500], [520, 500], [480, 470], [440, 500], [390, 440], [375, 440], [375, 520], [335, 480]], lines = [];
for (const [W, H] of SIZES) for (const id of ids) lines.push(...await first.evaluate(crossed, [W, H, id, !!ON_LINE[id.split('+')[0]]]));
fail.push(...lines);
// 낱말 표: 옮긴 말이 정확히 들어가고, 옮긴 차트 다음에 그린 한국어 차트에 섞이지 않는지 본다
fail.push(...await first.evaluate(() => {
  const draw = (words) => { const box = document.createElement('div'); box.style.cssText = 'width:860px;height:480px'; document.body.append(box); window.SlideCharts.render(box, { type: 'bar', words, data: [{ n: 'Seoul', v: 90 }, { n: 'Busan', v: 60 }, { n: 'Daegu', v: 40 }], encoding: { label: 'n', value: 'v' }, options: { unit: '{} pcs', highlight: 'Seoul' }, card: { title: 'Sales', takeaway: 'Seoul leads', source: 'Sample' } }); const s = box.querySelector('.sc').outerHTML; window.SlideCharts.destroy(box); box.remove(); return s; };
  const plain = draw(), words = { 출처: 'Source' }, more = draw({ ...words, '층마다 적은 숫자는 바로 위 순위와의 차이({}). 1위는 2위보다 앞선 몫': 'Gap to the rank above ({}). For the first, lead over the second' }), again = draw(), bad = [];
  if (!more.includes('Source: Sample') || /[가-힣]/.test(more)) bad.push(`낱말 표 [영어] 옮기지 못한 말이 남음: ${more}`);
  if (!more.includes('90 pcs')) bad.push(`낱말 표 [단위] 자리표가 듣지 않음: ${more}`);
  if (plain !== again) bad.push('낱말 표 [한국어] 앞 차트의 말이 섞임');
  return bad;
}));
const decks = []; for (const paper of ['#ffffff', '#f4efe4', '#111827', '#1b1718', '#0b3d2e']) decks.push(...await first.evaluate(onDeck, [ids, paper]));
fail.push(...decks);
console.log(`덱에 넣기 ${ids.length * 5}번에서 문제 ${decks.length}건`);
console.log(`견본 ${ids.length * SIZES.length}개에서 글자와 선의 겹침 ${lines.length}건`);
console.log(`차트 ${ids.length}종. 그림 ${sum.그림}개, 까닭을 알린 것 ${sum.알림}개, 실패 ${fail.length}건(그 가운데 글자 자리 ${warn.length}건)`);
if (fail.length) console.log(`\n실패\n${fail.sort().join('\n')}`);
process.exit(fail.length ? 1 : 0);
