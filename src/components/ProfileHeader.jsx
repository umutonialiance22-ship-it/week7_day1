export default function ProfileHeader({ name, role, city, bio }) {
  return (
    <header id="about" className="space-y-3">
      {/* Avatar placeholder */}
      <div className="w-24 h-24 rounded-full bg-sky-100 flex items-center justify-center text-sky-600 text-4xl font-bold select-none">
        {name.charAt(0)}
      </div>

      <h1 className="text-3xl font-bold text-slate-900">{name}</h1>
      <p className="text-lg text-sky-600 font-medium">{role}</p>
      <p className="text-sm text-slate-500 flex items-center gap-1">
        <span>📍</span>
        {city}
      </p>
      <p className="text-slate-600 max-w-prose leading-relaxed">{bio}</p>
    </header>
  );
}
