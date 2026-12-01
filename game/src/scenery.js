// The hillside, stone terraces, garden furniture, gardener and weather. Procedural original art.
import { BEDS, CROPS, seasonIndex, plotPosition } from './config.js';
import { can, drop, ellipse, leaf, line, panel, sun, text } from './paint.js';
import { drawCrop, drawScarecrow } from './plants.js';
import { createRandom } from './random.js';

const random = createRandom(8482);
const groundMarks = Array.from({ length: 800 }, () => ({ x: 32 + random() * 892, y: 205 + random() * 510, size: random() * 2.5 + 0.6, hue: random() }));
const flowers = Array.from({ length: 65 }, () => ({ x: random() < 0.5 ? 108 + random() * 21 : 869 + random() * 34, y: 292 + random() * 385, hue: random() }));

function hill(c, points, color) {
  c.beginPath(); c.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i + 2 < points.length; i += 3) c.bezierCurveTo(...points[i], ...points[i + 1], ...points[i + 2]);
  c.lineTo(936, 400); c.lineTo(24, 400); c.closePath(); c.fillStyle = color; c.fill();
}
function shrub(c, x, y, size, color) {
  ellipse(c, x, y, size, size * 0.55, color); ellipse(c, x - size * 0.5, y + 2, size * 0.65, size * 0.52, color); ellipse(c, x + size * 0.52, y + 1, size * 0.7, size * 0.5, color);
}
function cottage(c) {
  panel(c, 651, 209, 90, 55, '#ecdbc0', 4);
  c.beginPath(); c.moveTo(638, 212); c.lineTo(690, 183); c.lineTo(750, 212); c.closePath(); c.fillStyle = '#aa6f57'; c.fill();
  line(c, [[640, 213], [692, 185], [749, 213]], '#7f5948', 4);
  panel(c, 691, 232, 19, 32, '#826f50', 8); panel(c, 660, 229, 18, 18, '#91b5b3', 3);
  line(c, [[669, 230], [669, 246]], '#e0d2aa', 2);
  panel(c, 716, 194, 11, 15, '#b18b6a', 1);
  for (let i = 0; i < 5; i++) line(c, [[646 + i * 19, 215], [650 + i * 19, 222]], '#d3b58a', 2);
  shrub(c, 641, 262, 18, '#80965f'); shrub(c, 749, 265, 21, '#788a58');
  line(c, [[762, 245], [898, 245]], '#c6b38a', 4);
  for (let x = 766; x < 900; x += 19) line(c, [[x, 232], [x, 264]], '#bdab82', 4);
}
function stream(c, time) {
  c.beginPath(); c.moveTo(60, 266); c.bezierCurveTo(17, 351, 88, 408, 55, 477); c.bezierCurveTo(22, 547, 104, 600, 58, 721);
  c.strokeStyle = '#a6b49b'; c.lineWidth = 46; c.stroke();
  c.strokeStyle = '#87b0ac'; c.lineWidth = 30; c.stroke();
  for (let i = 0; i < 29; i++) {
    const y = 280 + i * 15, x = 57 + Math.sin(y * 0.023) * 12;
    line(c, [[x - 8, y], [x + 5 + Math.sin(time + i) * 3, y + 1]], '#d2e2c8aa', 1.5);
  }
  for (let i = 0; i < 10; i++) ellipse(c, 34 + (i % 3) * 20, 290 + i * 45, 8, 5, i % 2 ? '#939d83' : '#b2b49b', i);
  panel(c, 30, 443, 59, 33, '#a98f68', 3);
  for (let x = 33; x < 90; x += 9) line(c, [[x, 445], [x, 473]], '#d0b88f', 5);
  line(c, [[28, 441], [91, 441]], '#786e50', 4);
}
function stoneWall(c, bed) {
  panel(c, bed.x - 10, bed.y + bed.h - 2, bed.w + 20, 28, '#9b9577', 6);
  for (let i = 0; i < 10; i++) {
    panel(c, bed.x - 6 + i * 31, bed.y + bed.h + 3 + i % 2 * 3, 28, 12, i % 3 ? '#bdb597' : '#d0c3a1', 4);
    line(c, [[bed.x - 2 + i * 31, bed.y + bed.h + 18], [bed.x + 19 + i * 31, bed.y + bed.h + 18]], '#82866a', 1);
  }
}

