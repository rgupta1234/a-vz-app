const http = require('http');
const os = require('os');
const PORT = process.env.PORT || 8080;
// Change this message, commit and push: the webhook rebuilds and redeploys the app.
const MESSAGE = 'x Ravi Hello from a-vz! Version 1';
http.createServer((req, res) => {
  if (req.url === '/healthz') { res.writeHead(200); return res.end('ok'); }
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`<h1>${MESSAGE}</h1><p>Pod: <code>${os.hostname()}</code></p><p>Commit: <code>${process.env.OPENSHIFT_BUILD_COMMIT || 'local'}</code></p>`);
}).listen(PORT, () => console.log(`Listening on ${PORT}`));
