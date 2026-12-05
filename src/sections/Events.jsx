import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import events from "../eventsData.json";

export default function Events() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const activeEvent = events[activeIndex];
  const previousIndex = (activeIndex - 1 + events.length) % events.length;
  const nextIndex = (activeIndex + 1) % events.length;

  const chooseEvent = (index) =>
    setActiveIndex((index + events.length) % events.length);

  return (
    <section
      className="journal-archive"
      id="events"
      aria-labelledby="journal-title"
    >
      <div className="journal-inner">
        <header className="journal-header">
          <p className="chapter-kicker">
            Chapter 04 <span>·</span> The TBT Journal
          </p>
          <h2 id="journal-title">
            Moments worth
            <br />
            <em>keeping.</em>
          </h2>
          <p>Notes from the initiatives and gatherings in our archive.</p>
        </header>

        <div className="journal-spread" aria-live="polite">
          <div className="journal-image-stack">
            <img
              className="journal-image-back journal-image-back--one"
              src={`/eventImages/${events[previousIndex].imagePath}`}
              alt=""
              aria-hidden="true"
            />
            <img
              className="journal-image-back journal-image-back--two"
              src={`/eventImages/${events[nextIndex].imagePath}`}
              alt=""
              aria-hidden="true"
            />
            <motion.figure
              className="journal-image-front"
              key={activeEvent.title}
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 18,
                rotate: reduceMotion ? 0 : -1.2,
              }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.38,
                ease: "easeOut",
              }}
            >
              <img
                src={`/eventImages/${activeEvent.imagePath}`}
                alt={`TBT initiative: ${activeEvent.title}`}
              />
              <figcaption>From the TBT archive</figcaption>
            </motion.figure>
          </div>

          <article className="journal-entry">
            <p className="journal-entry-number">
              Archive entry {String(activeIndex + 1).padStart(2, "0")}{" "}
              <span>/ {String(events.length).padStart(2, "0")}</span>
            </p>
            <h3>{activeEvent.title}</h3>
            <p className="journal-description">{activeEvent.description}</p>
            <ul className="journal-tags" aria-label="Topics">
              {activeEvent.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
            <a
              className="journal-link"
              href={activeEvent.url}
              target="_blank"
              rel="noreferrer"
            >
              Explore this story <span aria-hidden="true">↗</span>
            </a>
            <div className="journal-controls" aria-label="Browse initiatives">
              <button
                type="button"
                onClick={() => chooseEvent(previousIndex)}
                aria-label="Previous initiative"
              >
                ←
              </button>
              <span>
                {String(activeIndex + 1).padStart(2, "0")} <i />{" "}
                {String(events.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={() => chooseEvent(nextIndex)}
                aria-label="Next initiative"
              >
                →
              </button>
            </div>
          </article>
        </div>

        <nav className="journal-index" aria-label="Choose an initiative">
          {events.map((event, index) => (
            <button
              key={event.title}
              type="button"
              className={activeIndex === index ? "is-active" : ""}
              aria-current={activeIndex === index ? "true" : undefined}
              onClick={() => chooseEvent(index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {event.title}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
