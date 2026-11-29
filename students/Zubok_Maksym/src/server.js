const http = require("http");

const PORT = process.env.PORT || 3000;
const APP_VERSION = process.env.APP_VERSION || "1.0.0";

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify({
      status: "healthy",
      version: APP_VERSION
    }));
  }

  res.writeHead(200, {
    "Content-Type": "text/html; charset=utf-8"
  });

  res.end(`
    <!DOCTYPE html>
    <html lang="uk">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>DevOps Project</title>
      </head>
      <body>
        <h1>DevOps CI/CD Project</h1>
        <p>Автор: Zubok Maksym</p>
        <p>Застосунок успішно працює в Docker!</p>
        <p>Версія: ${APP_VERSION}</p>
        <p>Перевірка стану: <a href="/health">Health Check</a></p>
      </body>
    </html>
  `);
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Application started on port ${PORT}`);
});