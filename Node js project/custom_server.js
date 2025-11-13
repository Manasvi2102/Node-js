const http = require("http");
const fs = require("fs");
const path = require("path");
const PORT = 5001;
const serveFile = (filePath, contentType, res) => {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/html" });
      res.end("<h1>Server Error</h1>");
    } else {
      res.writeHead(200, { "Content-Type": contentType });
      res.end(data);
    }
  });
};
const server = http.createServer((req, res) => {
  console.log("Request URL:", req.url);
  let filePath = "";
  let contentType = "text/html";
  switch (req.url) {
    case "/":
      filePath = path.join(__dirname, "index.html");
      break;
    case "/about":
      filePath = path.join(__dirname, "about.html");
      break;
    case "/contact":
      filePath = path.join(__dirname, "contact.html");
      break;
    default:
      filePath = path.join(__dirname, "404.html");
      break;
  }
  serveFile(filePath, contentType, res);
});
server.listen(PORT, () => {
  console.log(` Server running at http://localhost:${PORT}`);
});