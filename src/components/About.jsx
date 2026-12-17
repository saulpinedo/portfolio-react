import Skills from "./Skills.jsx";

export default function About() {
  return (
    <section id="about" className="scroll-mt-16 max-w-6xl mx-auto px-6 py-20 lg:py-24">
      <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        <div className="lg:col-span-5">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink">
            Sobre mí
          </h2>

          <div className="mt-6 space-y-4 text-ink/80 text-base leading-relaxed">
            <p>
              Soy un desarrollador autodidacta y entusiasta de la tecnología. Esta web nació como mi
              espacio personal para mostrar los proyectos en los que voy trabajando, probar ideas
              nuevas y divertirme tirando código.
            </p>
            <p>
              En el camino he armado desde sistemas para farmacias multi-sucursal y control de
              almacenes hasta herramientas web conectadas con routers MikroTik y equipos Ubiquiti
              para ISPs.
            </p>
            <p>
              Disfruto aprender por mi cuenta, experimentar con nuevas tecnologías y convertir ideas
              en aplicaciones reales que funcionen bien y se vean bien.
            </p>
          </div>

          <div className="mt-8 p-4 rounded-2xl bg-white/80 border border-ink/10 shadow-sm">
            <p className="text-xs font-semibold text-electric">Mi filosofía</p>
            <p className="mt-1 text-sm font-medium text-ink">
              Aprender haciendo, mantenerlo simple y disfrutar el proceso de construir.
            </p>
          </div>
        </div>

        <div className="lg:col-span-7">
          <Skills />
        </div>
      </div>
    </section>
  );
}
