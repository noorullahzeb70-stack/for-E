export default function NoteCard({ note, onDelete, onOpen }) {
  return (
    <div className={`note-card ${note.locked ? "locked-note" : ""}`}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <h3>{note.title}</h3>
        {note.isPremium && <span className="premium-badge">Premium</span>}
      </div>
      <p>{note.locked ? "Locked — upgrade to read this note." : note.content || "No content yet."}</p>
      <div className="note-meta">
        <span>{new Date(note.updatedAt).toLocaleDateString()}</span>
        <div style={{ display: "flex", gap: 10 }}>
          {!note.locked && (
            <button className="btn btn-ghost" style={{ padding: "4px 10px" }} onClick={() => onOpen(note)}>
              Edit
            </button>
          )}
          <button className="btn btn-ghost" style={{ padding: "4px 10px" }} onClick={() => onDelete(note)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
