import { GradeId } from '../types/game';

interface GradeCharacterProps {
  gradeId: GradeId;
  size?: number;
}

const SPRITES: Record<GradeId, { grid: string[]; palette: Record<string, string>; label: string }> = {
  microscope: {
    label: '인간 픽셀 현미경 캐릭터',
    grid: [
      '....BBBB....',
      '..BBLLLLBB..',
      '.BPPWWWWPPB.',
      '.BPWBBBBWPB.',
      'BBPWBLLBWPBB',
      'BBPWBLLBWPBB',
      '.BPWBBBBWPB.',
      '.BPPWWWWPPB.',
      '..BBPPPPBB..',
      '....B..B....',
      '..BBBBBBBB..',
      '.BCCCCCCCCB.',
    ],
    palette: {
      B: '#17171B',
      P: '#6048FF',
      L: '#C9FF64',
      W: '#FFFFFF',
      C: '#E5E5EB',
    },
  },
  artisan: {
    label: '픽셀 장인 캐릭터',
    grid: [
      '............',
      '..BBBBBBBB..',
      '.BWWWWWWWWB.',
      'BWWPPPPPPWWB',
      'BWPWWBBWWPWB',
      'BWPWBLBBWPWB',
      'BWPWBBBBWPWB',
      'BWPWWBBWWPWB',
      'BWWPPPPPPWWB',
      '.BWWWWWWWWB.',
      '..BBBBBBBB..',
      '............',
    ],
    palette: {
      B: '#17171B',
      P: '#6048FF',
      L: '#C9FF64',
      W: '#FFFFFF',
    },
  },
  eyeball: {
    label: '눈대중 디자이너 캐릭터',
    grid: [
      '..BBBBBBBB..',
      '.BWWWWWWWWB.',
      'BWLLWWWWPPWB',
      'BWLLWWWWPPWB',
      'BWWWWWWWWWWB',
      'BWWBWWWWBWWB',
      'BWWWWWWWWWWB',
      'BWRRWWWWWWWB',
      '.BWWWWWWWWB.',
      '..BBWWWWBB..',
      '....BBBB....',
      '............',
    ],
    palette: {
      B: '#17171B',
      P: '#6048FF',
      L: '#C9FF64',
      R: '#FF5263',
      W: '#FFFFFF',
    },
  },
  vibe: {
    label: '감으로 사는 인간 캐릭터',
    grid: [
      '.BB.........',
      '.BLB........',
      '.BWLBB......',
      '.BWWLLBB....',
      '.BWBWWLLBB..',
      '.BWWWWWWLLB.',
      '.BWBWWWWWWB.',
      '.BWWWBWWWWB.',
      '.BWBWWWWWWB.',
      '.BWWWWWWWWB.',
      '.BBBBBBBBBB.',
      '............',
    ],
    palette: {
      B: '#17171B',
      L: '#C9FF64',
      W: '#FFFFFF',
    },
  },
  reconcile: {
    label: '픽셀과 화해하세요 캐릭터',
    grid: [
      '..BBBBBBBB..',
      '.BWWWWWWWWB.',
      'BWWWWWWWWWWB',
      'BWRRWWWWRRWB',
      'BWRRWWWWRRWB',
      'BWWWWWWWWWWB',
      'BWWWWBBWWWWB',
      '.BWWWWWWWWB.',
      '..BWBWWBWB..',
      '..BWBWWBWB..',
      '..BBBBBBBB..',
      '............',
    ],
    palette: {
      B: '#17171B',
      R: '#FF5263',
      W: '#FFFFFF',
    },
  },
};

export function GradeCharacter({ gradeId, size = 96 }: GradeCharacterProps) {
  const sprite = SPRITES[gradeId];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      role="img"
      aria-label={sprite.label}
      className="block shrink-0"
    >
      {sprite.grid.map((row, y) =>
        row.split('').map((cell, x) => {
          const fill = sprite.palette[cell];
          if (!fill) return null;
          return <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill={fill} />;
        })
      )}
    </svg>
  );
}
