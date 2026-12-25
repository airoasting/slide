/** 차트 종류 이름과 그리는 함수의 짝. 종류를 더하면 여기에 한 줄을 더한다. */
import * as compare from './charts-compare.mjs';
import * as trend from './charts-trend.mjs';
import * as relation from './charts-relation.mjs';

const { bar, groupedBar, stackedBar, butterfly, waterfall, pareto, lollipop, dumbbell, slope, radar, pie, donut, segmented, waffle, marimekko, tornado, bullet, gauge, scoreTable, breakEven } = compare;
const { lineChart, area, sparkline, gantt, timeline, cohort, calendar, bump, stream, histogram, boxPlot, beeswarm, ridgeline, scenarioFan } = trend;
const { scatter, bubble, heatmap, network, parallel, funnel, sankey, chord, riskMatrix, treemap, tree, sunburst, choropleth, symbolMap, tileMap, flowMap } = relation;

export const TYPES = {
  bar, groupedBar, stackedBar, butterfly, waterfall, pareto, lollipop, dumbbell, slope, radar, pie, donut, segmented, waffle, marimekko, tornado, bullet, gauge, scoreTable, breakEven,
  line: lineChart, area, sparkline, gantt, timeline, cohort, calendar, bump, stream, histogram, box: boxPlot, beeswarm, ridgeline, scenarioFan,
  scatter, bubble, heatmap, network, parallel, funnel, sankey, chord, riskMatrix, treemap, tree, sunburst, choropleth, symbolMap, tileMap, flowMap,
};
