import { motion } from "framer-motion";

const groups = [
  { title: "Frontend", color: "cyan", items: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "Responsive Design"] },
  { title: "Backend", color: "violet", items: ["Node.js", "Express.js", "REST APIs", "JWT Auth"] },
  { title: "Database", color: "lime", items: ["MongoDB", "Mongoose", "NoSQL Modeling"] },
  { title: "Tools & Design", color: "cyan", items: ["Postman", "Git & GitHub", "Figma", "Canva", "VS Code"] },
  { title: "Also familiar with", color: "violet", items: ["C++ (Academic)", "Python (Basic)"] },
];

const colorMap = {
  cyan: "border-cyan/40 text-cyan hover:bg-cyan/10",
  violet: "border-violet/40 text-violet hover:bg-violet/10",
  lime: "border-lime/40 text-lime hover:bg-lime/10",
};

export default function Skills() {
  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2 initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="font-mono text-cyan text-sm">
          <span className="text-cyan/60">02.</span> skills
        </motion.h2>
        <p className="mt-4 max-w-2xl text-slate-400">A snapshot of the tools I reach for when shipping full-stack applications.</p>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((g, gi) => (
            <motion.div
              key={g.title}
              initial={{opacity:0, y:20}}
              whileInView={{opacity:1, y:0}}
              viewport={{once:true}}
              transition={{delay: gi*0.05}}
              className="glass rounded-xl p-6 hover:-translate-y-1 transition"
            >
              <h3 className="font-mono text-sm text-slate-400">// {g.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((it) => (
                  <span key={it} className={`rounded-md border px-3 py-1 text-xs font-mono transition ${colorMap[g.color]}`}>{it}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}