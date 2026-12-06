import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import teamMembers from "./teamMembers2023.json";

export default function Team() {
  const people = teamMembers.map((person) => ({
    ...person,
    name: person.name.trim(),
    designation: person.designation.trim(),
  }));
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const person = people[activeIndex];

  return (
    <section
      className="team-portrait-chapter"
      id="team"
      aria-labelledby="team-title"
    >
      <div className="team-chapter-inner">
        <header className="team-intro">
          <p className="chapter-kicker">
            Chapter 05 <span>·</span> The People Behind It
          </p>
          <h2 id="team-title">
            The people who
            <br />
            <em>make the pages.</em>
          </h2>
          <p>Meet the team behind The Book Thieves.</p>
        </header>

        <div className="team-feature" aria-live="polite">
          <motion.figure
            className="team-feature-portrait"
            key={person.image}
            initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.32 }}
          >
            <img
              src={`/teamMembers23Images/${person.image}`}
              alt={person.name}
            />
            <figcaption>
              {String(activeIndex + 1).padStart(2, "0")} <span>·</span> The Book
              Thieves
            </figcaption>
          </motion.figure>
          <div className="team-feature-copy">
            <p className="team-feature-label">{person.designation}</p>
            <h3>{person.name}</h3>
            <span className="team-feature-rule" aria-hidden="true" />
          </div>
        </div>

        <nav className="team-index" aria-label="Choose a team member">
          {people.map((member, index) => (
            <button
              type="button"
              key={`${member.name}-${member.designation}`}
              className={index === activeIndex ? "is-active" : ""}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => setActiveIndex(index)}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>{member.name}</span>
              <small>{member.designation}</small>
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
