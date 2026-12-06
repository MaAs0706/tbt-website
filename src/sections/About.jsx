import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

const About = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="section about-chapter manga-about"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="about-comic-page">
        <header className="about-page-heading">
          <p className="about-page-kicker">
            The story continues <span>·</span> Page 02
          </p>
          <h2 id="about-title">
            A community <em>built around stories.</em>
          </h2>
        </header>

        <motion.div
          className="about-manga-grid"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.16 }}
          transition={{ duration: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
        >
          <figure className="about-panel about-panel--scene">
            <img
              src="/assets/library-hero.png"
              alt="A reading table with open books, flowers and a quiet library"
            />
            <figcaption>Stories make room for every voice.</figcaption>
            <span className="about-panel-screentone" aria-hidden="true" />
          </figure>

          <article className="about-panel about-panel--identity">
            <span className="about-narration">Who we are</span>
            <p>
              Founded and run by passionate MECians, The Book Thieves is the
              literary club of Model Engineering College.
            </p>
            <p>
              It is a place for people to let their creativity run wild and
              express their thoughts and ideas freely.
            </p>
          </article>

          <article className="about-panel about-panel--vision">
            <span className="about-narration">What we believe</span>
            <h3>Our Vision</h3>
            <p>
              Our vision is to foster a lifelong appreciation of books and
              reading. We wish to develop a reading community with people of
              varying interests and unique thoughts.
            </p>
          </article>

          <aside className="about-panel about-panel--page-turn">
            <span className="about-speech" aria-hidden="true">
              There is room
              <br />
              for your story.
            </span>
            <p>
              It is a haven for all those who love books, reading and
              literature.
            </p>
            <Link to="/vision" className="about-vision-link">
              Read our vision <span aria-hidden="true">→</span>
            </Link>
            <span className="about-page-number">02</span>
          </aside>
        </motion.div>

        <footer className="about-page-footer">
          <span>
            THE BOOK THIEVES <i>·</i> MEC, KOCHI
          </span>
          <span>
            Turn the page <b aria-hidden="true">↓</b>
          </span>
        </footer>
      </div>
    </section>
  );
};

export default About;
