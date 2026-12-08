export default function ProjectCard({ title, description, tech, url }) {
  return (
    <article className="rounded-xl border border-slate-200 p-5 shadow-sm hover:shadow-md transition-shadow bg-white">
      <h3 className="text-lg font-semibold text-slate-900 mb-1">{title}</h3>
      <p className="text-sm text-slate-600 mb-3 leading-relaxed">{description}</p>
      <ul className="flex flex-wrap gap-2 mb-4">
        {tech.map((t) => (
          <li
            key={t}
            className="text-xs bg-slate-100 text-slate-600 rounded px-2 py-0.5 font-mono"
          >
            {t}
          </li>
        ))}
      </ul>
      {url && (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-sky-600 hover:text-sky-800 font-medium underline underline-offset-2"
        >
          View project →
        </a>
      )}
    </article>
  );
}
