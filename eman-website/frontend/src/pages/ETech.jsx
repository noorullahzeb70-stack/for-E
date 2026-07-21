export default function ETech() {
  const topics = [
    { title: "Foundations", body: "Core computing and technology concepts worth knowing well." },
    { title: "Hands-on projects", body: "Small builds that turn theory into something real." },
    { title: "Staying current", body: "A running list of tools and ideas worth a closer look." },
  ];

  return (
    <div className="container">
      <span className="eyebrow">Pillar 02</span>
      <h1>E-Tech</h1>
      <p className="lede">Technology, explained in a way that's meant to be used, not just read.</p>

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
