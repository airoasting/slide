/**
 * 슬라이드 라이브러리 고유의 차트 색과 모양이다. 사이트(site.css)의 종이색, 갈색 잉크, 빨강을 따른다.
 * 강조는 빨강 하나이고, 나머지 항목은 모래색으로 남긴다.
 * 색을 바꾸면 글자는 바탕 대비 4.5:1, 도형은 3:1을 넘는지 확인한다.
 */
import { lightTheme, darkTheme } from 'ztd-charts';

const SHAPE = { radius: 4, radiusCode: 4, radiusMark: 3 };

const paper = {
  ...lightTheme, ...SHAPE,
  name: 'slide-paper',
  bg: '#FFFAEF', panel: '#FFFAEF', lift: '#F8EFDC',
  ink: '#3A2516', onInk: '#FFFAEF', muted: '#73593F', dim: '#BBA98A',
  accent: '#CF331F', accentText: '#B3261A', onAccent: '#FFFFFF', tint: 'rgba(207, 51, 31, 0.12)',
  accent2: '#2F78B0', accent3: '#35883E',
  line: '#E8DCC2', line2: '#F1E8D3',
  neutral: '#DCCFB4', neutralStrong: '#A08A6B', onNeutralStrong: '#24160B', neutralSoft: '#F3EAD6',
};

const night = {
  ...darkTheme, ...SHAPE,
  name: 'slide-night',
  bg: '#1A140A', panel: '#1A140A', lift: '#251C10',
  ink: '#F1E6CB', onInk: '#1A140A', muted: '#BFA682', dim: '#6E5B40',
  accent: '#FF7A5C', accentText: '#FF8A6E', onAccent: '#1A140A', tint: 'rgba(255, 122, 92, 0.16)',
  accent2: '#5AA5DC', accent3: '#6CC277',
  line: '#3A2E1C', line2: '#2C2214',
  neutral: '#4F412B', neutralStrong: '#7F6A4A', onNeutralStrong: '#FFF8E8', neutralSoft: '#30261A',
};

export const THEMES = { light: paper, dark: night };
