import type { BiomeId, BiomeTheme } from '@/src/domain/garden/entities';

export const USERNAME_REGEX = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/;

export const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

export const MONTH_ABBR = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export const BIOMES: Record<BiomeId, BiomeTheme> = {
  spring: {
    id: 'spring',
    name: 'Spring Meadow',
    subtitle: 'Clover, wildflowers & sakura canopy',
    soilBase: '#E7E2D8',
    soilSideLeft: '#C8BFAE',
    soilSideRight: '#B3A896',
    soilRim: '#D6CFC2',
    gridEmpty: '#EDEAE2',
    levelColors: ['#E7E2D8', '#86EFAC', '#4ADE80', '#22C55E', '#15803D'],
    accentHex: '#16A34A',
    swatchHex: '#F472B6',
    stageNames: [
      'Resting Soil',
      'Tender Sprout',
      'Meadow Blossom',
      'Flowering Shrub',
      'Sakura Canopy',
    ],
  },
  summer: {
    id: 'summer',
    name: 'Summer Canopy',
    subtitle: 'Ferns, sunflowers & deep oak grove',
    soilBase: '#DFD8C8',
    soilSideLeft: '#BFB59F',
    soilSideRight: '#A89D86',
    soilRim: '#CCC3B0',
    gridEmpty: '#E9E4D8',
    levelColors: ['#DFD8C8', '#A3E635', '#65A30D', '#16A34A', '#14532D'],
    accentHex: '#15803D',
    swatchHex: '#22C55E',
    stageNames: [
      'Warm Loam',
      'Sunlit Shoot',
      'Gold Marigold',
      'Dense Fern Bush',
      'Ancient Oak',
    ],
  },
  autumn: {
    id: 'autumn',
    name: 'Autumn Orchard',
    subtitle: 'Golden wheat, copper maple & amber oak',
    soilBase: '#E5DDD3',
    soilSideLeft: '#C4B7A8',
    soilSideRight: '#AC9D8C',
    soilRim: '#D1C6B9',
    gridEmpty: '#ECE6DF',
    levelColors: ['#E5DDD3', '#FCD34D', '#F59E0B', '#EA580C', '#B91C1C'],
    accentHex: '#D97706',
    swatchHex: '#F97316',
    stageNames: [
      'Fallen Leaf Bed',
      'Amber Seedling',
      'Autumn Aster',
      'Copper Maple',
      'Crimson Canopy',
    ],
  },
  winter: {
    id: 'winter',
    name: 'Winter Conservatory',
    subtitle: 'Frost moss, snowdrops & evergreen pines',
    soilBase: '#E2E8F0',
    soilSideLeft: '#CBD5E1',
    soilSideRight: '#94A3B8',
    soilRim: '#DCE4EE',
    gridEmpty: '#EBF0F5',
    levelColors: ['#E2E8F0', '#99F6E4', '#2DD4BF', '#0D9488', '#115E59'],
    accentHex: '#0D9488',
    swatchHex: '#38BDF8',
    stageNames: [
      'Frost Bed',
      'Snowdrop Shoot',
      'Winter Heather',
      'Blue Spruce',
      'Snowy Evergreen',
    ],
  },
};

export const BIOME_LIST: BiomeTheme[] = [
  BIOMES.spring,
  BIOMES.summer,
  BIOMES.autumn,
  BIOMES.winter,
];
