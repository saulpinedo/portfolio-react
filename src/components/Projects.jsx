import { GitHubIcon } from "./Icons.jsx";

const projects = [
  {
    title: "TotalPharma",
    period: "2022 – 2024",
    category: "Sistema Multi-Sucursal",
    desc: "Sistema de gestión de farmacias con múltiples sucursales, almacenes locales, transferencias entre depósitos y actualización de stock en tiempo real.",
    impact: "Mejoró el control de inventarios y la trazabilidad entre sucursales.",
    tech: ["Angular", ".NET", "PostgreSQL"],
    link: null,
    accent: "from-plum to-electric",
    previewCode: "stock.transfer(sucursalA -> sucursalB)",
  },
  {
    title: "Sistema de Almacén",
    period: "2022 – 2024",
    category: "Software Oficial",
    desc: "Software de almacenes oficial con manual operativo y sistema aprobados por Resolución Departamental 1622 (30/04/2024).",
    impact: "Estandarizó procesos de ingreso/egreso y agilizó auditorías.",
    tech: ["C#", "SQL Server", "Angular"],
    link: null,
    accent: "from-ink to-plum",
    previewCode: "resolución #1622 · auditoría verificada",
  },
  {
    title: "ISP Manager (MikroTik)",
    period: "2024 – 2025",
    category: "Redes & Automatización",
    desc: "Aplicación web para administración de clientes, planes de velocidad, cortes automáticos y monitoreo sobre routers MikroTik.",
    impact: "Automatizó tareas repetitivas y redujo errores de configuración.",
    tech: ["NestJS", "Node.js", "MikroTik API", "React"],
    link: null,
    accent: "from-electric to-indigo-700",
    previewCode: "/ip/hotspot/active -> sync_queues()",
  },
  {
    title: "Shooter 3D con Three.js",
    period: "2024",
    category: "Gráficos WebGL",
    desc: "Juego web 3D en el navegador donde el jugador controla una figura tipo tanque para destruir pilares, con colisiones y reinicio rápido.",
    impact: "Demostración de renderizado 3D, físicas básicas e input en tiempo real.",
    tech: ["Three.js", "JavaScript", "WebGL"],
    link: null,
    accent: "from-plum via-ink to-electric",
    previewCode: "scene.add(tankMesh) · 60fps loop",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 max-w-6xl mx-auto px-6 pb-24 pt-4">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
            Mis proyectos
          </h2>
          <p className="mt-2 text-base text-ink/70">
            Algunos sistemas y aplicaciones que he construido en producción y laboratorio.
          </p>
        </div>
        <a
          href="https://github.com/saulpinedo"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-electric hover:text-ink transition-colors w-fit"
        >
          <GitHubIcon className="w-4 h-4" />
          Ver perfil en GitHub
        </a>
      </div>

      <div className="mt-10 grid md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group bg-white rounded-2xl border border-ink/10 overflow-hidden shadow-card flex flex-col justify-between hover:border-electric/40 transition-colors"
          >
            <div>
              {/* Visual header */}
              <div
                className={`relative h-32 bg-gradient-to-br ${project.accent} p-5 flex flex-col justify-between text-white`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm font-medium text-lavender">
                    {project.category}
                  </span>
                  <span className="font-mono text-lavender/80">{project.period}</span>
                </div>
                <div className="font-mono text-xs text-white/85 bg-black/25 border border-white/10 rounded-lg px-3 py-1.5 truncate">
                  {project.previewCode}
                </div>
              </div>

              {/* Card body */}
              <div className="p-6">
                <h3 className="font-display text-xl font-bold text-ink">
                  {project.title}
                </h3>
                <p className="mt-2.5 text-sm text-ink/75 leading-relaxed">
                  {project.desc}
                </p>
                <p className="mt-3 text-xs text-ink/70 bg-ice/70 rounded-lg px-3 py-2 border border-ink/5">
                  <span className="font-semibold text-ink">Impacto:</span> {project.impact}
                </p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-2 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 text-xs font-medium bg-lavender/45 text-ink rounded-md"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-ink text-white text-xs font-semibold hover:bg-electric transition-colors"
                >
                  Ver código
                </a>
              ) : (
                <span className="text-xs font-medium text-ink/50">Proyecto privado / interno</span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
