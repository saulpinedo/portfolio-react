import { useState } from "react";
import { GitHubIcon, LinkedInIcon, MailIcon, SendIcon } from "./Icons.jsx";

const topics = [
  "Sistema Web / SaaS",
  "E-commerce",
  "Landing Page",
  "API & Backend",
  "Redes / MikroTik",
];

export default function Contact() {
  const [selectedTopic, setSelectedTopic] = useState(topics[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const subject = encodeURIComponent(`Contacto (${selectedTopic}) — ${data.nombre || "Portfolio"}`);
    const body = encodeURIComponent(
      `Hola Saúl,\n\nTema de interés: ${selectedTopic}\n\n${data.mensaje || ""}\n\n— ${data.nombre || ""} (${data.email || ""})`
    );
    window.location.href = `mailto:saul.pinedo@example.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="scroll-mt-16 bg-lavender text-ink py-20 lg:py-24">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight text-ink">
            Conversemos sobre algo{" "}
            <span className="text-electric">genial</span> juntos
          </h2>

          <p className="mt-4 text-sm sm:text-base text-ink/75 leading-relaxed">
            Si quieres charlar sobre código, colaborar en algún proyecto o simplemente compartir
            ideas, escríbeme por aquí sin compromiso.
          </p>

          <div className="mt-8">
            <p className="text-xs font-semibold text-ink/75 mb-3">Me interesa...</p>
            <div className="flex flex-wrap gap-2">
              {topics.map((topic) => {
                const active = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors border ${
                      active
                        ? "bg-ink text-white border-ink shadow-sm"
                        : "bg-white/60 text-ink border-ink/20 hover:bg-white"
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            className="bg-white/85 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-ink/10 shadow-card space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="nombre" className="block text-xs font-semibold text-ink/80 mb-1.5">
                  Tu nombre
                </label>
                <input
                  id="nombre"
                  required
                  name="nombre"
                  placeholder="Ej. Andrea López"
                  className="w-full px-4 py-3 bg-white rounded-xl border border-ink/15 text-sm text-ink placeholder:text-ink/40 outline-none focus:border-electric focus:ring-2 focus:ring-electric/20 transition"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-semibold text-ink/80 mb-1.5">
                  Tu email
                </label>
                <input
                  id="email"
                  required
                  type="email"
                  name="email"
                  placeholder="nombre@empresa.com"
                  className="w-full px-4 py-3 bg-white rounded-xl border border-ink/15 text-sm text-ink placeholder:text-ink/40 outline-none focus:border-electric focus:ring-2 focus:ring-electric/20 transition"
                />
              </div>
            </div>

            <div>
              <label htmlFor="mensaje" className="block text-xs font-semibold text-ink/80 mb-1.5">
                Tu mensaje
              </label>
              <textarea
                id="mensaje"
                required
                name="mensaje"
                rows="4"
                placeholder="Cuéntame brevemente sobre tu proyecto o consulta..."
                className="w-full px-4 py-3 bg-white rounded-xl border border-ink/15 text-sm text-ink placeholder:text-ink/40 outline-none focus:border-electric focus:ring-2 focus:ring-electric/20 transition resize-y"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-ink hover:bg-electric text-white text-sm font-semibold transition-colors shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-electric"
              >
                <SendIcon className="w-4 h-4" />
                Enviar mensaje
              </button>

              <div className="flex items-center gap-2">
                <a
                  href="https://github.com/saulpinedo"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-lg bg-white border border-ink/15 text-ink hover:text-electric hover:border-electric transition-colors"
                >
                  <GitHubIcon className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-lg bg-white border border-ink/15 text-ink hover:text-electric hover:border-electric transition-colors"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>
                <a
                  href="mailto:saul.pinedo@example.com"
                  aria-label="Email directo"
                  className="p-2.5 rounded-lg bg-white border border-ink/15 text-ink hover:text-electric hover:border-electric transition-colors"
                >
                  <MailIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
