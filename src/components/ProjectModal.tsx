import { useEffect, useState } from "react";
import { Film, Image as ImageIcon, Play, X } from "lucide-react";
import { type ProjectItem } from "../data/portfolioData";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

type MediaItem = {
  type: "video" | "image";
  src: string;
};

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project]);

  if (!project) return null;

  const mediaList: MediaItem[] = [
    ...(project.videos ?? []).map((src) => ({ type: "video" as const, src })),
    ...(project.images ?? []).map((src) => ({ type: "image" as const, src })),
  ];

  const currentMedia = mediaList[activeIndex];

  return (
    <dialog open className="modal modal-open bg-black/80 backdrop-blur-sm">
      <div className="modal-box bg-[#181B2A] border border-white/15 text-slate-100 rounded-2xl max-w-3xl">
        <button
          type="button"
          onClick={onClose}
          className="btn btn-sm btn-circle bg-[#131522] border-white/10 text-slate-300 absolute right-4 top-4"
          aria-label="Fermer la fenêtre"
        >
          <X className="w-4 h-4" />
        </button>

        <span className="badge badge-warning badge-outline font-mono text-xs mb-2">
          {project.status}
        </span>

        <h3 className="text-2xl font-extrabold text-white">{project.title}</h3>
        <p className="text-xs font-mono text-amber-400 mt-1 mb-4">
          {project.subtitle}
        </p>

        <div className="mb-3 rounded-xl overflow-hidden border border-white/10 bg-[#131522]">
          {currentMedia ? (
            currentMedia.type === "video" ? (
              <video
                key={currentMedia.src}
                src={currentMedia.src}
                controls
                className="w-full max-h-80 object-contain bg-black"
              />
            ) : (
              <img
                src={currentMedia.src}
                alt={`Aperçu ${activeIndex + 1} de ${project.title}`}
                className="w-full max-h-80 object-contain bg-black"
              />
            )
          ) : (
            <div className="p-8 flex flex-col items-center justify-center text-center text-slate-400 space-y-2">
              <div className="flex items-center gap-2 text-amber-400/80">
                <ImageIcon className="w-4 h-4" />
                <Film className="w-4 h-4" />
              </div>
              <p className="text-xs font-mono">
                Capture ou vidéo de démonstration en préparation pour {project.title}
              </p>
            </div>
          )}
        </div>

        {mediaList.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
            {mediaList.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-3 py-1.5 rounded-lg border text-xs font-mono inline-flex items-center gap-1.5 shrink-0 transition-colors ${
                  idx === activeIndex
                    ? "bg-amber-500 text-[#131522] border-amber-400 font-bold"
                    : "bg-[#131522] text-slate-300 border-white/10 hover:border-amber-400/40"
                }`}
              >
                {item.type === "video" ? (
                  <>
                    <Play className="w-3 h-3" />
                    <span>Vidéo {idx + 1}</span>
                  </>
                ) : (
                  <>
                    <ImageIcon className="w-3 h-3" />
                    <span>Aperçu {idx + 1}</span>
                  </>
                )}
              </button>
            ))}
          </div>
        )}

        <p className="text-sm text-slate-300 leading-relaxed mb-5">
          {project.details}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-lg bg-[#131522] border border-white/10 font-mono text-xs text-slate-200"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="modal-action">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-sm rounded-xl bg-amber-500 hover:bg-amber-400 border-0 text-[#131522] font-bold"
          >
            Fermer
          </button>
        </div>
      </div>
    </dialog>
  );
}