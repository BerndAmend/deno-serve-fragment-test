import * as http from "node:http";

http.createServer(function (req, res) {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(req.url);
}).listen(8000);
