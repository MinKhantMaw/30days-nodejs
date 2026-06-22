import http from "http";
import fs from "fs/promises";
import url from "url";
import path from "path";

const PORT = process.env.PORT || 8000;

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = http.createServer(async (req, res) => {
  try {
    let filePath;

    if (req.method === "GET") {
      if (req.url === "/") {
        filePath = path.join(__dirname, "public", "index.html");
      } else if (req.url === "/about") {
        filePath = path.join(__dirname, "public", "about.html");
      } else {
        throw new Error("Page Not Found");
      }

      const data = await fs.readFile(filePath);

      res.writeHead(200, {
        "Content-Type": "text/html",
      });

      res.end(data);
    }
  } catch (err) {
    res.writeHead(404, {
      "Content-Type": "text/html",
    });

    res.end("<h1>404 Page Not Found</h1>");
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
