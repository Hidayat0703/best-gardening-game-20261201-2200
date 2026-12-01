// Read-only observation for browser playtests. Captures never set crops, time, inventory or weather.
export function observeGarden(state) {
  window.gardenSnapshot = () => JSON.parse(JSON.stringify(state));
}
