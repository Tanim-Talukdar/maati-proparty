
import projects from "@/data/projects";
import ProjectCard from "@/components/projects/ProjectCard";

export default function Projects() {
  return (
    <section id="projects" className="bg-[#F7F6F3] py-24 md:py-32">
      <div className="container-main">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>


            <h2 className="mt-4 text-4xl font-semibold tracking-tight md:text-6xl">
              <span className="text-[#C9434B]">Projects.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-neutral-500">
            Discover thoughtfully designed developments that reflect
            our commitment to quality, comfort and modern architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
