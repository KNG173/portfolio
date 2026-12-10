import { useState } from "react";
import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { PROJECTS, type ProjectItem } from "../data/portfolioData";
import { ProjectModal } from "./ProjectModal";

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projets" className="py-16 lg:py-24 border-t border-white/10 bg-[#0D0F1A]/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-amber-400 mb-2">
            Réalisations & Projets en cours
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            Mes projets
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-2 max-w-2xl">
            Une présentation honnête de ce que je développe et conçois :{" "}
            <strong className="text-white">Inventra</strong>,{" "}
            <strong className="text-white">Lectio</strong>,{" "}
            <strong className="text-white">ScolarTrack</strong> et{" "}
            <strong className="text-white">Biz Luxury</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="cursor-pointer rounded-2xl bg-[#181B2A] border border-white/10 p-6 flex flex-col justify-between hover:border-amber-400/50 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`badge badge-sm font-mono ${
                      project.status === "En cours de réalisation"
                        ? "badge-warning badge-outline"
                        : "badge-info badge-outline"
                    }`}
                  >
                    {project.status}
                  </span>
                  <FolderGit2 className="w-4 h-4 text-slate-400" />
                </div>

                <h3 className="text-xl font-extrabold text-white">
                  {project.title}
                </h3>
                <p className="text-xs font-mono text-amber-400 mt-0.5 mb-3">
                  {project.subtitle}
                </p>
                <p className="text-sm text-slate-300 leading-relaxed mb-5">
                  {project.description}
                </p>
              </div>

              <div>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-lg bg-[#131522] border border-white/10 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                  className="btn btn-sm w-full rounded-xl bg-[#131522] hover:bg-amber-500 border-white/15 hover:border-amber-500 text-slate-200 hover:text-[#131522] font-bold"
                >
                  <span>Voir les détails</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}