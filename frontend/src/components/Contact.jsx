import { useState } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const api = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
      await axios.post(`${api}/contact`, form);
      toast.success("Message sent! I'll get back to you soon.");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      toast.error(err?.response?.data?.error || "Failed to send. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-24">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <motion.h2 initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="font-mono text-cyan text-sm">
          <span className="text-cyan/60">04.</span> contact
        </motion.h2>
        <h3 className="mt-4 font-display text-4xl md:text-5xl">
          Let's build something <span className="text-gradient">together</span>.
        </h3>
        <p className="mt-4 text-slate-400">
          Open to internships, junior developer roles, and freelance MERN projects.
        </p>

        <form onSubmit={submit} className="mt-10 glass rounded-2xl p-6 md:p-8 text-left space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block">
              <span className="font-mono text-xs text-slate-400">name</span>
              <input
                required value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-1 w-full rounded-md bg-deep border border-white/10 px-3 py-2 focus:border-cyan focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="font-mono text-xs text-slate-400">email</span>
              <input
                required type="email" value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="mt-1 w-full rounded-md bg-deep border border-white/10 px-3 py-2 focus:border-cyan focus:outline-none"
              />
            </label>
          </div>
          <label className="block">
            <span className="font-mono text-xs text-slate-400">message</span>
            <textarea
              required rows={5} value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="mt-1 w-full rounded-md bg-deep border border-white/10 px-3 py-2 focus:border-cyan focus:outline-none resize-none"
            />
          </label>
          <button
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-md bg-cyan px-5 py-3 font-mono text-sm text-deep hover:bg-cyan-glow transition shadow-glow disabled:opacity-60"
          >
            <Send className="h-4 w-4" /> {loading ? "sending..." : "send_message()"}
          </button>
        </form>
      </div>
    </section>
  );
}