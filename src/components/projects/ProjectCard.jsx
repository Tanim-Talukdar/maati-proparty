
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

export default function ProjectCard({ project, index }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
        <img
          src={project.coverImage}
          alt={project.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />

        <span className="absolute left-5 top-5 bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-[#C9434B]">
          {project.status}
        </span>

        <div className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center bg-[#C9434B] text-white transition group-hover:bg-black">
          <ArrowUpRight size={22} />
        </div>
      </div>

      <div className="flex items-start justify-between gap-4 py-6">
        <div className="min-w-0">

          <h3 className="mt-2 text-xl font-semibold tracking-tight md:text-2xl">
            {project.name}
          </h3>

          <p className="mt-3 flex items-center gap-2 text-sm text-neutral-500">
            <MapPin size={15} className="shrink-0" />
            {project.location}
          </p>

          {project.size && (
            <p className="mt-2 text-sm text-neutral-500">
              {project.size}
            </p>
          )}
        </div>

        <span className="mt-6 shrink-0 text-xs font-medium text-neutral-500">
          {project.category}
        </span>
      </div>
    </Link>
  );
}
