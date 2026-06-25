import express from "express";
import path, { dirname } from "path";
import { fileURLToPath } from "url";
import authRoute from "./routes/authRoute.js";
import todoRoute from "./routes/todoRoute.js";

const app = express();
const PORT = process.env.PORT || 3000;

// get the file path from the url module
const __filename = fileURLToPath(import.meta.url);
// get the directory name from the path module
const __dirname = dirname(__filename);

// middleware to parse incoming JSON requests
app.use(express.json());

// serves the HTML file from the public folder
// Tells express to serve static files from the public folder /
// file . Aye request for the css file will be served from the public folder

app.use(express.static(path.join(__dirname, "../public")));

// serving up the HTML file from the public folder
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Routes
app.use("/auth", authRoute);
app.use("/todos", todoRoute);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
