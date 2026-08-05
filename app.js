const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`
<!DOCTYPE html>
<html lang="zh">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hello Node</title>
  <style>
    body { font-family: sans-serif; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; background: #1a1a2e; color: #eee; }
    .card { text-align: center; padding: 2rem; }
    h1 { color: #e94560; }
    p { color: #a8a8b3; }
  </style>
</head>
<body>
  <div class="card">
    <h1>Hello Node.js</h1>
    <p>这是一个最小化的 Node.js Web 应用</p>
    <p>服务器时间：${new Date().toISOString()}</p>
    <p>北京时间：${new Date().toLocaleString('zh-CN', { timeZone: 'Asia/Shanghai' })}</p>
    <p>温哥华时间：${new Date().toLocaleString('zh-CN', { timeZone: 'America/Vancouver' })}</p>
  </div>
</body>
</html>
  `);
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
