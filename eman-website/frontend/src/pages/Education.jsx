export default function Education() {
  const topics = [
    { title: "Study planning", body: "Break coursework into weekly targets you can actually keep." },
    { title: "Reading & research", body: "Methods for getting through dense academic material faster." },
    { title: "Exam prep", body: "Active recall and spaced repetition, applied to your subjects." },
  ];

  return (
    <div className="container">
      <span className="eyebrow">Pillar 01</span>
      <h1>Education</h1>
      <p className="lede">A place to organize how you study, not just what you study.</p>

      <div className="grid-3 mt-40">
        {topics.map((t) => (
          <div className="card" key={t.title}>
            <h3>{t.title}</h3>
            <p className="muted">{t.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
