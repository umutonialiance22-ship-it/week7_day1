export default function Navbar({ name }) {
  return (
    <nav className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
      <span className="font-bold text-lg tracking-wide">{name}</span>
      <ul className="flex gap-6 text-sm font-medium">
        <li>
          <a href="#about" className="hover:text-sky-400 transition-colors">
            About
          </a>
        </li>
        <li>
          <a href="#skills" className="hover:text-sky-400 transition-colors">
            Skills
          </a>
        </li>
        <li>
          <a href="#projects" className="hover:text-sky-400 transition-colors">
            Projects
          </a>
        </li>
      </ul>
    </nav>
  );
}
