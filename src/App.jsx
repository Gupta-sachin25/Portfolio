import { useCallback, useState } from "react";
import { portfolio } from "./data/portfolio";
import { useReducedMotion } from "./hooks/useReducedMotion";
import { useActiveSection } from "./hooks/useActiveSection";
import { useLenis } from "./hooks/useLenis";
import { useAcEasterEgg } from "./hooks/useAcEasterEgg";
import { BootLoader } from "./components/ui/BootLoader";
import { CustomCursor } from "./components/ui/CustomCursor";
import { CallStack } from "./components/ui/CallStack";
import { Navbar } from "./components/ui/Navbar";
import { AcToast } from "./components/ui/AcToast";
import { Hero } from "./components/sections/Hero";
import { About } from "./components/sections/About";
import { Achievements } from "./components/sections/Achievements";
import { Projects } from "./components/sections/Projects";
import { Skills } from "./components/sections/Skills";
import { Positions } from "./components/sections/Positions";
import { Education } from "./components/sections/Education";
import { Experience } from "./components/sections/Experience";
import { Certifications } from "./components/sections/Certifications";
import { Contact } from "./components/sections/Contact";
import { Footer } from "./components/sections/Footer";

export function App() {
  const prefersReduced = useReducedMotion();
  const [bootDone, setBootDone] = useState(prefersReduced);
  const [theme, setTheme] = useState("dark");

  const activeId = useActiveSection(portfolio.sectionOrder);
  const { scrollTo } = useLenis(!prefersReduced);
  const { visible: acVisible, dismiss: dismissAc } = useAcEasterEgg();

  const handleBootComplete = useCallback(() => {
    setBootDone(true);
  }, []);

  const renderSection = (id) => {
    switch (id) {
      case "hero":
        return (
          <Hero
            key={id}
            bootDone={bootDone}
            theme={theme}
            onNavigate={scrollTo}
          />
        );
      case "about":
        return <About key={id} />;
      case "achievements":
        return <Achievements key={id} />;
      case "projects":
        return <Projects key={id} />;
      case "skills":
        return <Skills key={id} theme={theme} />;
      case "positions":
        return <Positions key={id} />;
      case "education":
        return <Education key={id} />;
      case "experience":
        return <Experience key={id} />;
      case "certifications":
        return <Certifications key={id} />;
      case "contact":
        return <Contact key={id} />;
      default:
        return null;
    }
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="bg-grid-layer" aria-hidden="true" />
      <div className="bg-noise-layer" aria-hidden="true" />

      <CustomCursor />

      {!bootDone && <BootLoader onComplete={handleBootComplete} />}

      <Navbar
        activeId={activeId}
        onNavigate={scrollTo}
        theme={theme}
        setTheme={setTheme}
      />

      <CallStack activeId={activeId} onNavigate={scrollTo} />

      <main id="main-content" className="runtime-main">
        {portfolio.sectionOrder.map((sec) => renderSection(sec.id))}
      </main>

      <Footer />

      <AcToast visible={acVisible} onDismiss={dismissAc} />
    </>
  );
}

export default App;
