import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-cyan text-sm"
        >
          <span className="text-cyan/60">01.</span> about
        </motion.h2>
        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4 text-slate-300 leading-relaxed">
            <p>
              I'm a BSc Computer Science graduate from{" "}
              <span className="text-cyan">KC College, HSNC University</span>, with
              around six months of practical experience in the MERN stack.
            </p>
            <p>
              I love building responsive web applications, designing clean
              database schemas, and shipping polished user interfaces. Recently
              I've been diving into 3D on the web with React Three Fiber.
            </p>
            <p>
              I'm eager to bring my academic knowledge and hands-on project
              experience into a professional team where I can keep learning and
              contribute from day one.
            </p>
          </div>
          <div className="glass rounded-xl p-6">
            <h3 className="font-mono text-sm text-violet">// education</h3>
            <ul className="mt-4 space-y-4 text-sm">
              <li>
                <p className="text-slate-100">BSc Computer Science</p>
                <p className="text-slate-400 font-mono text-xs">KC College · HSNC University · 2023–2026</p>
              </li>
              <li>
                <p className="text-slate-100">MERN Stack Development</p>
                <p className="text-slate-400 font-mono text-xs">Code With Harry · 2024–2025</p>
              </li>
              <li>
                <p className="text-slate-100">HSC · Science</p>
                <p className="text-slate-400 font-mono text-xs">Bandra Jr College · 2023</p>
              </li>
            </ul>
            <h3 className="mt-6 font-mono text-sm text-violet">// languages</h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {["English","Hindi","Urdu"].map(l => (
                <span key={l} className="chip">{l}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}