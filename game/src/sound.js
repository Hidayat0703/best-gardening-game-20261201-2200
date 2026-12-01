// Optional tiny, original garden tones. Starts only after an input gesture; entirely offline.
export function createGardenSound(state) {
  let audio;
  function unlock() {
    if (!state.sound) return;
    try { audio ??= new (window.AudioContext || window.webkitAudioContext)(); if (audio.state === 'suspended') audio.resume(); } catch { /* Audio is decoration; gardening works without it. */ }
  }
  function note(tool) {
    if (!state.sound || !audio) return;
    const tones = tool === 'water' ? [660, 880] : tool === 'plant' ? [392, 523] : [523, 659, 784];
    tones.forEach((frequency, i) => {
      const oscillator = audio.createOscillator(), gain = audio.createGain(), now = audio.currentTime + i * 0.055;
      oscillator.type = 'sine'; oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0, now); gain.gain.linearRampToValueAtTime(0.035, now + 0.012); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      oscillator.connect(gain); gain.connect(audio.destination); oscillator.start(now); oscillator.stop(now + 0.21);
    });
  }
  return { unlock, note };
}
