import React from "react";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import AboutSkills from "./components/About.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="min-h-screen font-sans text-ink bg-ink">
      <Navbar />
      <main>
        <Hero />
        <div className="constellation-bg">
          <AboutSkills />
          <Projects />
        </div>
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
