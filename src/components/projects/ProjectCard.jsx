
import Link from "next/link";
import { ArrowUpRight, MapPin, Ruler } from "lucide-react";

export default function ProjectCard({ project, index }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block border border-neutral-200 bg-white transition-all duration-300 hover:border-[#C9434B]"
    >
      {/* Image */}
      <div className="relative w-full overflow-hidden bg-[#F7F6F3]">
        <img
          src={project.coverImage}
          alt={project.name}
          loading="lazy"
          className="block h-auto w-full"
        />

        {project.status && (
          <span className="absolute left-4 top-4 bg-[#C9434B] px-4 py-2 text-[10px] font-semibold uppercase tracking-widest text-white">
            {project.status}
          </span>
        )}

        <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center bg-white text-[#C9434B] transition-colors duration-300 group-hover:bg-[#C9434B] group-hover:text-white">
          <ArrowUpRight size={20} />
        </span>
      </div>

      {/* Project Information */}
      <div className="p-6 bg-[#1b1717] ">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#C9434B]">
            {project.category}
          </span>

          <span className="text-xs text-neutral-400">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white transition-colors duration-300 group-hover:text-[#C9434B]">
          {project.name}
        </h3>

        <div className="mt-5 space-y-3 border-t border-neutral-200 pt-5">
          <p className="flex items-center gap-3 text-sm text-neutral-300">
            <MapPin size={16} className="shrink-0 text-[#C9434B]" />
            {project.location}
          </p>

          {project.size && (
            <p className="flex items-center gap-3 text-sm text-neutral-300">
              <Ruler size={16} className="shrink-0 text-[#C9434B]" />
              {project.size}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
