// A tiny website that only your own computer can open.
const http = require('http');

const escape = (text) => String(text).replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

function time(seconds) {
  if (seconds < 60) return `${seconds} sec`;
  const minutes = Math.floor(seconds / 60);
  return minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} h ${minutes % 60} min`;
}

function page(stats) {
  const rows = Object.keys(stats).sort().reverse().map((day) => {
    const { focused, distracted, sites } = stats[day];
    const worst = Object.entries(sites).sort((a, b) => b[1] - a[1])
      .map(([name, seconds]) => `${escape(name)} (${time(seconds)})`).join(', ');
    return `<tr><td>${escape(day)}</td><td>${time(focused)}</td><td>${time(distracted)}</td><td>${worst || '-'}</td></tr>`;
  }).join('');

  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><meta http-equiv="refresh" content="10">
<title>Duck Diary</title>
<style>
  body { font-family: sans-serif; background: #fff8d6; color: #222; max-width: 700px; margin: 40px auto; padding: 0 16px; }
  table { width: 100%; border-collapse: collapse; background: white; }
  th, td { border: 1px solid #222; padding: 8px; text-align: left; }
</style></head>
<body><h1>Duck Diary</h1>
<table><tr><th>Day</th><th>Not distracted</th><th>Distracted</th><th>Culprits</th></tr>
${rows || '<tr><td colspan="4">Nothing yet. Check back in a moment.</td></tr>'}
</table></body></html>`;
}

// Resolves with the address of the page once the server is running.
function start(getStats) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((request, response) => {
      // Refuse requests that arrive under any other host name.
      if (request.headers.host !== `127.0.0.1:${server.address().port}`) {
        response.writeHead(403).end();
        return;
      }
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      response.end(page(getStats()));
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => resolve(`http://127.0.0.1:${server.address().port}`));
  });
}

module.exports = { start, page };
