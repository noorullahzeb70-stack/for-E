import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="hero">
      <span className="eyebrow">Eman's personal learning space</span>
      <h1>A quiet corner of the internet for figuring things out.</h1>
      <span className="annotation-arrow">— start wherever feels right today</span>
      <p className="lede mt-24">
        Education, technology, and a guide that thinks alongside you. Everything you're working
        through — study material, side projects, half-finished ideas — has a home here.
      </p>

      <div className="pillars">
        <Link to="/education" className="pillar-card">
          <span className="pillar-index">01 · Education</span>
          <h3>Education</h3>
          <p className="muted">Structured study material and resources for your degree work.</p>
        </Link>
        <Link to="/e-tech" className="pillar-card">
          <span className="pillar-index">02 · E-Tech</span>
          <h3>E-Tech</h3>
          <p className="muted">Technology concepts, tools, and projects worth exploring.</p>
        </Link>
        <Link to="/eman-ai" className="pillar-card">
          <span className="pillar-index">03 · Eman AI</span>
          <h3>Eman AI</h3>
          <p className="muted">A guide in the margins — ask it anything you're stuck on.</p>
        </Link>
      </div>
    </div>
  );
}
