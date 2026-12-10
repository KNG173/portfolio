import { Preloader } from "./components/Preloader";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { ExperienceAndSkills } from "./components/ExperienceAndSkills";
import { Projects } from "./components/Projects";
import { ContactAndFooter } from "./components/ContactAndFooter";

export function App() {
  return (
    <div className="min-h-screen bg-[#131522] text-slate-100">
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <About />
        <ExperienceAndSkills />
        <Projects />
        <ContactAndFooter />
      </main>
    </div>
  );
}

export default App;