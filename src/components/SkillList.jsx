export default function SkillList({ skills }) {
  return (
    <section id="skills">
      <h2 className="text-xl font-semibold text-slate-800 mb-3">Skills</h2>
      <ul className="flex flex-wrap gap-2">
        {skills.map((skill) => (
          <li
            key={skill}
            className="rounded-full bg-sky-50 border border-sky-200 text-sky-700 px-4 py-1 text-sm font-medium"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}
