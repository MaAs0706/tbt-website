import { useEffect, useState } from "react";

const chapters = [
  { id: "landing", label: "The Cover" },
  { id: "about", label: "Our Story" },
  { id: "forums", label: "The Forums" },
  { id: "library", label: "The Library" },
  { id: "events", label: "The Journal" },
  { id: "team", label: "The People" },
  { id: "join", label: "Join the Story" },
];

export default function ChapterGuide() {
  const [active, setActive] = useState("landing");

  useEffect(() => {
    const elements = chapters
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);
    if (!elements.length || !("IntersectionObserver" in window))
      return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-43% 0px -43% 0px", threshold: [0, 0.15, 0.35, 0.6] }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="chapter-guide" aria-label="Page chapters">
      <span className="chapter-guide-current" aria-live="polite">
        {chapters.find((chapter) => chapter.id === active)?.label}
      </span>
      <div className="chapter-guide-links">
        {chapters.map((chapter, index) => (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            className={chapter.id === active ? "is-active" : ""}
            aria-label={`Chapter ${index + 1}: ${chapter.label}`}
            aria-current={chapter.id === active ? "location" : undefined}
          >
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <i aria-hidden="true" />
            <b>{chapter.label}</b>
          </a>
        ))}
      </div>
    </nav>
  );
}
