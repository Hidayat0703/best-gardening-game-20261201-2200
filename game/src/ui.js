// The calendar, market, inventories, tools and title. The beds keep most of the screen.
import { CROPS, GOAL, PALETTE as P, SEASONS, TOOLS, seasonFor, seasonIndex } from './config.js';
import { can, drop, ellipse, leaf, line, panel, sun, text } from './paint.js';
import { drawProduce } from './plants.js';

function button(c, label, x, y, w, h, dark = false) {
  panel(c, x, y + 2, w, h, dark ? '#20392c' : '#d3cead', 8);
  panel(c, x, y, w, h, dark ? '#42624c' : '#e6e5c9', 8);
  text(c, label, x + w / 2, y + h / 2 + 5, 14, dark ? '#fbf5df' : P.ink, '600', 'center');
}
function seasonIcon(c, index, x, y) {
  if (index === 0) { line(c, [[x, y + 10], [x, y - 5]], '#819265', 2); leaf(c, x, y + 2, 9, -0.7); leaf(c, x, y, 8, 0.8, '#a8b578'); }
  if (index === 1) sun(c, x, y, 7, '#c6a252');
  if (index === 2) leaf(c, x - 4, y + 9, 13, 0.45, '#bf8a58');
  if (index === 3) for (let i = 0; i < 3; i++) { const a = i * Math.PI / 3; line(c, [[x - Math.cos(a) * 10, y - Math.sin(a) * 10], [x + Math.cos(a) * 10, y + Math.sin(a) * 10]], '#87a0a4', 2); }
}

export function drawHeader(c, s) {
  text(c, 'TERRACE', 31, 44, 33, P.ink, '400', 'left', true);
  text(c, 'of Seasons', 33, 70, 23, '#85916b', '400', 'left', true);
  text(c, 'A LITTLE GARDEN. A WHOLE YEAR.', 241, 45, 10, '#879076', '600');
  text(c, 'Grow slowly. Live richly.', 241, 66, 15, P.muted, '400', 'left', true);
  line(c, [[429, 25], [429, 74]], '#d9d8bd', 1);
  text(c, `DAY ${Math.min(s.day, 24)}`, 454, 49, 28, P.ink, '600');
  text(c, `${seasonFor(s.day).name} · ${s.weather === 'rain' ? 'gentle rain' : 'clear skies'}`, 455, 70, 13, P.muted);
  ellipse(c, 656, 47, 15, 15, '#d8b96c'); ellipse(c, 656, 47, 10, 10, '#eacb83'); text(c, '•', 656, 53, 18, '#a68143', '800', 'center');
  text(c, String(s.coins), 681, 52, 27, P.ink, '600'); text(c, 'COINS', 681, 70, 10, P.muted, '600');
  line(c, [[790, 40], [814, 49]], '#997e54', 9); line(c, [[790, 51], [813, 60]], '#b2996b', 9);
  text(c, String(s.wood), 833, 52, 27, P.ink, '600'); text(c, 'WOOD', 833, 70, 10, P.muted, '600');
  text(c, 'ONE YEAR', 925, 39, 10, P.muted, '600', 'center'); text(c, '24 days', 925, 60, 17, P.ink, '500', 'center');
  button(c, s.sound ? '♪ ON' : '♪ OFF', 1010, 26, 67, 49);
  button(c, 'END DAY  ↵', 1093, 26, 154, 49, true);
  SEASONS.forEach((season, i) => {
    const x = 27 + i * 307, active = i === seasonIndex(s.day);
    panel(c, x, 99, 300, 62, active ? '#e4e8cb' : '#ecebd8', 10, active ? '#a5b48a' : '#dfdfc7');
    if (active) panel(c, x + 12, 99, 276, 3, season.tint, 1);
    seasonIcon(c, i, x + 24, 123);
    text(c, season.name.toUpperCase(), x + 44, 120, 12, active ? '#435f40' : '#87917a', '700');
    text(c, `DAYS ${i * 6 + 1}–${i * 6 + 6}`, x + 277, 120, 10, P.muted, '600', 'right');
    text(c, `+ ${CROPS[season.crop].name.toLowerCase()} growth & yield`, x + 44, 143, 12, active ? '#547044' : '#8a917b');
    for (let d = 0; d < 6; d++) { const day = i * 6 + d + 1; ellipse(c, x + 231 + d * 9, 140, 2.6, 2.6, day === s.day ? '#4a704a' : day < s.day ? '#98ac7c' : '#d0d3b9'); }
  });
}

