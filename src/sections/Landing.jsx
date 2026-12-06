import { HashLink } from "react-router-hash-link";

const Landing = () => (
  <section
    className="hero section manga-cover"
    id="landing"
    aria-labelledby="hero-title"
  >
    <div className="manga-page">
      <article className="manga-panel manga-panel--title">
        <div className="manga-panel-copy">
          <p className="manga-panel-label">
            The Book Thieves <span>·</span> MEC, Kochi
          </p>
          <h1 id="hero-title">
            <span>The Book</span>
            <span>Thieves</span>
          </h1>
          <p className="manga-panel-caption">
            A literary community for curious minds, bold voices and book lovers.
          </p>
        </div>
        <svg
          className="manga-open-book"
          viewBox="0 0 260 180"
          fill="none"
          aria-hidden="true"
        >
          <path d="M24 40c34-8 70 1 106 23v89c-35-22-72-30-106-22V40Z" />
          <path d="M236 40c-34-8-70 1-106 23v89c35-22 72-30 106-22V40Z" />
          <path d="M36 55c29-5 57 2 82 17m-82-2c29-5 57 2 82 17m-82-2c29-5 57 2 82 17m106-47c-29-5-57 2-82 17m82-2c-29-5-57 2-82 17m82-2c-29-5-57 2-82 17" />
          <path d="m128 64-10-28 12-18 12 18-10 28m-4-46v15m-12 3h24" />
          <path d="M18 152c37-11 76-4 112 18 36-22 75-29 112-18" />
        </svg>
        <span className="manga-panel-index">01</span>
      </article>

      <figure className="manga-panel manga-panel--reading">
        <img
          src="/assets/child-sitting-on-books.png"
          alt="An illustrated child perched on a stack of books"
        />
        <figcaption>Every story opens a door.</figcaption>
      </figure>

      <article className="manga-panel manga-panel--tagline">
        <span className="manga-narration">For those who turn the page</span>
        <p>
          For flippers,
          <br />
          scribblers
          <br />
          and speakers.
        </p>
        <span className="manga-panel-spark" aria-hidden="true">
          ✳
        </span>
      </article>

      <article className="manga-panel manga-panel--community">
        <span className="manga-narration">
          A place to read, write and speak
        </span>
        <p>
          Curious minds.
          <br />
          Bold voices.
          <br />
          Book lovers.
        </p>
        <span className="manga-community-rule" aria-hidden="true" />
      </article>

      <div className="manga-panel manga-panel--join">
        <span className="manga-speech" aria-hidden="true">
          Your story
          <br />
          starts here.
        </span>
        <HashLink
          className="outline-cta"
          to="/#about"
          aria-label="Explore The Book Thieves"
        >
          Enter the story <span aria-hidden="true">↓</span>
        </HashLink>
        <a
          className="manga-join-link"
          href="https://discord.gg/eQ7GcZcPw5"
          target="_blank"
          rel="noreferrer"
        >
          Join the community <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
    <div className="hero-page-transition" aria-hidden="true" />
  </section>
);

export default Landing;
