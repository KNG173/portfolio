import { GraduationCap, Wrench, Languages } from "lucide-react";
import { EDUCATION, SKILLS } from "../data/portfolioData";

export function ExperienceAndSkills() {
  return (
    <section id="parcours" className="py-16 lg:py-24 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-2">
            Parcours & Compétences
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            Formation à l'UPN et stack technique
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Colonne gauche : Parcours académique */}
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center space-x-2.5 text-white font-bold text-lg mb-2">
              <GraduationCap className="w-5 h-5 text-amber-400" />
              <h3>Parcours universitaire & scolaire</h3>
            </div>

            <div className="space-y-4">
              {EDUCATION.map((item) => (
                <div
                  key={`${item.period}-${item.degree}`}
                  className="rounded-2xl bg-[#181B2A] border border-white/10 p-5"
                >
                  <span className="inline-block text-xs font-mono text-amber-400 mb-1">
                    {item.period}
                  </span>
                  <h4 className="text-base font-bold text-white">
                    {item.degree}
                  </h4>
                  <p className="text-xs text-slate-400 mb-3">{item.school}</p>

                  <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start space-x-2">
                        <span className="text-amber-400 font-bold">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Colonne droite : Compétences techniques & Langues */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl bg-[#181B2A] border border-white/10 p-6">
              <div className="flex items-center space-x-2.5 text-white font-bold text-lg mb-4">
                <Wrench className="w-5 h-5 text-amber-400" />
                <h3>Compétences techniques</h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {SKILLS.map((skill) => (
                  <div
                    key={skill.name}
                    className="rounded-xl bg-[#131522] border border-white/10 px-3.5 py-3 text-center hover:border-amber-400/40 transition-colors"
                  >
                    <span className={`font-mono text-xs sm:text-sm font-bold ${skill.color}`}>
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-[#181B2A] border border-white/10 p-6">
              <div className="flex items-center space-x-2.5 text-white font-bold text-lg mb-3">
                <Languages className="w-5 h-5 text-amber-400" />
                <h3>Langues</h3>
              </div>

              <div className="flex flex-wrap gap-2 text-xs">
                <span className="badge badge-outline border-white/20 text-slate-200 py-3 px-3.5">
                  Français : Courant
                </span>
                <span className="badge badge-outline border-white/20 text-slate-200 py-3 px-3.5">
                  Lingala : Courant
                </span>
                <span className="badge badge-outline border-white/20 text-slate-200 py-3 px-3.5">
                  Anglais : Intermédiaire
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}