export function drawMarket(c, s) {
  panel(c, 951, 179, 303, 286, '#faf6e5', 14, '#dedec5');
  text(c, 'THE SEED CABINET', 971, 207, 15, P.ink, '700'); text(c, 'PACKET OF 3', 1234, 207, 10, P.muted, '600', 'right');
  CROPS.forEach((crop, i) => {
    const y = 231 + i * 56, selected = s.tool === 'plant' && s.selectedSeed === i;
    if (selected) panel(c, 960, y - 2, 283, 51, '#e7ebd0', 8, '#b0bc95');
    panel(c, 971, y + 1, 35, 40, '#ebe4c6', 4); drawProduce(c, i, 988, y + 21, 0.76);
    text(c, `${i + 1}  ${crop.name}`, 1017, y + 16, 16, P.ink, '600');
    text(c, `${crop.days} days · ${crop.value}c each`, 1017, y + 36, 12, '#65765b');
    text(c, `×${s.seeds[i]}`, 1148, y + 24, 22, P.ink, '600', 'center');
    button(c, `+3 / ${crop.price}c`, 1180, y + 3, 56, 35);
    if (seasonFor(s.day).crop === i) { ellipse(c, 1133, y + 39, 3, 3, '#819752'); text(c, 'in season', 1142, y + 42, 9, '#6f8556'); }
  });
  panel(c, 951, 478, 303, 151, '#faf6e5', 14, '#dedec5');
  text(c, 'HARVEST BASKET', 971, 506, 15, P.ink, '700');
  const value = s.basket.reduce((sum, count, i) => sum + count * CROPS[i].value, 0);
  text(c, `${value} coins`, 1233, 505, 12, P.muted, '500', 'right');
  CROPS.forEach((crop, i) => {
    const x = 986 + i * 69; drawProduce(c, i, x, 543, 1.02); text(c, String(s.basket[i]), x + 20, 550, 21, P.ink, '600');
  });
  button(c, value ? `SELL HARVEST  ·  +${value}c   [M]` : 'SELL HARVEST   [M]', 973, 577, 258, 35, true);
  panel(c, 951, 643, 303, 145, '#e5e9ce', 14);
  text(c, 'THE HILLSIDE FESTIVAL', 971, 670, 12, '#60764d', '700');
  text(c, `${s.earned} / ${GOAL} coins earned`, 971, 698, 21, P.ink, '500', 'left', true);
  panel(c, 972, 711, 261, 6, '#cdd5b5', 3);
  if (s.earned) panel(c, 972, 711, Math.min(261, s.earned / GOAL * 261), 6, '#8fa56b', 3);
  text(c, s.earned >= GOAL ? 'Festival funded! Keep the garden thriving.' : 'Fund a feast before the year ends.', 972, 739, 12, '#70815c');
  text(c, 'Arrows + Space  ·  Esc pauses  ·  B buys seeds', 972, 768, 10, '#879271');
}

export function drawGardenLabels(c, s) {
  panel(c, 44, 194, 489, 64, '#f8f5e3ed', 8);
  text(c, s.dayNote, 60, 219, 14, '#516947', '600');
  text(c, `${CROPS[seasonFor(s.day).crop].name} +50% growth · +1 yield · soil holds 3 water`, 60, 243, 13, '#637b50', '500');
  button(c, s.woodDay === s.day ? 'WOOD TOMORROW' : '+1 WOOD   [L]', 750, 194, 149, 32);
  const index = s.hover < 0 ? s.focus : s.hover, p = s.plots[index];
  const crop = p.crop < 0 ? 'Empty plot' : CROPS[p.crop].name;
  panel(c, 43, 678, 624, 29, '#f6f2dded', 7);
  text(c, `${crop}  ·  soil ${p.soil}/3  ·  ${p.moisture}/3 water${p.aphids ? '  ·  APHIDS! H to shoo' : p.crop >= 0 ? `  ·  ${p.growth}/${CROPS[p.crop].days} growth` : '  ·  rotate crops to enrich'}`, 56, 698, 13, '#445e3c', '500');
  panel(c, 29, 725, 903, 10, '#f3efdc', 0);
  text(c, s.message, 35, 734, 13, '#536b49', '500');
}

export function drawTools(c, s) {
  TOOLS.forEach((tool, i) => {
    const x = 28 + i * 226, active = s.tool === tool.id;
    panel(c, x, 745, 216, 43, active ? '#49674e' : '#e6e5cb', 8, active ? '#49674e' : '#d4d7bc');
    panel(c, x + 9, 754, 25, 24, active ? '#6f8969' : '#d6dbc0', 5);
    text(c, tool.key, x + 21, 771, 12, active ? '#fff8dc' : '#687a55', '600', 'center');
    text(c, tool.name, x + 45, 771, 14, active ? '#f5f1d8' : '#657953', '500');
    if (tool.id === 'water') can(c, x + 187, 766, 0.57);
  });
}

export function drawTitle(c) {
  c.fillStyle = '#243e3266'; c.fillRect(24, 179, 910, 541);
  panel(c, 171, 263, 612, 344, '#faf6e7', 20, '#d3cda8');
  leaf(c, 473, 314, 22, -0.7, '#98ac77'); leaf(c, 479, 308, 19, 0.65, '#648653');
  text(c, 'An inherited hillside.', 477, 365, 35, P.ink, '400', 'center', true);
  text(c, 'A season of your own.', 477, 405, 35, P.ink, '400', 'center', true);
  text(c, 'Sow four crops. Keep the soil alive. Grow a feast.', 477, 446, 16, P.muted, '400', 'center');
  text(c, '1–4 seeds  ·  W water  ·  H harvest  ·  Enter next day', 477, 478, 13, P.muted, '400', 'center');
  button(c, 'OPEN THE GARDEN   ↵', 307, 514, 340, 53, true);
  text(c, 'A quiet strategy game · 24 unhurried days', 477, 590, 11, '#8c987e', '400', 'center');
}

export function drawEnd(c, s) {
  c.fillStyle = '#243e3288'; c.fillRect(0, 0, 1280, 800);
  panel(c, 362, 217, 556, 399, '#faf5e4', 20);
  text(c, s.earned >= GOAL ? 'A table for the whole hillside.' : 'A year of small beginnings.', 640, 290, 28, P.ink, '400', 'center', true);
  text(c, s.earned >= GOAL ? 'FESTIVAL FUNDED' : 'THE YEAR IS COMPLETE', 640, 329, 14, '#7c9560', '700', 'center');
  text(c, `${s.stats.harvested} crops picked   ·   ${s.earned} coins earned`, 640, 385, 18, P.ink, '500', 'center');
  text(c, `${s.stats.planted} seeds planted   ·   ${s.stats.shooed} pests shooed`, 640, 420, 14, P.muted, '400', 'center');
  text(c, 'Every garden leaves a little more than it found.', 640, 474, 18, '#83926c', '400', 'center', true);
  button(c, 'GROW ANOTHER YEAR', 454, 524, 374, 55, true);
}
