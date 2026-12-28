// Pure logic with no Electron in it, so it is easy to test.
function isDistracting(activeWindow, distractions) {
  const text = activeWindow.toLowerCase();
  return distractions.some((word) => text.includes(word.toLowerCase()));
}

function nextMood(mood, distracted, config) {
  const change = distracted ? -config.moodLostPerCheck : config.moodGainedPerCheck;
  return Math.max(0, Math.min(100, mood + change));
}

function faceFor(mood) {
  if (mood > 66) return 'happy';
  if (mood > 33) return 'worried';
  return 'devastated';
}

module.exports = { isDistracting, nextMood, faceFor };
