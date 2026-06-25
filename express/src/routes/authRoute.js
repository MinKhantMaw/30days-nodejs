import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import db from "../db.js";

const router = express.Router();
router.post("/register", (req, res) => {
  // Registration logic here
});

router.post("/login", (req, res) => {
  // Login logic here
});
export default router;
