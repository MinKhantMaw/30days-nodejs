import { createServer } from "http";

const PORT = process.env.PORT || 8000;

const users = [
  { id: 1, name: "John Doe" },
  { id: 2, name: "Min Doe" },
  { id: 3, name: "Khant Doe" },
];

// Logger Middleware
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
};

// JSON Middleware
const jsonMiddleware = (req, res, next) => {
  res.setHeader("Content-Type", "application/json");
  next();
};

// GET /api/users
const getUsersHandler = (req, res) => {
  res.writeHead(200);
  res.end(JSON.stringify(users));
};

// GET /api/users/:id
const getUserByIdHandler = (req, res) => {
  const id = parseInt(req.url.split("/")[3], 10);

  const user = users.find((u) => u.id === id);

  if (!user) {
    res.writeHead(404);
    return res.end(
      JSON.stringify({
        message: "User not found",
      }),
    );
  }

  res.writeHead(200);
  res.end(JSON.stringify(user));
};

// POST /api/users
const createUserHandler = (req, res) => {
  let body = "";

  req.on("data", (chunk) => {
    body += chunk.toString();
  });

  req.on("end", () => {
    try {
      const data = JSON.parse(body);

      if (!data.name) {
        res.writeHead(400);
        return res.end(
          JSON.stringify({
            message: "Name is required",
          }),
        );
      }

      const newUser = {
        id: users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1,
        name: data.name,
      };

      users.push(newUser);

      res.writeHead(201);

      res.end(
        JSON.stringify({
          message: "User created successfully",
          data: newUser,
        }),
      );
    } catch (error) {
      res.writeHead(400);

      res.end(
        JSON.stringify({
          message: "Invalid JSON",
        }),
      );
    }
  });
};

// 404 Handler
const notFoundHandler = (req, res) => {
  res.writeHead(404);

  res.end(
    JSON.stringify({
      message: "Route not found",
    }),
  );
};

const server = createServer((req, res) => {
  logger(req, res, () => {
    jsonMiddleware(req, res, () => {
      // GET /api/users
      if (req.method === "GET" && req.url === "/api/users") {
        return getUsersHandler(req, res);
      }

      // GET /api/users/:id
      if (req.method === "GET" && /^\/api\/users\/\d+$/.test(req.url)) {
        return getUserByIdHandler(req, res);
      }

      // POST /api/users
      if (req.method === "POST" && req.url === "/api/users") {
        return createUserHandler(req, res);
      }

      // Route Not Found
      return notFoundHandler(req, res);
    });
  });
});

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
