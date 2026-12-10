import { Code2, Database, Rocket } from "lucide-react";
import { ABOUT_CARDS, PROFILE } from "../data/portfolioData";

const ICONS = {
  layout: Code2,
  server: Database,
  sparkles: Rocket,
};

export function About() {
  return (
    <section id="apropos" className="py-16 lg:py-24 border-t border-white/10 bg-[#0D0F1A]/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-2">
            À propos de moi
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            Qui suis-je et comment je travaille ?
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Colonne gauche : photo portrait */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="w-full max-w-xs rounded-2xl overflow-hidden border border-white/15 bg-[#1B1E2E] shadow-xl">
              <img
                src={PROFILE.photoUrl}
                alt={PROFILE.fullName}
                className="w-full h-80 object-cover object-top"
              />
            </div>
          </div>

          {/* Colonne droite : texte + 3 cartes */}
          <div className="lg:col-span-8 space-y-6">
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Étudiant en <strong className="text-white">L3 Génie Informatique à l'UPN</strong> à Kinshasa, je m'intéresse particulièrement au développement d'applications utiles, à la structuration des données et à la création de solutions numériques adaptées aux besoins réels. Je souhaite effectuer un <strong className="text-amber-400">stage académique de trois mois</strong> tout en faisant avancer mes projets personnels et ma démarche <strong className="text-white">KNG Group / SYNEXIS</strong>.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {ABOUT_CARDS.map((card) => {
                const Icon = ICONS[card.icon as keyof typeof ICONS] ?? Code2;

                return (
                  <div
                    key={card.title}
                    className="rounded-2xl bg-[#181B2A] border border-white/10 p-5 hover:border-amber-400/40 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-white mb-2">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}