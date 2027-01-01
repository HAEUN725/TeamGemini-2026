import { VisualMemoryProblem } from '../types/game';

/**
 * 8 modernist graphic compositions for TEST 05 — VISUAL MEMORY.
 * Every element uses normalized coordinates (center x, y, width w, height h in 0..1)
 * relative to a 4:5 poster frame so scoring is 100% invariant to viewport size.
 */
export const VISUAL_MEMORY_PROBLEMS: VisualMemoryProblem[] = [
  {
    id: 'v01',
    title: 'BAUHAUS COMPOSITION 01',
    bgColor: '#F7F6F2',
    elements: [
      { id: 'e1', label: '코발트 원', kind: 'circle', color: '#1D4ED8', x: 0.34, y: 0.30, w: 0.36, h: 0.29 },
      { id: 'e2', label: '버밀리온 사각', kind: 'rect', color: '#DC3B2A', x: 0.68, y: 0.38, w: 0.28, h: 0.34 },
      { id: 'e3', label: '블랙 바', kind: 'rect', color: '#0A0A0B', x: 0.44, y: 0.62, w: 0.56, h: 0.08 },
      { id: 'e4', label: '머스타드 삼각', kind: 'triangle', color: '#EAB308', x: 0.26, y: 0.77, w: 0.24, h: 0.20 },
      { id: 'e5', label: '타이포 FORM', kind: 'text', color: '#0A0A0B', text: 'FORM', textColor: '#0A0A0B', x: 0.66, y: 0.78, w: 0.34, h: 0.11 },
      { id: 'e6', label: '민트 캡슐', kind: 'pill', color: '#0D9488', x: 0.74, y: 0.16, w: 0.22, h: 0.07 },
    ],
  },
  {
    id: 'v02',
    title: 'SWISS EXHIBITION 02',
    bgColor: '#FFFFFF',
    elements: [
      { id: 'e1', label: '블랙 대형 사각', kind: 'rect', color: '#0A0A0B', x: 0.30, y: 0.32, w: 0.36, h: 0.40 },
      { id: 'e2', label: '오렌지 원', kind: 'circle', color: '#EA580C', x: 0.68, y: 0.26, w: 0.30, h: 0.24 },
      { id: 'e3', label: '코발트 캡슐', kind: 'pill', color: '#2563EB', x: 0.66, y: 0.52, w: 0.36, h: 0.09 },
      { id: 'e4', label: '그린 삼각', kind: 'triangle', color: '#16A34A', x: 0.28, y: 0.76, w: 0.26, h: 0.21 },
      { id: 'e5', label: '타이포 GRID', kind: 'text', color: '#0A0A0B', text: 'GRID', textColor: '#0A0A0B', x: 0.68, y: 0.78, w: 0.32, h: 0.11 },
    ],
  },
  {
    id: 'v03',
    title: 'KINETIC BALANCE 03',
    bgColor: '#111216',
    elements: [
      { id: 'e1', label: '라임 원', kind: 'circle', color: '#C8FF2E', x: 0.62, y: 0.30, w: 0.38, h: 0.30 },
      { id: 'e2', label: '화이트 기둥', kind: 'rect', color: '#FFFFFF', x: 0.24, y: 0.42, w: 0.18, h: 0.52 },
      { id: 'e3', label: '코발트 삼각', kind: 'triangle', color: '#3B82F6', x: 0.58, y: 0.64, w: 0.30, h: 0.24 },
      { id: 'e4', label: '코랄 캡슐', kind: 'pill', color: '#F43F5E', x: 0.34, y: 0.80, w: 0.38, h: 0.08 },
      { id: 'e5', label: '타이포 AXIS', kind: 'text', color: '#FFFFFF', text: 'AXIS', textColor: '#FFFFFF', x: 0.74, y: 0.82, w: 0.30, h: 0.10 },
      { id: 'e6', label: '스틸 사각', kind: 'rect', color: '#64748B', x: 0.78, y: 0.52, w: 0.16, h: 0.16 },
    ],
  },
  {
    id: 'v04',
    title: 'MODULAR JAZZ 04',
    bgColor: '#F4F1EA',
    elements: [
      { id: 'e1', label: '타이포 JAZZ', kind: 'text', color: '#0A0A0B', text: 'JAZZ', textColor: '#0A0A0B', x: 0.36, y: 0.18, w: 0.42, h: 0.12 },
      { id: 'e2', label: '레드 원', kind: 'circle', color: '#DC2626', x: 0.74, y: 0.22, w: 0.24, h: 0.19 },
      { id: 'e3', label: '블랙 세로바', kind: 'rect', color: '#0A0A0B', x: 0.24, y: 0.54, w: 0.22, h: 0.42 },
      { id: 'e4', label: '블루 사각', kind: 'rect', color: '#1D4ED8', x: 0.60, y: 0.48, w: 0.36, h: 0.24 },
      { id: 'e5', label: '옐로우 캡슐', kind: 'pill', color: '#CA8A04', x: 0.62, y: 0.72, w: 0.40, h: 0.09 },
      { id: 'e6', label: '틸 삼각', kind: 'triangle', color: '#0F766E', x: 0.76, y: 0.86, w: 0.22, h: 0.16 },
    ],
  },
  {
    id: 'v05',
    title: 'OPTICAL RATIO 05',
    bgColor: '#FFFFFF',
    elements: [
      { id: 'e1', label: '바이올렛 사각', kind: 'rect', color: '#6D28D9', x: 0.50, y: 0.26, w: 0.60, h: 0.22 },
      { id: 'e2', label: '블랙 원', kind: 'circle', color: '#0A0A0B', x: 0.30, y: 0.56, w: 0.34, h: 0.27 },
      { id: 'e3', label: '오렌지 삼각', kind: 'triangle', color: '#F97316', x: 0.70, y: 0.56, w: 0.28, h: 0.24 },
      { id: 'e4', label: '시안 캡슐', kind: 'pill', color: '#0284C7', x: 0.34, y: 0.82, w: 0.36, h: 0.08 },
      { id: 'e5', label: '타이포 1968', kind: 'text', color: '#0A0A0B', text: '1968', textColor: '#0A0A0B', x: 0.72, y: 0.82, w: 0.30, h: 0.11 },
    ],
  },
  {
    id: 'v06',
    title: 'TYPE MONOLITH 06',
    bgColor: '#EEF0F4',
    elements: [
      { id: 'e1', label: '네이비 원', kind: 'circle', color: '#1E3A8A', x: 0.34, y: 0.26, w: 0.32, h: 0.26 },
      { id: 'e2', label: '에메랄드 사각', kind: 'rect', color: '#059669', x: 0.72, y: 0.28, w: 0.24, h: 0.32 },
      { id: 'e3', label: '타이포 TYPE', kind: 'text', color: '#0A0A0B', text: 'TYPE', textColor: '#0A0A0B', x: 0.44, y: 0.54, w: 0.46, h: 0.13 },
      { id: 'e4', label: '크림슨 캡슐', kind: 'pill', color: '#BE123C', x: 0.30, y: 0.74, w: 0.34, h: 0.09 },
      { id: 'e5', label: '블랙 사각', kind: 'rect', color: '#0A0A0B', x: 0.70, y: 0.74, w: 0.28, h: 0.24 },
      { id: 'e6', label: '앰버 삼각', kind: 'triangle', color: '#D97706', x: 0.24, y: 0.88, w: 0.18, h: 0.14 },
    ],
  },
  {
    id: 'v07',
    title: 'CONSTRUCTIVIST LAB 07',
    bgColor: '#FFFFFF',
    elements: [
      { id: 'e1', label: '레드 삼각', kind: 'triangle', color: '#DC2626', x: 0.32, y: 0.28, w: 0.36, h: 0.28 },
      { id: 'e2', label: '블랙 캡슐', kind: 'pill', color: '#0A0A0B', x: 0.68, y: 0.22, w: 0.34, h: 0.09 },
      { id: 'e3', label: '코발트 사각', kind: 'rect', color: '#1D4ED8', x: 0.68, y: 0.48, w: 0.32, h: 0.30 },
      { id: 'e4', label: '머스타드 원', kind: 'circle', color: '#CA8A04', x: 0.28, y: 0.64, w: 0.30, h: 0.24 },
      { id: 'e5', label: '타이포 LAB', kind: 'text', color: '#0A0A0B', text: 'LAB', textColor: '#0A0A0B', x: 0.52, y: 0.84, w: 0.32, h: 0.12 },
    ],
  },
  {
    id: 'v08',
    title: 'ASYMMETRIC ARCHIVE 08',
    bgColor: '#121418',
    elements: [
      { id: 'e1', label: '코발트 사각', kind: 'rect', color: '#2563EB', x: 0.28, y: 0.28, w: 0.32, h: 0.32 },
      { id: 'e2', label: '타이포 ZERO', kind: 'text', color: '#FFFFFF', text: 'ZERO', textColor: '#FFFFFF', x: 0.68, y: 0.24, w: 0.36, h: 0.11 },
      { id: 'e3', label: '라임 캡슐', kind: 'pill', color: '#C8FF2E', x: 0.68, y: 0.44, w: 0.34, h: 0.08 },
      { id: 'e4', label: '화이트 원', kind: 'circle', color: '#F8FAFC', x: 0.66, y: 0.70, w: 0.32, h: 0.26 },
      { id: 'e5', label: '버밀리온 삼각', kind: 'triangle', color: '#EF4444', x: 0.28, y: 0.72, w: 0.28, h: 0.24 },
      { id: 'e6', label: '시안 사각', kind: 'rect', color: '#06B6D4', x: 0.30, y: 0.50, w: 0.22, h: 0.08 },
    ],
  },
];
