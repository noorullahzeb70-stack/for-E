const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { getUsers, saveUsers } = require("../db");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

function toPublicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    isPremium: !!user.isPremium,
  };
}

router.post("/register", async (req, res) => {
  const { name, email, password } = req.body || {};

  if (!name || !email || !password) {
    return res.status(400).json({ error: "Name, email, and password are all required." });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: "Password needs to be at least 6 characters." });
  }

  const users = getUsers();
  if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return res.status(409).json({ error: "An account with that email already exists." });
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = {
    id: crypto.randomUUID(),
    name,
    email,
    passwordHash,
    isPremium: false,
    createdAt: new Date().toISOString(),
  };

  users.push(user);
  saveUsers(users);

  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET || "dev-secret", { expiresIn: "30d" });
  res.status(201).json({ token, user: toPublicUser(user) });
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body || {};
  const users = getUsers();
  const user = users.find((u) => u.email.toLowerCase() === (email || "").toLowerCase());

  if (!user || !(await bcrypt.compare(password || "", user.passwordHash))) {
    return res.status(401).json({ error: "Incorrect email or password." });
  }

  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET || "dev-secret", { expiresIn: "30d" });
  res.json({ token, user: toPublicUser(user) });
});

router.get("/me", requireAuth, (req, res) => {
  const users = getUsers();
  const user = users.find((u) => u.id === req.userId);
  if (!user) return res.status(404).json({ error: "Account not found." });
  res.json({ user: toPublicUser(user) });
});

// Placeholder upgrade endpoint. No real payment processor is wired up yet —
// this exists so the front-end flow can be designed and demoed end to end.
router.post("/upgrade-demo", requireAuth, (req, res) => {
  const users = getUsers();
  const user = users.find((u) => u.id === req.userId);
  if (!user) return res.status(404).json({ error: "Account not found." });
  user.isPremium = true;
  saveUsers(users);
  res.json({ user: toPublicUser(user) });
});

module.exports = router;
