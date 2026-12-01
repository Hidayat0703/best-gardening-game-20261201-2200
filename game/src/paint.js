// Small canvas primitives. All paths, textures, typography and icons are drawn locally.
export function panel(c, x, y, w, h, fill, radius = 12, stroke = null) {
  c.beginPath(); c.roundRect(x, y, w, h, radius); c.fillStyle = fill; c.fill();
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = 1; c.stroke(); }
}
export function ellipse(c, x, y, rx, ry, fill, rotation = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2); c.fillStyle = fill; c.fill();
}
export function line(c, points, color, width = 2) {
  c.beginPath(); c.moveTo(points[0][0], points[0][1]);
  for (const p of points.slice(1)) c.lineTo(p[0], p[1]);
  c.strokeStyle = color; c.lineWidth = width; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke();
}
export function text(c, value, x, y, size = 16, color = '#2d4438', weight = '400', align = 'left', serif = false) {
  c.font = `${weight} ${size}px ${serif ? 'Georgia, serif' : 'system-ui, sans-serif'}`;
  c.textAlign = align; c.textBaseline = 'alphabetic'; c.fillStyle = color; c.fillText(value, x, y);
}
export function leaf(c, x, y, size, angle, color = '#6a9157') {
  c.save(); c.translate(x, y); c.rotate(angle); c.beginPath(); c.moveTo(0, 0);
  c.bezierCurveTo(-size, -size * 0.4, -size * 0.7, -size * 1.4, 0, -size * 1.5);
  c.bezierCurveTo(size * 0.7, -size * 1.4, size, -size * 0.4, 0, 0);
  c.fillStyle = color; c.fill(); line(c, [[0, -1], [0, -size * 1.1]], '#e2e5af77', 1); c.restore();
}
export function drop(c, x, y, size, color = '#78b7c0') {
  c.beginPath(); c.moveTo(x, y - size); c.bezierCurveTo(x - size, y, x - size, y + size * 0.75, x, y + size * 0.75);
  c.bezierCurveTo(x + size, y + size * 0.75, x + size, y, x, y - size); c.fillStyle = color; c.fill();
}
export function sun(c, x, y, radius = 12, color = '#d6a64c') {
  ellipse(c, x, y, radius, radius, color);
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; line(c, [[x + Math.cos(a) * (radius + 4), y + Math.sin(a) * (radius + 4)], [x + Math.cos(a) * (radius + 8), y + Math.sin(a) * (radius + 8)]], color, 2); }
}
export function can(c, x, y, scale = 1, pouring = false) {
  c.save(); c.translate(x, y); c.scale(scale, scale);
  line(c, [[-10, -9], [-14, -20], [0, -24], [9, -16]], '#b8c9bf', 4);
  panel(c, -17, -10, 29, 24, '#659ea4', 5, '#3c727c');
  panel(c, -13, -7, 5, 17, '#a6d1c6', 2);
  line(c, [[9, 3], [28, -9], [32, -7]], '#699aa0', 8);
  line(c, [[29, -13], [35, -5]], '#d7dfc4', 4);
  if (pouring) for (let i = 0; i < 4; i++) drop(c, 36 + i * 4, -2 + i * 6, 2, '#addade');
  c.restore();
}
