const http = require('http');

http.createServer((req, res) => {
  res.write("Hello from Jenkins CI/CD Project");
  res.end();
}).listen(3000);
