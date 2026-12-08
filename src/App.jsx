import { BrowserRouter, Routes } from "react-router-dom";
import { RxSpeakerLoud, RxSpeakerOff } from "react-icons/rx";
import Home from "./pages/Home";
import VisionPage from "./pages/Vision";
import MagicInTheAir from "./magicInTheAir.mp3";
import { useEffect, useRef, useState } from "react";
import { Route } from "react-router-dom";
import Navbar from "./sections/Navbar";
import FourNotFour from "./pages/FourNotFour";
import "./styles/app.css";

/* import Cursor from "./components/customCursor"; */

const App = () => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [sidebarActive, setSidebarActive] = useState(false);
  const [colorEdition, setColorEdition] = useState(
    () => window.localStorage.getItem("tbt-color-edition") === "true"
  );

  useEffect(() => {
    window.localStorage.setItem("tbt-color-edition", String(colorEdition));
  }, [colorEdition]);

  // const playSong = () => {
  //   // to start autoplay the first time only in mobile browsers
  //   const audioEl = audioRef?.current;
  //   if (isFirstRenderRef.current) {
  //     audioRef.current?.play();
  //     setIsPlaying(setIsPlaying(audioEl.currentTime > 0 && !audioEl.paused));
  //     isFirstRenderRef.current = false;
  //   }
  // };

  const togglePlaySong = () => {
    if (isPlaying) {
      setIsPlaying(false);
      audioRef.current?.pause();
    } else {
      setIsPlaying(true);
      audioRef.current?.play();
    }
  };

  return (
    <div className={`app${colorEdition ? " color-edition" : ""}`}>
      <audio src={MagicInTheAir} loop ref={audioRef} />
      <div className="">
        <BrowserRouter>
          <Navbar
            sidebarActive={sidebarActive}
            setSidebarActive={setSidebarActive}
          />
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route path="/vision" element={<VisionPage />} />
            <Route path="*" element={<FourNotFour />} />
          </Routes>
        </BrowserRouter>
      </div>
      {sidebarActive ? null : (
        <>
          <button
            className="color-edition-toggle"
            type="button"
            aria-pressed={colorEdition}
            onClick={() => setColorEdition((enabled) => !enabled)}
            title={colorEdition ? "Switch to black and white" : "Switch to color"}
          >
            <span aria-hidden="true">◐</span>
            {colorEdition ? "Ink edition" : "Color edition"}
          </button>
          <button
            id="speakerIcon"
            type="button"
            aria-label={isPlaying ? "Turn music off" : "Turn music on"}
            onClick={togglePlaySong}
          >
            {isPlaying ? <RxSpeakerLoud /> : <RxSpeakerOff />}
          </button>
        </>
      )}
    </div>
  );
};

export default App;
