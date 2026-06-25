import express from "express";
import db from "../db.js";

const router = express.Router();

// Get all todos login users
router.get("/", async (req, res) => {
  try {
    const todos = await db.query("SELECT * FROM todos");
    res.json(todos.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server error");
  }
});

// Create a new todo for a logged-in user
router.post("/", async (req, res) => {
  const { user_id, task } = req.body;
});

// Update a todo for a logged-in user
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { task, completed } = req.body;
});

// Delete a todo for a logged-in user
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
});

export default router;
