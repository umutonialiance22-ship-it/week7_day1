import Navbar from "./components/Navbar.jsx";
import ProfileHeader from "./components/ProfileHeader.jsx";
import SkillList from "./components/SkillList.jsx";
import ProjectCard from "./components/ProjectCard.jsx";

// ── Data ─────────────────────────────────────────────────────────────────────
const profile = {
  name: "Aline Uwase",
  role: "Frontend Developer",
  city: "Kigali, Rwanda",
  bio: "Passionate about building clean, accessible user interfaces. Currently learning React and modern frontend tooling. I enjoy turning design ideas into real, working web pages.",
};

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Tailwind CSS",
  "Git",
  "Figma",
  "Responsive Design",
];

const projects = [
  {
    id: 1,
    title: "Student Dashboard",
    description:
      "A vanilla JavaScript dashboard that displays student scores and online status. Practiced DOM manipulation and the state → render pattern.",
    tech: ["HTML", "CSS", "JavaScript"],
    url: "https://github.com",
  },
  {
    id: 2,
    title: "Developer Profile Page",
    description:
      "This page! A static profile built in React using functional components, props, and Tailwind CSS v4 utility classes.",
    tech: ["React", "Vite", "Tailwind CSS"],
    url: "https://github.com",
  },
];
// ─────────────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar receives name as a prop */}
      <Navbar name={profile.name} />

      <main className="mx-auto max-w-2xl px-4 py-10 space-y-10">
        {/* Profile card */}
        <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <ProfileHeader
            name={profile.name}
            role={profile.role}
            city={profile.city}
            bio={profile.bio}
          />
        </section>

        {/* Skills card */}
        <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <SkillList skills={skills} />
        </section>

        {/* Projects */}
        <section id="projects">
          <h2 className="text-xl font-semibold text-slate-800 mb-4">Projects</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                title={project.title}
                description={project.description}
                tech={project.tech}
                url={project.url}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="text-center text-xs text-slate-400 py-6">
        Built with React 19 + Vite + Tailwind CSS v4
      </footer>
    </div>
  );
}
