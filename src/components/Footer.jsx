import { GitHubIcon, LinkedInIcon, MailIcon } from "./Icons.jsx";

export default function Footer() {
  return (
    <footer className="bg-ink text-lavender border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col items-center text-center gap-4">
        <a href="#inicio" className="font-display font-extrabold text-xl text-white hover:text-lavender transition-colors">
          Sakretsu
        </a>

        <p className="text-xs sm:text-sm text-lavender/75">
          © {new Date().getFullYear()} Hecho con curiosidad y código por{" "}
          <span className="text-white font-semibold">Saúl (Sakretsu)</span> · sakretsu.dev
        </p>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/saulpinedo"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-lg bg-white/10 text-lavender hover:text-white hover:bg-electric/60 transition-colors"
          >
            <GitHubIcon className="w-4 h-4" />
          </a>
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-lg bg-white/10 text-lavender hover:text-white hover:bg-electric/60 transition-colors"
          >
            <LinkedInIcon className="w-4 h-4" />
          </a>
          <a
            href="#contact"
            aria-label="Contacto"
            className="p-2 rounded-lg bg-white/10 text-lavender hover:text-white hover:bg-electric/60 transition-colors"
          >
            <MailIcon className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
