import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { api } from "../api";
import NoteCard from "../components/NoteCard.jsx";
import UpgradeModal from "../components/UpgradeModal.jsx";

const EMPTY_DRAFT = { id: null, title: "", content: "", isPremium: false };

export default function Notes() {
  const { token, user } = useAuth();
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState(null);
  const [showUpgrade, setShowUpgrade] = useState(false);
  const [loading, setLoading] = useState(true);

  async function load(searchTerm = search) {
    setLoading(true);
    try {
      const { notes } = await api.listNotes(token, searchTerm);
      setNotes(notes);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleSearchSubmit(e) {
    e.preventDefault();
    load(search);
  }

  async function saveDraft(e) {
    e.preventDefault();
    if (draft.isPremium && !user.isPremium) {
      // Still let her create it — locking only affects reading it back.
    }
    if (draft.id) {
      await api.updateNote(token, draft.id, draft);
    } else {
      await api.createNote(token, draft);
    }
    setDraft(null);
    load();
  }

  async function handleDelete(note) {
    if (!confirm(`Delete "${note.title}"?`)) return;
    await api.deleteNote(token, note.id);
    load();
  }

  return (
    <div className="container">
      <span className="eyebrow">Personal login</span>
      <h1>My Notes</h1>
      <p className="lede">Save, search, and revisit what you're working through.</p>

      <div className="notes-toolbar mt-40">
        <form onSubmit={handleSearchSubmit} style={{ display: "flex", gap: 10 }}>
          <input
            placeholder="Search your notes…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="btn btn-ghost" type="submit">Search</button>
        </form>
        <div style={{ display: "flex", gap: 10 }}>
          {!user?.isPremium && (
            <button className="btn btn-brass" onClick={() => setShowUpgrade(true)}>
              Unlock premium notes
            </button>
          )}
          <button className="btn btn-primary" onClick={() => setDraft(EMPTY_DRAFT)}>+ New note</button>
        </div>
      </div>

      {loading ? (
        <p className="muted">Loading notes…</p>
      ) : notes.length === 0 ? (
        <p className="muted">No notes yet — start your first one.</p>
      ) : (
        <div className="notes-grid">
          {notes.map((n) => (
            <NoteCard
              key={n.id}
              note={n}
              onDelete={handleDelete}
              onOpen={(n) => setDraft({ id: n.id, title: n.title, content: n.content, isPremium: n.isPremium })}
            />
          ))}
        </div>
      )}

      {draft && (
        <div className="modal-backdrop" onClick={() => setDraft(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{draft.id ? "Edit note" : "New note"}</h2>
            <form className="form mt-24" onSubmit={saveDraft}>
              <div className="field">
                <label>Title</label>
                <input
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  required
                  autoFocus
                />
              </div>
              <div className="field">
                <label>Content</label>
                <textarea
                  rows={6}
                  value={draft.content}
                  onChange={(e) => setDraft({ ...draft, content: e.target.value })}
                />
              </div>
              <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: "0.9rem" }}>
                <input
                  type="checkbox"
                  checked={draft.isPremium}
                  onChange={(e) => setDraft({ ...draft, isPremium: e.target.checked })}
                />
                Mark as premium note
              </label>
              <div style={{ display: "flex", gap: 10 }}>
                <button className="btn btn-primary" type="submit">Save</button>
                <button className="btn btn-ghost" type="button" onClick={() => setDraft(null)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {showUpgrade && <UpgradeModal onClose={() => setShowUpgrade(false)} />}
    </div>
  );
}
