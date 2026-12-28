// Saves how you spent each day, in a JSON file on your own computer.
// Only seconds and the matching word from config.json are kept, never window titles.
const fs = require('fs');

function dayKey(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

// distraction is the matching word, or null if you weren't distracted.
function record(stats, day, seconds, distraction) {
  const today = stats[day] || { focused: 0, distracted: 0, sites: {} };
  if (distraction) {
    today.distracted += seconds;
    today.sites[distraction] = (today.sites[distraction] || 0) + seconds;
  } else {
    today.focused += seconds;
  }
  stats[day] = today;
  return stats;
}

function load(file) {
  try {
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    if (error.code !== 'ENOENT') {
      console.error(`Couldn't read ${file}, keeping a backup: ${error.message}`);
      fs.copyFileSync(file, `${file}.bak`);
    }
    return {};
  }
}

function save(file, stats) {
  fs.writeFileSync(file, JSON.stringify(stats, null, 2));
}

module.exports = { dayKey, record, load, save };
