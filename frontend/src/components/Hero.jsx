import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import FloatingScene from "../three/FloatingScene.jsx";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-28 pb-16">
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-6 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="chip"><span className="h-2 w-2 rounded-full bg-lime animate-pulse" /> available for opportunities</span>
          <h1 className="mt-6 font-display text-5xl leading-tight md:text-7xl">
            Hi, I'm <span className="text-gradient">Mustafa</span>
            <br />
            <span className="text-slate-300">a </span>
            <span className="text-cyan">MERN</span>
            <span className="text-slate-300"> developer.</span>
          </h1>
          <p className="mt-6 max-w-lg text-slate-400 leading-relaxed">
            BSc Computer Science graduate crafting responsive full-stack web
            applications with <span className="text-cyan">React</span>,{" "}
            <span className="text-violet">Node</span>,{" "}
            <span className="text-lime">Express</span>, and{" "}
            <span className="text-cyan">MongoDB</span>.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-md bg-cyan px-5 py-3 font-mono text-sm text-deep hover:bg-cyan-glow transition shadow-glow">
              view projects <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-md border border-violet/60 px-5 py-3 font-mono text-sm text-violet hover:bg-violet/10 transition">
              <Mail className="h-4 w-4" /> get in touch
            </a>
            <a href="/Mustafa_Mehmood_Resume.pdf" className="inline-flex items-center gap-2 rounded-md border border-white/10 px-5 py-3 font-mono text-sm text-slate-300 hover:bg-white/5 transition">
              <Download className="h-4 w-4" /> resume
            </a>
          </div>

          <div className="mt-8 flex items-center gap-5 text-slate-400">
            <a href="https://github.com/" target="_blank" rel="noreferrer" className="hover:text-cyan transition"><Github className="h-5 w-5" /></a>
            <a href="https://www.linkedin.com/in/-mustafa-ansari/" target="_blank" rel="noreferrer" className="hover:text-cyan transition"><Linkedin className="h-5 w-5" /></a>
            <a href="mailto:mustafamehmood.a05@gmail.com" className="hover:text-cyan transition"><Mail className="h-5 w-5" /></a>
            <span className="font-mono text-xs">+91 87797 22453</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative h-[440px] md:h-[560px] rounded-2xl overflow-hidden glass shadow-violet"
        >
          <FloatingScene />
          <div className="pointer-events-none absolute bottom-4 left-4 font-mono text-xs text-slate-400">
            <span className="text-cyan">$</span> render --scene=hero.tsx
          </div>
        </motion.div>
      </div>
    </section>
  );
}