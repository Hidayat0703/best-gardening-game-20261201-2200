// Pointer and keyboard are two ways to use the same garden actions. No screenshot shortcuts.
import { FIELD, TOOLS, plotPosition } from './config.js';

export function bindGardenInput(canvas, world, sound) {
  const s = world.state;
  const point = event => {
    const r = canvas.getBoundingClientRect(), scale = Math.min(r.width / FIELD.width, r.height / FIELD.height);
    return { x: (event.clientX - r.left - (r.width - FIELD.width * scale) / 2) / scale, y: (event.clientY - r.top - (r.height - FIELD.height * scale) / 2) / scale };
  };
  const plotAt = (x, y) => Array.from({ length: 24 }, (_, i) => i).find(i => {
    const p = plotPosition(i); return Math.abs(p.x - x) < 43 && Math.abs(p.y - y) < 26;
  }) ?? -1;
  function act(fn) { sound.unlock(); const before = JSON.stringify(s.stats); fn(); if (JSON.stringify(s.stats) !== before) sound.note(s.tool); }
  canvas.addEventListener('pointermove', e => { const p = point(e); s.hover = plotAt(p.x, p.y); });
  canvas.addEventListener('pointerleave', () => { s.hover = -1; });
  canvas.addEventListener('pointerdown', e => {
    const { x, y } = point(e); canvas.focus();
    if (s.phase === 'title') { act(world.start); return; }
    if (s.phase === 'end') { if (x > 454 && x < 828 && y > 521 && y < 584) location.reload(); return; }
    if (x > 1091 && y > 22 && y < 77) { act(world.endDay); return; }
    if (x > 1010 && x < 1077 && y > 22 && y < 77) { s.sound = !s.sound; sound.unlock(); return; }
    if (y > 742 && y < 789 && x > 28 && x < 931) {
      const index = Math.min(3, Math.floor((x - 28) / 226)); s.tool = TOOLS[index].id; world.tell(TOOLS[index].hint); return;
    }
    if (x > 958 && x < 1245 && y > 228 && y < 452) {
      const index = Math.floor((y - 228) / 56);
      if (x > 1176) act(() => world.buySeed(index)); else world.selectSeed(index);
      return;
    }
    if (x > 974 && x < 1229 && y > 573 && y < 615) { act(world.sell); return; }
    if (x > 749 && x < 899 && y > 193 && y < 226) { act(world.collectWood); return; }
    const index = plotAt(x, y); if (index !== -1) act(() => world.usePlot(index));
  });
  window.addEventListener('keydown', e => {
    if (e.repeat) return;
    if (s.phase === 'title' && ['Enter', 'Space'].includes(e.code)) { e.preventDefault(); act(world.start); return; }
    if (s.phase !== 'play') return;
    if (e.code === 'Escape') { s.paused = !s.paused; return; }
    if (/^Digit[1-4]$/.test(e.code)) { world.selectSeed(Number(e.code.at(-1)) - 1); return; }
    const tool = TOOLS.find(t => e.code === `Key${t.key}`);
    if (tool) { s.tool = tool.id; world.tell(tool.hint); return; }
    if (e.code.startsWith('Arrow')) {
      e.preventDefault();
      const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }[e.code];
      s.focus = (s.focus + delta + 24) % 24; s.hover = -1;
    } else if (e.code === 'Space') { e.preventDefault(); act(() => world.usePlot(s.focus)); }
    else if (e.code === 'Enter') { e.preventDefault(); act(world.endDay); }
    else if (e.code === 'KeyM') act(world.sell);
    else if (e.code === 'KeyB') act(() => world.buySeed(s.selectedSeed));
    else if (e.code === 'KeyL') act(world.collectWood);
  });
}
