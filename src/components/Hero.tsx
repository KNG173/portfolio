import { ArrowRight } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

export function Hero() {
  return (
    <section id="accueil" className="py-14 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-base sm:text-lg text-slate-300">
            Salut, je suis{" "}
            <span className="text-amber-400 font-bold">{PROFILE.firstName}</span>
          </p>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            {PROFILE.role}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            {PROFILE.heroBio}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="btn rounded-xl bg-amber-500 hover:bg-amber-400 border-0 text-[#131522] font-bold"
            >
              <span>Contactez-moi</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#projets"
              className="btn btn-outline rounded-xl border-white/20 text-slate-200 hover:border-amber-400 hover:text-amber-400"
            >
              Voir mes projets
            </a>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80">
            <div className="hero-blob w-full h-full overflow-hidden border-2 border-amber-400/70 shadow-2xl shadow-amber-500/10 bg-[#1B1E2E]">
              <img
                src={PROFILE.photoUrl}
                alt={PROFILE.fullName}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}