export function drawLandscape(c, s) {
  c.save(); c.beginPath(); c.roundRect(24, 179, 910, 541, 18); c.clip();
  const autumn = seasonIndex(s.day) === 2, winter = seasonIndex(s.day) === 3;
  const sky = c.createLinearGradient(0, 180, 0, 290);
  sky.addColorStop(0, s.weather === 'rain' ? '#c5d7cf' : '#e6e8cc'); sky.addColorStop(1, '#d0d4ac'); c.fillStyle = sky; c.fillRect(24, 179, 910, 541);
  if (s.weather !== 'rain') sun(c, 476, 210, 15, '#d7bd70');
  hill(c, [[24, 229], [153, 158], [238, 222], [348, 204], [481, 171], [637, 222], [936, 180]], winter ? '#a4b9a8' : '#a9b690');
  hill(c, [[24, 249], [207, 224], [290, 192], [422, 244], [571, 260], [705, 210], [936, 242]], winter ? '#8da998' : '#91a17a');
  c.fillStyle = winter ? '#bac4a8' : autumn ? '#c7bd8b' : '#bdc99b'; c.fillRect(24, 268, 910, 452);
  for (const m of groundMarks) ellipse(c, m.x, m.y, m.size, m.size * 0.45, m.hue > 0.5 ? '#f7eedb25' : '#5f795221');
  stream(c, s.time); cottage(c);
  // A wide path connects the four beds; lighter stones catch the afternoon sun.
  panel(c, 459, 272, 77, 448, '#dad0a7', 26); panel(c, 91, 455, 828, 44, '#dad0a7', 20);
  for (let i = 0; i < 30; i++) {
    const x = i < 15 ? 470 + (i % 2) * 26 : 121 + (i - 15) * 52;
    const y = i < 15 ? 292 + i * 26 : 469;
    ellipse(c, x, y, 9 + i % 3 * 2, 5, i % 2 ? '#bdb796' : '#e5dabb', i * 0.2);
  }
  for (const f of flowers) {
    line(c, [[f.x, f.y], [f.x + 1, f.y - 8]], '#7f935b', 1);
    ellipse(c, f.x + 1, f.y - 9, 3, 3, f.hue > 0.7 ? '#f0e3a2' : f.hue > 0.3 ? '#c88c70' : '#f2e9ce');
  }
  for (let i = 0; i < 8; i++) shrub(c, 174 + i * 93, 706, 17 + i % 3 * 5, autumn ? '#a6a06b' : '#8f9f6c');
  if (s.activity > 18) { c.fillStyle = '#87745a18'; c.fillRect(24, 179, 910, 541); }
  c.restore();
}

export function drawBeds(c, s) {
  BEDS.forEach((bed, b) => {
    ellipse(c, bed.x + bed.w / 2, bed.y + bed.h + 14, bed.w / 2 + 12, 20, '#5064421d');
    stoneWall(c, bed);
    panel(c, bed.x - 8, bed.y - 8, bed.w + 16, bed.h + 16, '#b89767', 13);
    panel(c, bed.x, bed.y, bed.w, bed.h, '#8b7051', 10);
    line(c, [[bed.x - 3, bed.y - 4], [bed.x + bed.w + 3, bed.y - 4]], '#dfc38c', 4);
    const ready = s.plots.slice(b * 6, b * 6 + 6).filter(p => p.crop >= 0 && p.growth >= CROPS[p.crop].days).length;
    text(c, bed.name, bed.x - 3, bed.y - 22, 13, '#465940', '700');
    if (ready) { panel(c, bed.x + 204, bed.y - 40, 98, 24, '#58754d', 12); text(c, `${ready} RIPE`, bed.x + 253, bed.y - 23, 13, '#fff5d5', '700', 'center'); }
    for (let j = 0; j < 6; j++) {
      const index = b * 6 + j, p = s.plots[index], at = plotPosition(index), selected = index === (s.hover < 0 ? s.focus : s.hover);
      ellipse(c, at.x, at.y + 2, 41, 24, p.moisture ? '#5e5744' : '#977854');
      for (let r = 0; r < 3; r++) line(c, [[at.x - 29, at.y - 10 + r * 9], [at.x + 29, at.y - 10 + r * 9]], p.moisture ? '#504d3b' : '#86684c', 1.4);
      if (selected && s.phase === 'play') { c.beginPath(); c.ellipse(at.x, at.y + 1, 42, 24, 0, 0, Math.PI * 2); c.strokeStyle = '#f2d988'; c.lineWidth = 2; c.stroke(); }
      if (p.flash > 0) { ellipse(c, at.x, at.y, 40, 23, `rgba(218,234,190,${p.flash * 0.4})`); }
      if (p.crop >= 0) drawCrop(c, p.crop, p.growth, at.x, at.y - 3, 0.86);
      else { ellipse(c, at.x, at.y - 5, 6, 2, '#b59769'); }
      for (let d = 0; d < 3; d++) drop(c, at.x - 13 + d * 8, at.y + 18, 3, d < p.moisture ? '#91c4c4' : '#c9b58c55');
      if (p.crop >= 0) {
        const fraction = Math.min(1, p.growth / CROPS[p.crop].days);
        panel(c, at.x + 18, at.y + 15, 19, 4, '#d4be8d55', 2);
        if (fraction) panel(c, at.x + 18, at.y + 15, Math.max(2, 19 * fraction), 4, fraction >= 1 ? '#f3d585' : '#a2b974', 2);
      }
      if (p.aphids) {
        for (let a = 0; a < 3; a++) { ellipse(c, at.x + 23 + a * 3, at.y - 37 + a * 6, 3, 2, '#4a4c36'); }
        panel(c, at.x + 28, at.y - 25, 18, 20, '#df9967', 6); text(c, '!', at.x + 37, at.y - 10, 13, '#643d2e', '800', 'center');
      }
    }
    if (s.scarecrows[b]) drawScarecrow(c, bed.x + bed.w + 24, bed.y + 66);
  });
}

