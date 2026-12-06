import { useState } from "react";
import { HashLink } from "react-router-hash-link";
import { Link } from "react-router-dom";
import "../styles/navbar.css";

const discordUrl = "https://discord.gg/eQ7GcZcPw5";

export default function Navbar({ sidebarActive, setSidebarActive }) {
  const [aboutOpen, setAboutOpen] = useState(false);
  const closeMenu = () => setSidebarActive(false);

  return (
    <header className="site-header">
      <Link
        className="brand"
        to="/"
        aria-label="The Book Thieves home"
        onClick={closeMenu}
      >
        <img
          src="/assets/OFFICIAL_LOGO1%201%20(1).png"
          alt="The Book Thieves"
        />
      </Link>
      <button
        className="menu-toggle"
        type="button"
        aria-label={sidebarActive ? "Close navigation" : "Open navigation"}
        aria-expanded={sidebarActive}
        onClick={() => setSidebarActive((active) => !active)}
      >
        <span />
        <span />
      </button>
      <nav
        className={`primary-nav${sidebarActive ? " is-open" : ""}`}
        aria-label="Main navigation"
      >
        <HashLink className="nav-link" to="/#landing" onClick={closeMenu}>
          Home
        </HashLink>
        <div className="nav-about">
          <button
            className="nav-link nav-about-toggle"
            type="button"
            aria-expanded={aboutOpen}
            onClick={() => setAboutOpen((open) => !open)}
          >
            About <span aria-hidden="true">⌄</span>
          </button>
          <div className={`nav-dropdown${aboutOpen ? " is-open" : ""}`}>
            <HashLink to="/#about" onClick={closeMenu}>
              Our beginning
            </HashLink>
            <Link to="/vision" onClick={closeMenu}>
              Vision
            </Link>
          </div>
        </div>
        <Link className="nav-link" to="/vision" onClick={closeMenu}>
          Vision
        </Link>
        <a
          className="nav-link"
          href="https://the-thieves-library.netlify.app"
          target="_blank"
          rel="noreferrer"
          onClick={closeMenu}
        >
          The Thieves’ Library
        </a>
        <HashLink className="nav-link" to="/#writersForum" onClick={closeMenu}>
          The Writer’s Forum
        </HashLink>
        <HashLink className="nav-link" to="/#readersForum" onClick={closeMenu}>
          The Reader’s Forum
        </HashLink>
        <HashLink className="nav-link" to="/#speakersForum" onClick={closeMenu}>
          The Speaker’s Forum
        </HashLink>
        <HashLink className="nav-link" to="/#events" onClick={closeMenu}>
          Major Initiatives
        </HashLink>
        <HashLink className="nav-link" to="/#team" onClick={closeMenu}>
          Core Team
        </HashLink>
        <a
          className="nav-join"
          href={discordUrl}
          target="_blank"
          rel="noreferrer"
          onClick={closeMenu}
        >
          Join Us <span aria-hidden="true">→</span>
        </a>
      </nav>
    </header>
  );
}
