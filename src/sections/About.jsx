import { useRef } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

const About = () => {
  const sectionRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "start 35%"],
  });
  const revealY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [18, 0]);
  const revealOpacity = useTransform(scrollYProgress, [0, 1], [0.5, 1]);

  return (
    <section className="section about-chapter" id="about" ref={sectionRef} aria-labelledby="about-title">
      <div className="about-page-edge" aria-hidden="true" />
      <div className="about-chapter-content">
        <header className="about-chapter-header">
          <p className="about-chapter-kicker"><span>01</span> A note on who we are</p>
          <span className="about-edition">The Book Thieves · MEC, Kochi</span>
        </header>

        <motion.div className="about-editorial-layout" style={{ y: revealY, opacity: revealOpacity }}>
          <div className="about-story">
            <p className="about-overline">A place for curious minds</p>
            <h2 id="about-title">A community<br /><em>built around stories.</em></h2>
            <p className="about-body">
              Founded and run by passionate MECians, The Book Thieves is the
              literary club of Model Engineering College. It is a place for
              people to let their creativity run wild and express their thoughts
              and ideas freely. It is a haven for all those who love books,
              reading, and literature.
            </p>
          </div>

          <aside className="about-vision-excerpt" aria-labelledby="vision-excerpt-title">
            <p className="about-overline">The thought at our heart</p>
            <h3 id="vision-excerpt-title">Our Vision</h3>
            <p>
              Our vision is to foster a lifelong appreciation of books and
              reading. We wish to develop a reading community with people of
              varying interests and unique thoughts.
            </p>
            <Link to="/vision">Read our vision <span aria-hidden="true">→</span></Link>
          </aside>

          <svg className="about-botanical" viewBox="0 0 240 330" fill="none" aria-hidden="true">
            <path d="M33 306C94 253 99 190 133 131c21-36 43-64 70-101" />
            <path d="M69 266c-30-3-44-20-46-44 24 1 42 13 46 44Zm20-41c-1-29 12-47 35-56 4 25-7 45-35 56Zm10-47c-27-11-36-30-30-54 23 8 36 25 30 54Zm24-45c1-27 16-43 39-49 1 24-12 41-39 49Zm25-43c-21-15-25-34-14-55 20 12 28 31 14 55Zm20-35c7-25 25-36 47-36-5 23-21 37-47 36Z" />
            <path d="M56 283c-4-23-18-36-40-39m76-47c7-20 21-30 42-33m-52-23c-18-14-23-31-17-51m69-4c6-20 21-30 40-33m-24-22c-12-17-12-34-2-51" />
          </svg>
        </motion.div>

        <footer className="about-chapter-footer">
          <span>For flippers, scribblers and speakers</span>
          <span>Turn the page <i aria-hidden="true">↓</i></span>
        </footer>
      </div>
    </section>
  );
};

export default About;
