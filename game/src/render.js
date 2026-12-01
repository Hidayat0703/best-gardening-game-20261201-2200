// Composition only: one canvas, a fixed logical resolution and a responsive letterbox.
import { FIELD, PALETTE } from './config.js';
import { drawLandscape, drawBeds, drawGardener, drawWeather } from './scenery.js';
import { drawHeader, drawMarket, drawGardenLabels, drawTools, drawTitle, drawEnd } from './ui.js';
import { panel, text } from './paint.js';

export function createRenderer(canvas) {
  const c = canvas.getContext('2d');
  let scale, left, top;
  function resize() {
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(innerWidth * ratio); canvas.height = Math.round(innerHeight * ratio);
    scale = Math.min(canvas.width / FIELD.width, canvas.height / FIELD.height);
    left = (canvas.width - FIELD.width * scale) / 2; top = (canvas.height - FIELD.height * scale) / 2;
  }
  function draw(s) {
    c.setTransform(1, 0, 0, 1, 0, 0); c.fillStyle = '#273d32'; c.fillRect(0, 0, canvas.width, canvas.height);
    c.setTransform(scale, 0, 0, scale, left, top); c.fillStyle = PALETTE.paper; c.fillRect(0, 0, FIELD.width, FIELD.height);
    drawHeader(c, s); drawLandscape(c, s); drawBeds(c, s); drawGardener(c, s); drawWeather(c, s);
    drawMarket(c, s); drawGardenLabels(c, s); drawTools(c, s);
    if (s.phase === 'title') drawTitle(c);
    if (s.phase === 'end') drawEnd(c, s);
    if (s.paused) { panel(c, 353, 448, 290, 52, '#f4f0dd', 10); text(c, 'PAUSED · ESC TO RESUME', 498, 480, 15, '#4a6647', '600', 'center'); }
    for (const p of s.particles) {
      c.save(); c.globalAlpha = Math.min(1, p.life * 2);
      panel(c, p.x - 53, p.y - 18, 106, 27, p.kind === 'water' ? '#d8ece1' : '#f1e5b5', 8);
      text(c, p.label, p.x, p.y, 11, p.kind === 'water' ? '#3b7377' : '#5e7144', '700', 'center'); c.restore();
    }
    if (s.transition > 0) { c.fillStyle = `rgba(250,244,214,${Math.sin(s.transition / 0.9 * Math.PI) * 0.72})`; c.fillRect(24, 179, 910, 541); }
  }
  resize(); addEventListener('resize', resize);
  return { draw };
}
