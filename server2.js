import { createServer } from "http";

const PORT = process.env.PORT;
const user = [
  { id: 1, name: "John Doe" },
  { id: 1, name: "Min Doe" },
  { id: 1, name: "Khant Doe" },
];

const server = createServer((req, res) => {
  if (req.url === "/api/users" && req.method === "GET") {
    res.setHeader("Content-Type", "application/json");
    res.write(JSON.stringify(user));
    res.end();
  } else if (req.url.match(/^\/api\/users\/\d+$/) && req.method === "GET") {
    const id = parseInt(req.url.split("/")[3]);
    const userData = user.find((u) => u.id === id);
    if (userData) {
      res.setHeader("Content-Type", "application/json");
      res.write(JSON.stringify(userData));
      res.end();
    } else {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.write(JSON.stringify({ message: "User not found" }));
      res.end();
    }
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.write(JSON.stringify({ message: "Route not found" }));
    res.end();
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on ${PORT}`);
});
