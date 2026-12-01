// Boot the seeded garden, bind genuine controls, and paint a fixed-step world.
import { SEED } from './config.js';
import { createWorld } from './world.js';
import { createRenderer } from './render.js';
import { bindGardenInput } from './input.js';
import { createGardenSound } from './sound.js';
import { observeGarden } from './shots.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const world = createWorld(SEED);
const renderer = createRenderer(canvas);
bindGardenInput(canvas, world, createGardenSound(world.state));
observeGarden(world.state);
let previous = performance.now(), accumulator = 0, announced = '';
function frame(now) {
  accumulator += Math.min(0.1, (now - previous) / 1000); previous = now;
  while (accumulator >= 1 / 60) { world.update(1 / 60); accumulator -= 1 / 60; }
  renderer.draw(world.state);
  if (announced !== world.state.message) { status.textContent = world.state.message; announced = world.state.message; }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
