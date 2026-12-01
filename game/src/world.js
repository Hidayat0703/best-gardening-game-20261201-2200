// Gardening rules only. The browser observes this state; it cannot stage a special screenshot world.
import { CROPS, GOAL, SEASON_LENGTH, plotPosition, seasonFor, weatherFor } from './config.js';
import { createRandom } from './random.js';

export function createWorld(seed) {
  const random = createRandom(seed);
  const state = {
    phase: 'title', day: 1, coins: 18, earned: 0, wood: 4, woodDay: 0,
    seeds: [8, 8, 6, 8], basket: [0, 0, 0, 0], tool: 'water', selectedSeed: 0,
    focus: 0, hover: -1, weather: 'sun', time: 0, activity: 0, transition: 0,
    message: 'A hillside of possibilities. Sow something good.', messageTime: 6,
    dayNote: 'SPRING 1 · A new beginning', sound: false, paused: false,
    player: { x: 483, y: 469, targetX: 483, targetY: 469 },
    plots: Array.from({ length: 24 }, () => ({ crop: -1, growth: 0, moisture: 1, soil: 2, last: -1, aphids: false, flash: 0 })),
    scarecrows: [false, false, false, false], particles: [],
    stats: { planted: 0, watered: 0, harvested: 0, shooed: 0, days: 0, bought: 0, sold: 0 },
  };

  function tell(message) { state.message = message; state.messageTime = 5; }
  function burst(index, kind, label) {
    const p = plotPosition(index);
    state.particles.push({ x: p.x, y: p.y - 32, life: 1.2, kind, label });
    state.plots[index].flash = 0.55;
  }
  function selectSeed(index) {
    state.selectedSeed = index; state.tool = 'plant';
    const crop = CROPS[index];
    tell(`${crop.name}: ${crop.days} wet nights · sells for ${crop.value} coins each.`);
  }
  function start() { if (state.phase === 'title') { state.phase = 'play'; tell('Pick a seed (1–4), then click a plot. Water it before ending the day.'); } }
  function usePlot(index) {
    if (state.phase !== 'play' || state.transition > 0 || state.paused || index < 0 || index > 23) return;
    state.focus = index;
    const plot = state.plots[index], pos = plotPosition(index), bed = Math.floor(index / 6);
    state.player.targetX = Math.min(880, pos.x + 57);
    state.player.targetY = (bed < 2 ? 455 : 669);
    if (state.tool === 'water') {
      if (plot.moisture === 3) { tell('Already watered. This soil holds three drops.'); return; }
      plot.moisture = 3; state.stats.watered++; burst(index, 'water', '+3 WATER');
      tell('Soaked! Moisture stays in the soil between days.');
    } else if (state.tool === 'plant') {
      if (plot.crop !== -1) { tell('This plot is growing. Use H to inspect or harvest it.'); return; }
      const id = state.selectedSeed;
      if (!state.seeds[id]) { tell('Out of that seed. Buy a packet at the market on the right.'); return; }
      if (plot.last !== -1 && plot.last !== id) plot.soil = Math.min(3, plot.soil + 1);
      state.seeds[id]--; plot.crop = id; plot.growth = 0; plot.aphids = false;
      state.stats.planted++; burst(index, 'leaf', 'SOWN');
      tell(`${CROPS[id].name} planted. ${seasonFor(state.day).crop === id ? 'In season: faster growth and one extra harvest!' : 'Water now; the calendar helps you plan the harvest.'}`);
    } else if (state.tool === 'hand') {
      if (plot.crop < 0) { tell('An empty plot. Change crops after harvest to restore soil.'); return; }
      const crop = CROPS[plot.crop];
      if (plot.aphids) {
        plot.aphids = false; state.stats.shooed++; burst(index, 'leaf', 'SHOO!');
        tell('Aphids shooed! The crop is safe to pick.');
      } else if (plot.growth >= crop.days) {
        const yieldCount = 2 + (seasonFor(state.day).crop === plot.crop ? 1 : 0) + (plot.soil === 3 ? 1 : 0);
        state.basket[plot.crop] += yieldCount; state.stats.harvested += yieldCount;
        burst(index, 'gold', `+${yieldCount} ${crop.name.toUpperCase()}`);
        plot.last = plot.crop;
        plot.soil = plot.crop === 1 ? Math.min(3, plot.soil + 1) : Math.max(0, plot.soil - 1);
        plot.crop = -1; plot.growth = 0;
        tell(`${yieldCount} ${crop.name.toLowerCase()} in your basket. Sell at the market, or keep growing.`);
      } else tell(`${crop.name}: ${Math.max(0, crop.days - plot.growth).toFixed(1).replace('.0', '')} growth left. ${plot.moisture ? 'Soil is watered.' : 'Dry soil cannot grow.'}`);
    } else if (state.tool === 'scarecrow') {
      if (state.scarecrows[bed]) { tell('This whole terrace is already protected.'); return; }
      if (state.wood < 3) { tell('A scarecrow needs 3 wood. Collect one from the woodpile each day.'); return; }
      state.wood -= 3; state.scarecrows[bed] = true;
      for (let i = bed * 6; i < bed * 6 + 6; i++) state.plots[i].aphids = false;
      burst(index, 'gold', 'PROTECTED'); tell('A little straw guardian. All six plots are safe from aphids.');
    }
    state.activity++;
  }
  function buySeed(id) {
    if (state.phase !== 'play' || state.transition || state.paused) return;
    const crop = CROPS[id];
    if (state.coins < crop.price) { tell('Not enough coins. Your harvest basket pays for the next planting.'); return; }
    state.coins -= crop.price; state.seeds[id] += 3; state.stats.bought++;
    selectSeed(id); tell(`Bought 3 ${crop.name.toLowerCase()} seeds for ${crop.price} coins.`);
  }
  function sell() {
    if (state.phase !== 'play' || state.transition || state.paused) return;
    const amount = state.basket.reduce((sum, n, i) => sum + n * CROPS[i].value, 0);
    if (!amount) { tell('Your basket is empty. Harvest a ripe crop with H.'); return; }
    state.coins += amount; state.earned += amount; state.basket.fill(0); state.stats.sold += amount;
    tell(`Market day! +${amount} coins. ${Math.max(0, GOAL - state.earned)} to the hillside festival.`);
  }
  function collectWood() {
    if (state.phase !== 'play' || state.paused || state.transition) return;
    if (state.woodDay === state.day) { tell('The woodpile will have another piece tomorrow.'); return; }
    state.wood++; state.woodDay = state.day; tell('+1 wood. A scarecrow costs 3 and guards a whole terrace.');
  }
  function endDay() {
    if (state.phase !== 'play' || state.transition || state.paused) return;
    let grown = 0;
    for (let i = 0; i < state.plots.length; i++) {
      const p = state.plots[i];
      if (p.crop >= 0 && p.moisture > 0 && !p.aphids) {
        const bonus = seasonFor(state.day).crop === p.crop ? 0.5 : 0;
        p.growth = Math.min(CROPS[p.crop].days, p.growth + 1 + bonus + (p.soil === 3 ? 0.25 : 0));
        grown++;
      }
      if (p.crop >= 0 && p.growth >= CROPS[p.crop].days && !state.scarecrows[Math.floor(i / 6)] && random() < 0.26) p.aphids = true;
      p.moisture = Math.max(0, p.moisture - (seasonFor(state.day).name === 'Summer' ? 2 : 1));
    }
    state.day++; state.stats.days++; state.weather = weatherFor(state.day);
    if (state.weather === 'rain') for (const p of state.plots) p.moisture = 3;
    state.activity = 0; state.transition = 0.9;
    state.dayNote = `${seasonFor(state.day).name.toUpperCase()} ${(state.day - 1) % SEASON_LENGTH + 1} · ${state.weather === 'rain' ? 'Rain fills every plot' : `${grown} crops grew overnight`}`;
    tell(state.weather === 'rain' ? 'A gift from the clouds. All soil is full; save your watering for tomorrow.' : `${grown} crops grew overnight. Check for ripe fruit and keep an eye on aphids.`);
    if (state.day > 24) {
      state.phase = 'end';
      state.dayNote = state.earned >= GOAL ? 'THE HILLSIDE FESTIVAL IS HERE' : 'A YEAR WELL GROWN';
    }
  }
  function update(dt) {
    if (state.paused) return;
    state.time += dt; state.transition = Math.max(0, state.transition - dt);
    state.messageTime = Math.max(0, state.messageTime - dt);
    for (const p of state.plots) p.flash = Math.max(0, p.flash - dt);
    state.player.x += (state.player.targetX - state.player.x) * Math.min(1, dt * 8);
    state.player.y += (state.player.targetY - state.player.y) * Math.min(1, dt * 8);
    for (const p of state.particles) { p.life -= dt; p.y -= dt * 22; }
    state.particles = state.particles.filter(p => p.life > 0);
  }
  return { state, start, selectSeed, usePlot, buySeed, sell, collectWood, endDay, update, tell };
}
