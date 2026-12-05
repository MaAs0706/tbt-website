import About from "../sections/About";
import Events from "../sections/Events";
import Footer from "../sections/Footer";
import Landing from "../sections/Landing";
import SpeakersForum from "../sections/SpeakersForum";
import Team from "../sections/Team";
import WritersForum from "../sections/WritersForum";
import ReadersForum from "../sections/ReadersForum";
import { HashLink } from "react-router-hash-link";
import "../styles/redesign.css";
import "../styles/chapter-one.css";

const Home = () => (
  <main className="home-redesign">
    <Landing />
    <About />
    <div className="forum-chapter-heading">
      <p className="chapter-kicker">Chapter 02 <span>·</span> Our Forums</p>
      <h2>Many ways to find<br /><em>your voice.</em></h2>
    </div>
    <ReadersForum />
    <SpeakersForum />
    <WritersForum />
    <section className="library-chapter" id="library">
      <div className="chapter-inner">
        <p className="chapter-kicker">Chapter 03 <span>·</span> The Thieves’ Library</p>
        <h2>A little corner<br /><em>for the love of books.</em></h2>
        <p className="chapter-copy">Step inside The Thieves’ Library and explore the literary side of our community.</p>
        <a className="outline-cta" href="https://the-thieves-library.netlify.app" target="_blank" rel="noreferrer">Visit the Library <span aria-hidden="true">↗</span></a>
      </div>
      <img src="/assets/child-sitting-on-books.png" alt="Illustration of a reader sitting among books" />
    </section>
    <Events />
    <Team />
    <section className="join-chapter" id="join">
      <p className="chapter-kicker">The next page is yours</p>
      <h2>Come find your<br /><em>people.</em></h2>
      <p>For flippers, scribblers and speakers.</p>
      <a className="outline-cta" href="https://discord.gg/eQ7GcZcPw5" target="_blank" rel="noreferrer">Join The Book Thieves <span aria-hidden="true">→</span></a>
      <HashLink className="back-to-top" to="/#landing">Back to the beginning ↑</HashLink>
    </section>
    <Footer />
  </main>
);

export default Home;
