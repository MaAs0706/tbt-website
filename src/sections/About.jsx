import "../styles/about.css"; // css file for landing page

const About = () => {
  return (
    <div className="section" id="about">
      <img
        src="/assets/Stars.png"
        alt="Stars as background"
        width="100%"
        height="auto"
        className="Stars2"
      />
      <img
        src="/assets/Stars.png"
        alt="Stars as background"
        width="100%"
        height="auto"
        className="Star1"
      />
      <div
        data-aos="fade"
        className="flex-col"
        style={{
          display: "flex",
          alignItems: "center",
        }}
      >
        <p className="chapter-kicker">Chapter 01 <span>·</span> The Beginning</p>
        <div data-aos="slide-left">
          <div id="head_about" className="box-1-abo">
            <h1>A community<br /><em>built around stories.</em></h1>
          </div>
          <img
            className="gir_pho"
            src="/assets/childLookingAtFire.png"
            alt="Dreaming child"
          />
          <div id="about_cont" className="box-2-abo">
            <p>
              Founded and run by passionate MECians, The Book Thieves is the
              literary club of Model Engineering College. It is a place for
              people to let their creativity run wild and express their thoughts
              and ideas freely. It is a haven for all those who love books,
              reading, and literature.
            </p>
          </div>
        </div>
        <div className="box-3-abo " data-aos="slide-left">
          <img
            className="girl"
            src="/assets/childLookingAtFire.png"
            alt="Dreaming child"
          />
        </div>
      </div>
    </div>
  );
};

export default About;