export function drawGardener(c, s) {
  const { x, y } = s.player, bob = Math.abs(s.player.targetX - x) > 1 ? Math.sin(s.time * 15) * 2 : 0;
  c.save(); c.translate(x, y + bob);
  ellipse(c, 0, 11, 22, 7, '#4e614232');
  line(c, [[-7, 2], [-9, 10]], '#664f3c', 8); line(c, [[7, 2], [10, 10]], '#664f3c', 8);
  panel(c, -14, -28, 28, 34, '#c9835e', 8);
  panel(c, -10, -20, 20, 24, '#6d8775', 4);
  line(c, [[-12, -21], [-20, -6]], '#dca17a', 7); line(c, [[12, -21], [24, -9]], '#dca17a', 7);
  ellipse(c, 0, -38, 12, 13, '#e7b58b');
  ellipse(c, 0, -48, 27, 8, '#d6be82', -0.08); ellipse(c, 0, -52, 16, 11, '#e3cc91');
  line(c, [[-15, -49], [14, -49]], '#9b9265', 3);
  if (s.tool === 'water') can(c, 32, -5, 1.02, s.particles.some(p => p.kind === 'water'));
  if (s.tool === 'plant') { panel(c, 19, -13, 17, 22, '#f3e4af', 2); leaf(c, 28, -2, 7, 0, '#79935c'); }
  if (s.tool === 'hand') { ellipse(c, 29, 2, 17, 10, '#bb955e'); line(c, [[17, 1], [18, -9], [37, -9], [41, 1]], '#d7bd83', 3); }
  if (s.tool === 'scarecrow') { line(c, [[22, -9], [41, -19]], '#947858', 4); leaf(c, 41, -17, 10, 0.7, '#c4b47b'); }
  c.restore();
}

export function drawWeather(c, s) {
  c.save(); c.beginPath(); c.roundRect(24, 179, 910, 541, 18); c.clip();
  if (s.weather === 'rain') {
    c.fillStyle = '#698e9c0d'; c.fillRect(24, 179, 910, 541);
    for (let i = 0; i < 95; i++) {
      const x = 24 + ((i * 73 + s.time * 36) % 910), y = 179 + ((i * 137 + s.time * 270) % 541);
      line(c, [[x, y], [x - 4, y + 14]], '#edf6da88', 1.4);
    }
    for (let i = 0; i < 18; i++) {
      c.beginPath(); c.ellipse(70 + i * 47, 460 + Math.sin(i * 9) * 10, 4 + (s.time * 9 + i) % 9, 2, 0, 0, Math.PI * 2); c.strokeStyle = '#eff5d960'; c.lineWidth = 1; c.stroke();
    }
  } else {
    for (let i = 0; i < 15; i++) ellipse(c, 80 + (i * 67 + s.time * 3) % 810, 247 + (i * 91 - s.time * 5) % 450, 1.4, 1.4, '#fcf2ba66');
  }
  if (s.activity > 18 || s.day % 2 === 0) for (let i = 0; i < 22; i++) {
    const x = 120 + i * 35 + Math.sin(s.time + i) * 9, y = 678 + Math.sin(s.time * 0.6 + i * 7) * 15;
    ellipse(c, x, y, 4, 4, '#f4e59718'); ellipse(c, x, y, 1.5, 1.5, '#f7edb8bb');
  }
  c.restore();
}
