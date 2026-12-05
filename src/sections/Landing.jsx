import { HashLink } from "react-router-hash-link";

const Landing = () => (
  <section className="hero section" id="landing" aria-labelledby="hero-title">
    <div className="hero-copy">
      <div className="eyebrow"><span>Welcome to</span><i /></div>
      <h1 id="hero-title">The Book Thieves</h1>
      <p className="hero-tagline">For flippers, scribblers and speakers.</p>
      <p className="hero-description">A literary community for curious minds,<br className="desktop-break" /> bold voices and book lovers.</p>
      <a className="outline-cta" href="https://discord.gg/eQ7GcZcPw5" target="_blank" rel="noreferrer">Join Us <span aria-hidden="true">→</span></a>
    </div>
    <div className="hero-page-transition" aria-hidden="true" />
    <HashLink className="scroll-cue" to="/#about" aria-label="Scroll to the beginning">
      <span className="scroll-cue-icon" aria-hidden="true">↓</span>
      <span>Scroll down</span>
    </HashLink>
  </section>
);

export default Landing;
