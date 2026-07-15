export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 text-center font-mono text-xs text-slate-500">
      <p>
        <span className="text-cyan">$</span> echo "built with MERN + React Three Fiber"
      </p>
      <p className="mt-2">© {new Date().getFullYear()} Mustafa Mehmood · mustafamehmood.a05@gmail.com</p>
    </footer>
  );
}