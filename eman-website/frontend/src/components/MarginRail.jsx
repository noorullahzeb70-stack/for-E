export default function MarginRail({ note = "keep going" }) {
  return (
    <aside className="margin-rail">
      <span className="rail-eyebrow">EMAN · FIELD NOTES</span>
      <span className="margin-note">{note}</span>
    </aside>
  );
}
