import { useEffect, useState } from "react";
import { PROFILE } from "../data/portfolioData";

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => {
      setFading(true);
    }, 1200);

    const hideTimer = window.setTimeout(() => {
      setVisible(false);
    }, 1700);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] bg-[#050505] flex flex-col justify-center items-center transition-opacity duration-500 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-3 mb-7 animate-pulse px-4">
        {!logoError && PROFILE.logoUrl ? (
          <img
            src={PROFILE.logoUrl}
            alt="Logo CINEXYS"
            onError={() => setLogoError(true)}
            className="h-12 sm:h-14 w-auto object-contain"
          />
        ) : null}

        <h1 className="text-xl sm:text-3xl font-bold tracking-[0.28em] uppercase text-amber-400 font-mono text-center">
          ENOCK/SYNEXIS
        </h1>
      </div>

      {/* Ligne fine avec barre qui glisse */}
      <div className="w-36 sm:w-48 h-[1px] bg-zinc-800 relative overflow-hidden">
        <div className="absolute top-0 left-0 h-full w-1/3 bg-gradient-to-r from-amber-500 via-amber-200 to-amber-500 animate-preloader-sweep" />
      </div>
    </div>
  );
}