import About from "../sections/About";
import Events from "../sections/Events";
import Footer from "../sections/Footer";
import Landing from "../sections/Landing";
import Team from "../sections/Team";
import ForumsExperience from "../sections/ForumsExperience";
import LibraryArchive from "../sections/LibraryArchive";
import ChapterGuide from "../components/ChapterGuide";
import ChapterTransition from "../components/ChapterTransition";
import "../styles/redesign.css";
import "../styles/chapter-one.css";
import "../styles/experience.css";
import "../styles/manga-cover.css";
import "../styles/manga-rest.css";
import "../styles/manga-forums.css";
import "../styles/color-edition.css";

const Home = () => (
  <main className="home-redesign">
    <Landing />
    <About />
    <ChapterTransition from="paper" to="green" />
    <ForumsExperience />
    <ChapterTransition from="forest" to="forest" />
    <LibraryArchive />
    <ChapterTransition from="forest" to="paper" />
    <Events />
    <ChapterTransition from="paper" to="forest" />
    <Team />
    <ChapterTransition from="forest" to="night" />
    <section className="join-chapter closing-chapter" id="join">
      <div className="closing-comic-panel">
        <p className="chapter-kicker">
          Final chapter <span>·</span> Your turn
        </p>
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
      </div>
    </section>
    <ChapterTransition from="night" to="night" />
    <Footer />
    <ChapterGuide />
  </main>
);

export default Home;
