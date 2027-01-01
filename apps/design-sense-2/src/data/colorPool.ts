import { ColorItem } from '../types/game';

/**
 * 28 curated chromatic pigment colors for TEST 01 — COLOR MEMORY.
 * Excludes near-black, near-white, and near-achromatic grays so hue,
 * saturation, and lightness recall are all meaningfully tested.
 */
export const COLOR_POOL: ColorItem[] = [
  { id: 'c01', name: 'International Vermilion', hex: '#E0432D', family: 'Red-Orange' },
  { id: 'c02', name: 'Bauhaus Crimson', hex: '#C8283B', family: 'Red' },
  { id: 'c03', name: 'Terracotta Kiln', hex: '#C96342', family: 'Warm Orange' },
  { id: 'c04', name: 'Tangerine Proof', hex: '#EC7A26', family: 'Orange' },
  { id: 'c05', name: 'Saffron Ochre', hex: '#D99B26', family: 'Amber' },
  { id: 'c06', name: 'Cadmium Marigold', hex: '#E6B82E', family: 'Yellow' },
  { id: 'c07', name: 'Chartreuse Studio', hex: '#A4C639', family: 'Yellow-Green' },
  { id: 'c08', name: 'Moss Editorial', hex: '#5D8C46', family: 'Olive Green' },
  { id: 'c09', name: 'Signal Emerald', hex: '#289A68', family: 'Green' },
  { id: 'c10', name: 'Celadon Glaze', hex: '#59A58D', family: 'Mint Teal' },
  { id: 'c11', name: 'Petrol Cyan', hex: '#1F7F8B', family: 'Teal' },
  { id: 'c12', name: 'Cerulean Process', hex: '#2889C7', family: 'Cyan Blue' },
  { id: 'c13', name: 'Swiss Cobalt', hex: '#2356C8', family: 'Blue' },
  { id: 'c14', name: 'Ultramarine Print', hex: '#3844B8', family: 'Indigo' },
  { id: 'c15', name: 'Iris Violet', hex: '#6B4AC4', family: 'Violet' },
  { id: 'c16', name: 'Orchid Ink', hex: '#9D4BB3', family: 'Purple' },
  { id: 'c17', name: 'Magenta Risograph', hex: '#C9387E', family: 'Magenta' },
  { id: 'c18', name: 'Coral Press', hex: '#E36B6B', family: 'Coral' },
  { id: 'c19', name: 'Salmon Foil', hex: '#E2846A', family: 'Peach' },
  { id: 'c20', name: 'Mustard Pigment', hex: '#BA8F2A', family: 'Ochre' },
  { id: 'c21', name: 'Sage Architecture', hex: '#6E9A74', family: 'Sage' },
  { id: 'c22', name: 'Aegean Slate', hex: '#3B6F9C', family: 'Steel Blue' },
  { id: 'c23', name: 'Periwinkle Matte', hex: '#6476D4', family: 'Periwinkle' },
  { id: 'c24', name: 'Plum Lithograph', hex: '#883B68', family: 'Plum' },
  { id: 'c25', name: 'Persimmon Lacquer', hex: '#DF5835', family: 'Vermilion' },
  { id: 'c26', name: 'Turquoise Enamel', hex: '#24A6A1', family: 'Turquoise' },
  { id: 'c27', name: 'Pistachio Offset', hex: '#88B454', family: 'Leaf Green' },
  { id: 'c28', name: 'Rosewood Print', hex: '#B84B5B', family: 'Rose' },
];
