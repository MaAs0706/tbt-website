import About from "../sections/About";
import Events from "../sections/Events";
import Footer from "../sections/Footer";
import Landing from "../sections/Landing";
import Team from "../sections/Team";
import ForumsExperience from "../sections/ForumsExperience";
import LibraryArchive from "../sections/LibraryArchive";
import ChapterGuide from "../components/ChapterGuide";
import "../styles/redesign.css";
import "../styles/chapter-one.css";
import "../styles/experience.css";

const Home = () => (
  <main className="home-redesign">
    <Landing />
    <About />
    <ForumsExperience />
    <LibraryArchive />
    <Events />
    <Team />
    <section className="join-chapter closing-chapter" id="join">
      <p className="chapter-kicker">The next page is yours</p>
      <h2>
        Become Part
        <br />
        <em>of the Story.</em>
      </h2>
      <p>For flippers, scribblers and speakers.</p>
      <a
        className="outline-cta"
        href="https://discord.gg/eQ7GcZcPw5"
        target="_blank"
        rel="noreferrer"
      >
        Join The Book Thieves <span aria-hidden="true">→</span>
      </a>
      <a className="back-to-top" href="#landing">
        Back to the beginning ↑
      </a>
    </section>
    <Footer />
    <ChapterGuide />
  </main>
);

export default Home;
