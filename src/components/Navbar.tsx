import { useState } from "react";
import { PROFILE } from "../data/portfolioData";

export function Navbar() {
  const [iconError, setIconError] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#131522]/85 backdrop-blur-md border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#accueil" className="flex items-center space-x-2.5 font-mono font-bold text-white">
          {!iconError && PROFILE.logoIconUrl ? (
            <img
              src={PROFILE.logoIconUrl}
              alt={`Icône ${PROFILE.brand}`}
              onError={() => setIconError(true)}
              className="w-7 h-7 rounded-md object-contain"
            />
          ) : (
            <span className="text-amber-400">&lt;</span>
          )}
          <span>{PROFILE.brand}</span>
          <span className="text-amber-400">/&gt;</span>
        </a>

        <nav className="hidden md:flex items-center space-x-7 text-sm text-slate-300">
          <a href="#accueil" className="hover:text-amber-400 transition-colors">Accueil</a>
          <a href="#apropos" className="hover:text-amber-400 transition-colors">À propos</a>
          <a href="#parcours" className="hover:text-amber-400 transition-colors">Parcours & Stack</a>
          <a href="#projets" className="hover:text-amber-400 transition-colors">Mes projets</a>
        </nav>

        <a
          href="#contact"
          className="btn btn-sm rounded-lg bg-amber-500 hover:bg-amber-400 border-0 text-[#131522] font-bold"
        >
          Contactez-moi
        </a>
      </div>
    </header>
  );
}