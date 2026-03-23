import { useEffect } from "react";
import Cursor   from "./components/Cursor.jsx";
import Navbar   from "./components/Navbar.jsx";
import Hero     from "./components/Hero.jsx";
import About    from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Skills   from "./components/Skills.jsx";
import Contact  from "./components/Contact.jsx";
import "./global.css";

export default function App() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
