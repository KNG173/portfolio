import { Code2, Mail, MapPin, Phone } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export function ContactAndFooter() {
  return (
    <>
      <section id="contact" className="py-16 lg:py-24 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#181B2A] border border-white/10 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-mono uppercase tracking-widest text-amber-400">
                Contact & Opportunités
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Stage académique ou collaboration
              </h2>
              <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
                Étudiant en L3 Génie informatique à l'UPN à Kinshasa, je suis
                disponible pour échanger autour d'un stage académique de trois
                mois, d'un projet web/logiciel ou de collaborations autour de{" "}
                <strong className="text-white">KNG Group & SYNEXIS</strong>.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-3 text-sm">
              <a
                href={`mailto:${PROFILE.email}`}
                className="flex items-center space-x-3 rounded-xl bg-[#131522] border border-white/10 p-3.5 text-slate-200 hover:border-amber-400/50 transition-colors"
              >
                <Mail className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="truncate">{PROFILE.email}</span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center space-x-3 rounded-xl bg-[#131522] border border-white/10 p-3.5 text-slate-200 hover:border-amber-400/50 transition-colors"
              >
                <Code2 className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="truncate">
                  GitHub — {PROFILE.githubUrl.replace("https://", "")}
                </span>
              </a>

              <div className="flex items-center space-x-3 rounded-xl bg-[#131522] border border-white/10 p-3.5 text-slate-200">
                <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{PROFILE.phones.join(" / ")}</span>
              </div>

              <div className="flex items-center space-x-3 rounded-xl bg-[#131522] border border-white/10 p-3.5 text-slate-200">
                <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{PROFILE.location}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-xs text-slate-400">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            &copy; 2026 <strong className="text-slate-200">{PROFILE.fullName}</strong> — KNG Group & SYNEXIS
          </div>
          <div className="flex items-center gap-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-amber-400 transition-colors inline-flex items-center gap-1.5"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <span className="font-mono text-[11px] text-slate-500">
              Vite • React • TypeScript • Tailwind CSS • DaisyUI
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}