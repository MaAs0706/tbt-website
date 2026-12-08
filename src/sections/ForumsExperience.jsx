import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import useMediaQuery from "../hooks/useMediaQuery";

const rooms = [
  {
    id: "readersForum",
    index: "01",
    name: "The Readers’ Forum",
    room: "The Reading Room",
    image: "/assets/child-sitting-on-books.png",
    imageAlt: "An illustrated reader perched on a stack of books",
    copy: "The reader’s forum is a place where we celebrate the art of reading, be it books, essays, catalogues, or posters. In this Booked Corner, meet other readers and let your wings of imagination fly.",
    ornament: "reading",
  },
  {
    id: "speakersForum",
    index: "02",
    name: "The Speakers’ Forum",
    room: "The Grand Hall",
    image: null,
    imageAlt: "Architectural arches around a raised debating hall",
    copy: "The speaker’s forum is where you can take a mic and step forward. From heated debates to poetry slams, you can work on your speaking skills while having fun at it. In this Round Table, polish and nourish the orator inside you.",
    ornament: "hall",
  },
  {
    id: "writersForum",
    index: "03",
    name: "The Writers’ Forum",
    room: "The Writer’s Study",
    image: "/assets/child-reading-sheets.png",
    imageAlt: "A child reading beneath a blanket by the light of a book lamp",
    copy: "The writer’s forum is a platform to develop writing skills in diverse fields and to share works with a bunch of like-minded people. This Scribble Room is a place to showcase the power of your pen.",
    ornament: "study",
  },
];

function HallLines() {
  return (
    <svg
      className="forum-hall-lines"
      viewBox="0 0 520 620"
      fill="none"
      aria-hidden="true"
    >
      <path d="M28 604V170c0-78 99-142 232-142s232 64 232 142v434M78 604V207c0-63 77-115 182-115s182 52 182 115v397M28 202h464M78 236h364M28 492h464M78 458h364" />
      <path d="M130 604V230m54 374V214m152 390V214m54 390V230M100 492V236m320 256V236" />
      <path d="M0 604h520M205 604v-68c0-30 25-55 55-55s55 25 55 55v68" />
    </svg>
  );
}

export default function ForumsExperience() {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const isMobile = useMediaQuery("(max-width: 900px)");
  const [active, setActive] = useState(0);
  const room = rooms[active];
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    const next = value < 0.34 ? 0 : value < 0.68 ? 1 : 2;
    setActive((current) => (current === next ? current : next));
  });

  const jumpToRoom = (index) => {
    const top = sectionRef.current
      ? sectionRef.current.getBoundingClientRect().top + window.scrollY
      : 0;
    const sectionHeight =
      sectionRef.current?.offsetHeight ?? 4 * window.innerHeight;
    const viewportHeight = window.visualViewport?.height ?? window.innerHeight;
    const scrollableDistance = Math.max(0, sectionHeight - viewportHeight);
    const roomOffset = ((index + 0.5) / rooms.length) * scrollableDistance;
    window.scrollTo({
      top: top + roomOffset,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      className="forum-experience"
      id="forums"
      ref={sectionRef}
      aria-labelledby="forum-chapter-title"
    >
      <div className={`forum-stage forum-stage--${room.ornament}`}>
        <AnimatePresence initial={false}>
          <motion.div
            key={room.id}
            className="forum-active-backdrop"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.42, ease: "easeOut" }}
            style={{
              backgroundImage: room.image ? `url("${room.image}")` : undefined,
            }}
            role="img"
            aria-label={room.imageAlt}
          />
        </AnimatePresence>
        {room.ornament === "hall" && (
          <>
            <HallLines />
            <img
              className="forum-microphone"
              src="/assets/microphone-svgrepo-com%201.png"
              alt=""
              aria-hidden="true"
            />
          </>
        )}
        {room.ornament === "study" && (
          <img
            className="forum-writing-pen"
            src="/assets/pen-svgrepo-com%201.png"
            alt=""
            aria-hidden="true"
          />
        )}
        <div className="forum-stage-shade" aria-hidden="true" />

        <div className="forum-stage-heading">
          <p className="chapter-kicker">
            Chapter 02 <span>·</span> Our Forums
          </p>
          <h2 id="forum-chapter-title">
            Many ways to find
            <br />
            <em>your voice.</em>
          </h2>
          <div
            className="forum-room-tabs"
            role="group"
            aria-label="Choose a forum room"
          >
            {rooms.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={active === index ? "is-active" : ""}
                aria-current={active === index ? "step" : undefined}
                onClick={() => jumpToRoom(index)}
              >
                <span>{item.index}</span>
                {item.room}
              </button>
            ))}
          </div>
        </div>

        <article
          className="forum-stage-content"
          aria-live="polite"
          aria-atomic="true"
        >
          <p className="forum-scene-kicker">
            Room {room.index} <span>·</span> {room.room}
          </p>
          <h3>{room.name}</h3>
          <p>{room.copy}</p>
          <span className="forum-scene-note">A TBT forum</span>
        </article>
        <button
          className="forum-scene-skip"
          type="button"
          onClick={() => jumpToRoom((active + 1) % rooms.length)}
          aria-label={`Continue to ${rooms[(active + 1) % rooms.length].name}`}
        >
          Enter the next room <span aria-hidden="true">↓</span>
        </button>
      </div>

      <div className="forum-scroll-steps">
        <header className="forum-mobile-heading">
          <p className="chapter-kicker">
            Chapter 02 <span>·</span> Our Forums
          </p>
          <h2>
            Many ways to <em>find your voice.</em>
          </h2>
        </header>
        {rooms.map((item) => (
          <article
            className={`forum-scroll-step forum-mobile-room forum-mobile-room--${item.ornament}`}
            key={item.id}
            id={item.id}
            aria-hidden={!isMobile}
          >
            <div
              className="forum-mobile-image"
              style={{
                backgroundImage: item.image
                  ? `url("${item.image}")`
                  : undefined,
              }}
              role="img"
              aria-label={item.imageAlt}
            >
              {item.ornament === "hall" && (
                <>
                  <HallLines />
                  <img
                    className="forum-microphone"
                    src="/assets/microphone-svgrepo-com%201.png"
                    alt=""
                    aria-hidden="true"
                  />
                </>
              )}
              {item.ornament === "study" && (
                <img
                  className="forum-writing-pen"
                  src="/assets/pen-svgrepo-com%201.png"
                  alt=""
                  aria-hidden="true"
                />
              )}
            </div>
            <p className="forum-scene-kicker">
              Room {item.index} <span>·</span> {item.room}
            </p>
            <h3>{item.name}</h3>
            <p>{item.copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
