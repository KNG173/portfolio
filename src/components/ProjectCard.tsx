import { FolderGit2, ArrowUpRight } from "lucide-react";
import { type Project } from "../data/projects";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const isInProgress = project.status === "En cours de réalisation";

  return (
    <article className="glass-card rounded-2xl p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <span
            className={`badge badge-sm font-mono ${
              isInProgress ? "badge-warning badge-outline" : "badge-info badge-outline"
            }`}
          >
            {project.status}
          </span>
          <FolderGit2 className="w-4 h-4 text-slate-400" />
        </div>

        <h3 className="text-xl font-extrabold text-white mb-2">{project.title}</h3>
        <p className="text-sm text-slate-300 leading-relaxed mb-5">
          {project.summary}
        </p>
      </div>

      <div>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.stack.map((item) => (
            <span
              key={item}
              className="badge badge-ghost bg-[#060913] border border-white/10 font-mono text-[11px] text-slate-300"
            >
              {item}
            </span>
          ))}
        </div>

        <button
          type="button"
          className="btn btn-sm w-full rounded-xl bg-blue-500/15 hover:bg-blue-500 border-blue-500/35 text-blue-300 hover:text-white"
        >
          <span>Aperçu du projet</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </article>
  );
}