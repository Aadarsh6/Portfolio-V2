import { useEffect, useState } from "react";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Hero from "./Sections/Hero";
import About from "./Sections/About";
import Skills from "./Sections/Skills";
import Projects from "./Sections/Projects";
import Contact from "./Sections/Contact";
import CustomCursor from "./components/Ui/CustomCursor";
import Telemetry from "./components/Ui/Telemetry";
import IntroSignature from "./components/IntroSignature";
import Terminal from "./components/Ui/Terminal";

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

      {introDone && (
        <>
          <NavBar />
          <main>
            <CustomCursor />
            <Telemetry />
            <Terminal />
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