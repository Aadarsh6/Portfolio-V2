import { useEffect, useState } from "react";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Hero from "./Sections/Hero";
import About from "./Sections/About";
import Skills from "./Sections/Skills";
import Projects from "./Sections/Projects";
import Contact from "./Sections/Contact";
import CustomCursor from "./components/Ui/CustomCursor";
import IntroSignature from "./components/IntroSignature";

function Portfolio() {
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    document.body.style.overflow = introDone ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [introDone]);

  return (
    <>
      <IntroSignature onFinish={() => setIntroDone(true)} />

      {/* Mounted only once the signature finishes — the entrance
          choreography (nav settle, hero stagger, watermark fade) plays
          for the visitor instead of animating unseen behind the
          intro overlay, which is what was happening before. */}
      {introDone && (
        <>
          <NavBar />
          <main>
            <CustomCursor />
            <Hero />
            <Projects />
            <Skills />
            <About />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}

export default Portfolio;