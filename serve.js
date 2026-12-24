"use strict";
const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const files = new Map([
  ["/index.html", "text/html"], ["/index.css", "text/css"],
  ["/colors.js", "text/javascript"], ["/index.js", "text/javascript"]
]);
http.createServer((req, res) => {
  const route = req.url === "/" ? "/index.html" : req.url;
  if (!files.has(route)) return res.writeHead(404).end();
  fs.readFile(path.join(__dirname, route.slice(1)), (error, data) => {
    if (error) return res.writeHead(500).end();
    res.writeHead(200, {"Content-Type": files.get(route) + "; charset=utf-8"});
    res.end(data);
  });
}).listen(8080, "127.0.0.1", () => console.log("http://127.0.0.1:8080"));
