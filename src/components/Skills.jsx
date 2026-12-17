const skillGroups = [
  {
    category: "Frontend",
    items: [
      { name: "React", tag: "Re", tint: "bg-sky-100 text-sky-800" },
      { name: "Angular 18", tag: "Ng", tint: "bg-rose-100 text-rose-800" },
      { name: "TypeScript", tag: "TS", tint: "bg-blue-100 text-blue-800" },
      { name: "JavaScript", tag: "JS", tint: "bg-amber-100 text-amber-800" },
      { name: "Tailwind CSS", tag: "TW", tint: "bg-cyan-100 text-cyan-800" },
    ],
  },
  {
    category: "Backend y Datos",
    items: [
      { name: ".NET 7/8", tag: ".N", tint: "bg-purple-100 text-purple-800" },
      { name: "Node.js", tag: "Nd", tint: "bg-emerald-100 text-emerald-800" },
      { name: "NestJS", tag: "Ns", tint: "bg-red-100 text-red-800" },
      { name: "PostgreSQL", tag: "PG", tint: "bg-indigo-100 text-indigo-800" },
      { name: "SQL Server", tag: "SQ", tint: "bg-slate-200 text-slate-800" },
    ],
  },
  {
    category: "Infraestructura y Redes",
    items: [
      { name: "Docker", tag: "Dk", tint: "bg-sky-100 text-sky-800" },
      { name: "Git & CI/CD", tag: "CI", tint: "bg-orange-100 text-orange-800" },
      { name: "Vite", tag: "Vt", tint: "bg-violet-100 text-violet-800" },
      { name: "MikroTik API", tag: "MK", tint: "bg-amber-100 text-amber-900" },
      { name: "Ubiquiti", tag: "UB", tint: "bg-blue-100 text-blue-900" },
    ],
  },
];

export default function Skills() {
  return (
    <div id="skills" className="scroll-mt-24">
      <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-ink">
        Mis habilidades
      </h3>
      <p className="mt-2 text-sm text-ink/70">
        Tecnologías con las que diseño, construyo y despliego sistemas en producción.
      </p>

      <div className="mt-6 space-y-5">
        {skillGroups.map((group) => (
          <div key={group.category}>
            <p className="text-xs font-semibold text-electric mb-2.5">{group.category}</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {group.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-2.5 bg-white rounded-xl px-3 py-2.5 border border-ink/10 shadow-sm hover:border-electric/40 transition-colors"
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-xs font-bold shrink-0 ${item.tint}`}
                  >
                    {item.tag}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-ink truncate">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
