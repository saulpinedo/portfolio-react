import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons.jsx";

const stackStrip = [
  { label: "React", badge: "Re", color: "bg-sky-500/20 text-sky-300 border-sky-400/30" },
  { label: "Angular", badge: "Ng", color: "bg-rose-500/20 text-rose-300 border-rose-400/30" },
  { label: "TypeScript", badge: "TS", color: "bg-blue-500/20 text-blue-300 border-blue-400/30" },
  { label: ".NET 8", badge: ".N", color: "bg-purple-500/20 text-purple-200 border-purple-400/30" },
  { label: "Node.js", badge: "JS", color: "bg-emerald-500/20 text-emerald-300 border-emerald-400/30" },
  { label: "PostgreSQL", badge: "PG", color: "bg-indigo-500/20 text-indigo-200 border-indigo-400/30" },
  { label: "Docker", badge: "Dk", color: "bg-cyan-500/20 text-cyan-300 border-cyan-400/30" },
  { label: "MikroTik", badge: "MK", color: "bg-amber-500/20 text-amber-300 border-amber-400/30" },
];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-gradient-to-br from-ink via-plum to-ink text-white"
    >
      {/* Ambient violet glow */}
      <div
        className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-electric/30 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-12 -left-24 w-[320px] h-[320px] rounded-full bg-electric/20 blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto px-6 pt-16 pb-14 lg:pt-24 lg:pb-20 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 text-sm font-medium text-lavender/90 mb-4">
            <span className="inline-block w-2 h-2 rounded-full bg-electric ring-4 ring-electric/25" />
            ¡Hola! Soy Saúl 👋
          </p>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-white">
            Software Developer
          </h1>

          <p className="mt-4 text-xl sm:text-2xl font-display font-semibold text-lavender">
            Entusiasta, autodidacta y fan de crear cosas en la web.
          </p>

          <p className="mt-5 text-base sm:text-lg text-lavender/80 max-w-xl leading-relaxed">
            Este es mi rincón para compartir los proyectos en los que estoy trabajando y
            experimentando. Me divierto programando, aprendiendo por mi cuenta y construyendo
            herramientas útiles con React, Angular, .NET, Node.js y MikroTik.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-xl bg-electric hover:bg-electric/90 text-white font-semibold text-sm shadow-glow transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-lavender"
            >
              Ver proyectos
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-xl border border-lavender/35 text-lavender hover:bg-white/10 font-semibold text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-lavender"
            >
              Conversemos
            </a>

            <div className="flex items-center gap-2 ml-1">
              <a
                href="https://github.com/saulpinedo"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="p-2.5 rounded-lg bg-white/10 text-lavender hover:text-white hover:bg-electric/60 transition-colors"
              >
                <GitHubIcon className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="p-2.5 rounded-lg bg-white/10 text-lavender hover:text-white hover:bg-electric/60 transition-colors"
              >
                <LinkedInIcon className="w-5 h-5" />
              </a>
              <a
                href="#contact"
                aria-label="Enviar correo"
                className="p-2.5 rounded-lg bg-white/10 text-lavender hover:text-white hover:bg-electric/60 transition-colors"
              >
                <MailIcon className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Right visual: stylized developer terminal & cyber portrait card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-sm rounded-2xl bg-ink/80 border border-white/15 p-5 shadow-glow backdrop-blur-sm">
            <div className="flex items-center justify-between pb-3 border-b border-white/10">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-300/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-xs text-lavender/70">sakretsu.dev</span>
            </div>

            <div className="mt-5">
              <p className="font-display font-bold text-white text-xl">Sakretsu</p>
              <p className="text-xs text-lavender/80 mt-0.5">Autodidacta · Software Developer</p>
              <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Siempre probando y armando proyectos nuevos
              </p>
            </div>

            <div className="mt-5 rounded-xl bg-black/35 border border-white/10 p-4 font-mono text-xs leading-relaxed text-lavender/90">
              <p className="text-lavender/50">// lo que me mueve</p>
              <p>
                <span className="text-purple-300">const</span> sakretsu = {"{"}
              </p>
              <p className="pl-3">
                modo: <span className="text-emerald-300">"autodidacta &amp; curioso"</span>,
              </p>
              <p className="pl-3">
                stack: <span className="text-emerald-300">"React · .NET · Node"</span>,
              </p>
              <p className="pl-3">
                objetivo: <span className="text-emerald-300">"aprender y divertirme"</span>,
              </p>
              <p>{"}"};</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom stats & tech strip */}
      <div className="relative border-t border-white/10 bg-ink/85 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex flex-wrap items-center gap-8 sm:gap-12">
            <div className="flex items-center gap-3">
              <span className="font-display text-3xl font-extrabold text-white">3+</span>
              <span className="text-xs leading-tight text-lavender/75">
                Años de
                <br />
                experiencia
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-display text-3xl font-extrabold text-white">4+</span>
              <span className="text-xs leading-tight text-lavender/75">
                Sistemas clave
                <br />
                en producción
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {stackStrip.map((tech) => (
              <div
                key={tech.label}
                title={tech.label}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold ${tech.color}`}
              >
                <span className="font-mono">{tech.badge}</span>
                <span className="hidden sm:inline text-white/90 font-sans font-medium">
                  {tech.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
