import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { Toaster } from "react-hot-toast";

export default function App() {
  return (
    <div className="relative min-h-screen">
      <Toaster position="top-right" toastOptions={{
        style: { background: "#0f1330", color: "#e2e8f0", border: "1px solid rgba(255,255,255,0.08)" },
      }} />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}