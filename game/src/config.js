// Economy, season rules, and logical coordinates. All artwork uses this same 1280 × 800 space.
export const FIELD = { width: 1280, height: 800 };
export const SEED = 42173;
export const SEASON_LENGTH = 6;
export const GOAL = 120;
export const CROPS = [
  { id: 'tomato', name: 'Tomato', days: 3, price: 3, value: 6, color: '#da6751', leaf: '#548248' },
  { id: 'bean', name: 'Bean', days: 2, price: 2, value: 4, color: '#9fbd67', leaf: '#4b7b50' },
  { id: 'pumpkin', name: 'Pumpkin', days: 5, price: 5, value: 12, color: '#e4a24f', leaf: '#638158' },
  { id: 'carrot', name: 'Carrot', days: 2, price: 2, value: 4, color: '#e99454', leaf: '#698d51' },
];
export const SEASONS = [
  { name: 'Spring', crop: 1, tint: '#82966b', note: 'Beans grow faster · +1 yield', icon: 'sprout' },
  { name: 'Summer', crop: 0, tint: '#c39146', note: 'Tomatoes grow faster · +1 yield', icon: 'sun' },
  { name: 'Autumn', crop: 2, tint: '#b66d46', note: 'Pumpkins grow faster · +1 yield', icon: 'leaf' },
  { name: 'Winter', crop: 3, tint: '#77949c', note: 'Carrots grow faster · +1 yield', icon: 'snow' },
];
export const BEDS = [
  { x: 142, y: 300, w: 302, h: 126, name: '01  SUNNY STEPS' },
  { x: 552, y: 300, w: 302, h: 126, name: '02  BEANWALK' },
  { x: 142, y: 513, w: 302, h: 126, name: '03  CLAY CORNER' },
  { x: 552, y: 513, w: 302, h: 126, name: '04  SUNSET EDGE' },
];
export const TOOLS = [
  { id: 'water', key: 'W', name: 'Water', hint: 'Fill soil to 3 drops' },
  { id: 'plant', key: 'P', name: 'Sow seeds', hint: 'Use the selected seed' },
  { id: 'hand', key: 'H', name: 'Harvest / shoo', hint: 'Clear aphids, then pick' },
  { id: 'scarecrow', key: 'C', name: 'Scarecrow', hint: '3 wood · guards one bed' },
];
export const PALETTE = {
  paper: '#f3efdc', ink: '#2d4438', muted: '#75816d', gold: '#cb9b4d',
  cream: '#fff9e8', green: '#6b8254', shadow: '#35513e', water: '#71acb2',
};
export function plotPosition(index) {
  const bed = BEDS[Math.floor(index / 6)];
  return { x: bed.x + 55 + (index % 3) * 95, y: bed.y + 35 + Math.floor(index % 6 / 3) * 52 };
}
export function seasonIndex(day) { return Math.floor((day - 1) / SEASON_LENGTH) % 4; }
export function seasonFor(day) { return SEASONS[seasonIndex(day)]; }
export function weatherFor(day) { return [3, 6, 10, 15, 19, 23].includes(((day - 1) % 24) + 1) ? 'rain' : 'sun'; }
