import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

const links = [
  { href: "#about", label: "about" },
  { href: "#skills", label: "skills" },
  { href: "#projects", label: "projects" },
  { href: "#contact", label: "contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        scrolled ? "backdrop-blur-lg bg-deep/70 border-b border-white/5" : ""
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#" className="flex items-center gap-2 font-mono text-cyan">
          <Terminal className="h-5 w-5" />
          <span className="text-slate-100">mustafa</span>
          <span className="text-violet">.dev</span>
          <span className="animate-blink text-cyan">_</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 font-mono text-sm">
          {links.map((l, i) => (
            <a key={l.href} href={l.href} className="text-slate-300 hover:text-cyan transition">
              <span className="text-cyan/60">0{i + 1}.</span> {l.label}
            </a>
          ))}
        </nav>
        <a
          href="#contact"
          className="hidden md:inline-flex px-4 py-2 rounded-md border border-cyan/50 text-cyan font-mono text-sm hover:bg-cyan/10 transition shadow-glow"
        >
          hire_me()
        </a>
      </div>
    </motion.header>
  );
}