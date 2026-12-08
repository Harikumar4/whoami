import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Areas from "./components/Areas";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { useReveal } from "./components/useReveal";

export default function App() {
  useReveal();
  return (
    <>
      <Hero />
      <main>
        <About />
        <Experience />
        <Areas />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
