import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios";

const fallback = [
  {
    _id: "1",
    title: "E-Commerce Storefront",
    description: "Full-stack MERN store with product catalog, cart, checkout, and admin dashboard.",
    tags: ["React", "Node", "Express", "MongoDB", "Tailwind"],
    demo: "#",
    repo: "#",
  },
  {
    _id: "2",
    title: "Personal Portfolio v1",
    description: "Responsive portfolio site with animated sections and a contact form backed by Nodemailer.",
    tags: ["React", "Tailwind", "Nodemailer"],
    demo: "#",
    repo: "#",
  },
  {
    _id: "3",
    title: "Landing Page Kit",
    description: "Reusable landing page templates with clean UI, forms, and animations.",
    tags: ["React", "Framer Motion", "Figma"],
    demo: "#",
    repo: "#",
  },
];

export default function Projects() {
  const [projects, setProjects] = useState(fallback);

  useEffect(() => {
    const api = import.meta.env.VITE_API_URL;
    if (!api) return;
    axios.get(`${api}/projects`).then((r) => {
      if (Array.isArray(r.data) && r.data.length) setProjects(r.data);
    }).catch(() => {});
  }, []);

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2 initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="font-mono text-cyan text-sm">
          <span className="text-cyan/60">03.</span> projects
        </motion.h2>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <motion.article
              key={p._id || p.title}
              initial={{opacity:0, y:30}}
              whileInView={{opacity:1, y:0}}
              viewport={{once:true}}
              transition={{delay: i*0.06}}
              className="group relative glass rounded-xl p-6 overflow-hidden"
            >
              <div className="absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition"
                   style={{background: "linear-gradient(135deg, rgba(34,211,238,0.25), rgba(167,139,250,0.25), rgba(163,230,53,0.25))", filter: "blur(24px)", zIndex: -1}} />
              <div className="flex items-start justify-between">
                <div className="font-mono text-xs text-cyan">project_{String(i+1).padStart(2,"0")}</div>
                <div className="flex items-center gap-3 text-slate-400">
                  {p.repo && <a href={p.repo} target="_blank" rel="noreferrer" className="hover:text-cyan"><Github className="h-4 w-4"/></a>}
                  {p.demo && <a href={p.demo} target="_blank" rel="noreferrer" className="hover:text-cyan"><ExternalLink className="h-4 w-4"/></a>}
                </div>
              </div>
              <h3 className="mt-4 font-display text-xl text-slate-100 group-hover:text-cyan transition">{p.title}</h3>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">{p.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {(p.tags || []).map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}