const http = require('node:http'),
  fs = require('node:fs'),
  path = require('node:path');
module.exports = async function serve() {
  const base = path.resolve(__dirname, '..');
  let offline = false;
  const server = http.createServer((req, res) => {
    if (offline) return req.socket.destroy();
    let file = new URL(req.url, 'http://localhost').pathname.replace(/^\/lernwelt\//, '');
    if (!file || file.endsWith('/')) file += 'index.html';
    const target = path.resolve(base, file);
    if (!target.startsWith(base + path.sep) || !fs.existsSync(target) || !fs.statSync(target).isFile()) {
      res.writeHead(404);
      res.end();
      return;
    }
    res.setHeader(
      'content-type',
      {
        html: 'text/html',
        js: 'text/javascript',
        mjs: 'text/javascript',
        css: 'text/css',
        json: 'application/json',
        svg: 'image/svg+xml',
        pdf: 'application/pdf',
        ulaw: 'application/octet-stream',
        webmanifest: 'application/manifest+json',
      }[file.split('.').pop()] + ';charset=utf-8',
    );
    res.end(fs.readFileSync(target));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  return {
    url: 'http://127.0.0.1:' + server.address().port + '/lernwelt/',
    setOffline(value) {
      offline = value;
    },
    close: () => server.close(),
  };
};
