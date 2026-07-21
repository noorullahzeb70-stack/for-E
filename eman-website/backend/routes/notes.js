const express = require("express");
const crypto = require("crypto");
const { getNotes, saveNotes, getUsers } = require("../db");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

function currentUser(req) {
  return getUsers().find((u) => u.id === req.userId);
}

// GET /api/notes?search=term
router.get("/", requireAuth, (req, res) => {
  const user = currentUser(req);
  const search = (req.query.search || "").toLowerCase();

  let notes = getNotes().filter((n) => n.userId === req.userId);
  if (search) {
    notes = notes.filter(
      (n) => n.title.toLowerCase().includes(search) || n.content.toLowerCase().includes(search)
    );
  }

  // Lock premium note content for non-premium users, but still show the title
  notes = notes.map((n) => {
    if (n.isPremium && !user.isPremium) {
      return { ...n, content: "", locked: true };
    }
    return { ...n, locked: false };
  });

  notes.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  res.json({ notes });
});

router.post("/", requireAuth, (req, res) => {
  const { title, content, isPremium } = req.body || {};
  if (!title || !title.trim()) {
    return res.status(400).json({ error: "Give the note a title first." });
  }

  const notes = getNotes();
  const now = new Date().toISOString();
  const note = {
    id: crypto.randomUUID(),
    userId: req.userId,
    title: title.trim(),
    content: content || "",
    isPremium: !!isPremium,
    createdAt: now,
    updatedAt: now,
  };
  notes.push(note);
  saveNotes(notes);
  res.status(201).json({ note });
});

router.put("/:id", requireAuth, (req, res) => {
  const notes = getNotes();
  const idx = notes.findIndex((n) => n.id === req.params.id && n.userId === req.userId);
  if (idx === -1) return res.status(404).json({ error: "Note not found." });

  const { title, content, isPremium } = req.body || {};
  notes[idx] = {
    ...notes[idx],
    title: title !== undefined ? title : notes[idx].title,
    content: content !== undefined ? content : notes[idx].content,
    isPremium: isPremium !== undefined ? !!isPremium : notes[idx].isPremium,
    updatedAt: new Date().toISOString(),
  };
  saveNotes(notes);
  res.json({ note: notes[idx] });
});

router.delete("/:id", requireAuth, (req, res) => {
  const notes = getNotes();
  const remaining = notes.filter((n) => !(n.id === req.params.id && n.userId === req.userId));
  if (remaining.length === notes.length) {
    return res.status(404).json({ error: "Note not found." });
  }
  saveNotes(remaining);
  res.status(204).end();
});

module.exports = router;
