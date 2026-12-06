import { useState } from "react";

const decorativeVolumes = [
  { width: 38, height: 176, shade: "moss", title: "Moonlit Tales" },
  { width: 54, height: 205, shade: "umber", title: "The Wildwood" },
  { width: 42, height: 188, shade: "pine", title: "Ink & Ember" },
  { width: 64, height: 220, shade: "clay", title: "Secret Garden" },
  { width: 35, height: 164, shade: "olive", title: "Lost Letters" },
  { width: 52, height: 196, shade: "ink", title: "Quiet Atlas" },
  { width: 44, height: 182, shade: "umber", title: "The Last Page" },
];

export default function LibraryArchive() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      className="library-archive"
      id="library"
      aria-labelledby="library-title"
    >
      <header className="archive-heading">
        <p className="chapter-kicker">
          Chapter 03 <span>·</span> The Thieves’ Library
        </p>
        <h2 id="library-title">
          A little corner
          <br />
          <em>for the love of books.</em>
        </h2>
        <p className="archive-intro">
          Step inside The Thieves’ Library and explore the literary side of our
          community.
        </p>
      </header>

      <div className="archive-room" aria-label="An illustrated bookshelf">
        <div className="archive-window-glow" aria-hidden="true" />
        <div className="archive-shelf-top" aria-hidden="true" />
        <div className="archive-shelf-books">
          {decorativeVolumes.slice(0, 4).map((volume, index) => (
            <span
              className={`archive-volume archive-volume--${volume.shade}`}
              key={`${volume.shade}-${index}`}
              style={{
                "--volume-width": `${volume.width}px`,
                "--volume-height": `${volume.height}px`,
              }}
            >
              <span className="archive-spine-title">{volume.title}</span>
            </span>
          ))}
          <button
            className={`archive-featured-volume${isOpen ? " is-open" : ""}`}
            type="button"
            aria-pressed={isOpen}
            aria-label="Reveal information about The Thieves’ Library"
            onClick={() => setIsOpen((open) => !open)}
          >
            <span className="archive-volume-title">The Thieves’ Library</span>
            <span className="archive-volume-mark" aria-hidden="true">
              B
            </span>
          </button>
          {decorativeVolumes.slice(4).map((volume, index) => (
            <span
              className={`archive-volume archive-volume--${volume.shade}`}
              key={`${volume.shade}-${index}`}
              style={{
                "--volume-width": `${volume.width}px`,
                "--volume-height": `${volume.height}px`,
              }}
            >
              <span className="archive-spine-title">{volume.title}</span>
            </span>
          ))}
        </div>
        <div className="archive-shelf-bottom" aria-hidden="true" />
        <p className="archive-hint">
          Browse the shelf, then select the marked volume to open the archive
        </p>
      </div>

      <aside
        className={`archive-reveal${isOpen ? " is-open" : ""}`}
        aria-live="polite"
        aria-hidden={!isOpen}
      >
        <div>
          <p className="archive-reveal-label">The collection</p>
          <h3>The Thieves’ Library</h3>
          <p>
            Step inside the online library and explore the literary side of our
            community.
          </p>
        </div>
        <a
          href="https://the-thieves-library.netlify.app"
          target="_blank"
          rel="noreferrer"
          tabIndex={isOpen ? 0 : -1}
        >
          Visit the Library <span aria-hidden="true">↗</span>
        </a>
      </aside>
    </section>
  );
}
