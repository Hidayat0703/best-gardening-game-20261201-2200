// Recognisable silhouettes for each crop and each growth stage; no sprite sheets or borrowed art.
import { CROPS } from './config.js';
import { ellipse, leaf, line, panel } from './paint.js';

export function drawCrop(c, id, growth, x, y, scale = 1) {
  const crop = CROPS[id], fraction = Math.min(1, growth / crop.days), ripe = fraction >= 1;
  c.save(); c.translate(x, y); c.scale(scale, scale);
  ellipse(c, 0, 4, 23 + fraction * 5, 8, '#302b2840');
  if (fraction === 0) {
    ellipse(c, 0, 0, 15, 6, '#987455'); line(c, [[-7, 0], [-1, -2], [5, 0]], '#c7a16d', 2);
    if (id === 3) {
      for (let i = 0; i < 3; i++) line(c, [[0, -1], [(i - 1) * 8, -12 + i % 2 * 3]], '#8ba766', 2);
      ellipse(c, 0, -1, 3, 2, '#d39c5b');
    } else {
      leaf(c, 0, -2, id === 2 ? 10 : id === 1 ? 8 : 6, -0.7, '#a6bb6c');
      leaf(c, 1, -2, id === 2 ? 10 : id === 1 ? 8 : 6, 0.7, '#789756');
      if (id === 0) leaf(c, 0, -5, 5, 0, '#648b54');
    }
  } else if (id === 0) {
    const height = 14 + fraction * 35;
    line(c, [[4, 3], [5, -49]], '#b3a07b', 3);
    line(c, [[0, 2], [-2, -height]], '#4d7745', 4);
    for (let i = 0; i < 5; i++) leaf(c, -1, -10 - i * height / 6, 8 + fraction * 4, i % 2 ? 1.1 : -1.1, i % 2 ? '#728e4d' : '#4d7848');
    if (fraction > 0.45) for (const [fx, fy] of [[-15, -20], [12, -33], [10, -8], [-11, -42]]) {
      ellipse(c, fx, fy, ripe ? 8 : 5, ripe ? 8 : 5, ripe ? '#de694d' : '#d7bd64');
      ellipse(c, fx - 2, fy - 3, 2, 2, '#ffdb9f99');
      line(c, [[fx - 4, fy - 6], [fx, fy - 9], [fx + 3, fy - 6]], '#5e7743', 2);
    }
  } else if (id === 1) {
    line(c, [[-22, 6], [-11, -61], [12, -61], [23, 6]], '#bca47e', 3);
    line(c, [[-16, -15], [17, -15]], '#cbb88d', 2); line(c, [[-13, -38], [14, -38]], '#cbb88d', 2);
    const height = 16 + fraction * 44;
    line(c, [[0, 4], [-5, -height / 2], [5, -height]], '#577546', 3);
    for (let i = 0; i < 6; i++) leaf(c, i % 2 ? 3 : -4, -6 - i * height / 7, 8 + fraction * 3, i % 2 ? 1.0 : -0.95, i % 2 ? '#a1b769' : '#718c51');
    if (fraction > 0.5) for (const [bx, by] of [[-12, -24], [13, -33], [-5, -45], [16, -10]]) {
      line(c, [[bx, by], [bx + 2, by + 9], [bx - 1, by + 15]], ripe ? '#c5d889' : '#93af64', ripe ? 6 : 3);
    }
  } else if (id === 2) {
    for (let i = 0; i < 5; i++) { const a = i * 1.25; leaf(c, Math.cos(a) * 13, Math.sin(a) * 7 - 5, 10 + fraction * 7, a, i % 2 ? '#6f8e5d' : '#91a16a'); }
    if (fraction > 0.35) {
      const size = ripe ? 20 : 9 + fraction * 10;
      ellipse(c, 0, -10, size, size * 0.8, ripe ? '#da9547' : '#a4a467');
      ellipse(c, 0, -11, size * 0.57, size * 0.8, ripe ? '#eab363' : '#b6b176');
      ellipse(c, 0, -11, size * 0.21, size * 0.8, ripe ? '#f1c17a' : '#b9bb81');
      line(c, [[0, -10 - size * 0.7], [2, -17 - size * 0.7], [6, -19 - size * 0.7]], '#66744c', 4);
    }
  } else {
    if (ripe) { c.beginPath(); c.moveTo(-9, -6); c.lineTo(0, 15); c.lineTo(10, -6); c.closePath(); c.fillStyle = '#ed9f56'; c.fill(); line(c, [[-4, 0], [3, 1]], '#bf743a', 1); }
    for (let i = 0; i < 5; i++) {
      const a = (i - 2) * 0.4, height = 14 + fraction * 25;
      line(c, [[0, -5], [Math.sin(a) * 23, -height]], '#5b834b', 2);
      leaf(c, Math.sin(a) * 14, -height * 0.7, 7 + fraction * 4, a, i % 2 ? '#9ab36c' : '#648e54');
    }
  }
  c.restore();
}
export function drawProduce(c, id, x, y, scale = 1) {
  c.save(); c.translate(x, y); c.scale(scale, scale);
  if (id === 0) { ellipse(c, 0, 1, 12, 11, '#dc7154'); leaf(c, 0, -7, 7, 0.8, '#6f8e50'); ellipse(c, -4, -2, 3, 2, '#efac7a'); }
  if (id === 1) { for (let i = 0; i < 3; i++) line(c, [[-8 + i * 7, -10], [-10 + i * 7, 3], [-6 + i * 7, 12]], '#92ac62', 6); }
  if (id === 2) { for (let i = 0; i < 3; i++) ellipse(c, (i - 1) * 7, 1, 8, 11, ['#d88d44', '#e8aa59', '#d88d44'][i]); line(c, [[0, -10], [2, -15]], '#6a7d48', 4); }
  if (id === 3) { c.beginPath(); c.moveTo(-8, -7); c.lineTo(0, 15); c.lineTo(9, -7); c.closePath(); c.fillStyle = '#e59a50'; c.fill(); for (let i = 0; i < 3; i++) leaf(c, 0, -5, 7, (i - 1) * 0.6, '#7f995a'); }
  c.restore();
}
export function drawScarecrow(c, x, y) {
  line(c, [[x, y + 5], [x, y - 65]], '#947857', 5);
  line(c, [[x - 24, y - 38], [x + 24, y - 38]], '#a17f58', 4);
  panel(c, x - 12, y - 49, 24, 31, '#bd7455', 4);
  ellipse(c, x, y - 60, 12, 12, '#e8cd8d');
  ellipse(c, x - 4, y - 61, 1.6, 2, '#5d6346'); ellipse(c, x + 4, y - 61, 1.6, 2, '#5d6346');
  line(c, [[x - 20, y - 69], [x + 20, y - 69]], '#d5b573', 5);
  panel(c, x - 11, y - 82, 22, 13, '#d2b477', 3);
  line(c, [[x - 7, y - 48], [x + 12, y - 34]], '#e6c781', 4);
}
