
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ProjectGallery from "@/components/projects/ProjectGallery";

import projects from "@/data/projects";

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project Not Found | Maati Properties" };
  }

  return {
    title: `${project.name} | Maati Properties`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  return (
    <>
      <Navbar />

      <main className="bg-white pb-24 pt-28">
        <div className="container-main">

          {/* Back link */}
          <Link
            href="/#projects"
            className="mb-8 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#C9434B]"
          >
            <ArrowLeft size={17} />
            Back to Projects
          </Link>

          {/* Project title */}
          <div className="mb-9">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="bg-[#C9434B] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white">
                {project.status}
              </span>

              <span className="text-xs uppercase tracking-wider text-gray-500">
                {project.category}
              </span>
            </div>

            <h1 className="text-3xl font-bold text-[#171717] md:text-5xl">
              {project.name}
            </h1>

            <p className="mt-3 flex items-center gap-2 text-sm text-gray-500">
              <MapPin size={17} />
              {project.location}
            </p>
          </div>

          {/* Combined cover and gallery */}
          <ProjectGallery
            images={project.gallery || []}
            coverImage={project.coverImage}
            name={project.name}
          />

          {/* Description and details */}
          <section className="mt-20 grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_0.6fr]">

            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#C9434B]">
                About The Project
              </p>

              <h2 className="max-w-2xl text-3xl font-bold leading-tight text-[#171717] md:text-4xl">
                Designed for modern living.
              </h2>

              <p className="mt-6 max-w-3xl whitespace-pre-line text-base leading-8 text-gray-600">
                {project.description}
              </p>
            </div>

            <div className="h-fit border border-gray-200 p-7">
              <h3 className="mb-6 text-lg font-bold text-[#171717]">
                Project Information
              </h3>

              <div className="space-y-5">
                {[
                  ["Project Name", project.name],
                  ["Location", project.location],
                  ["Category", project.category],
                  ["Status", project.status],
                  ["Size", project.size],
                ]
                  .filter((item) => item[1])
                  .map(([label, value]) => (
                    <div
                      key={label}
                      className="border-b border-gray-100 pb-4 last:border-0"
                    >
                      <p className="text-xs uppercase tracking-wider text-gray-400">
                        {label}
                      </p>

                      <p className="mt-2 font-semibold text-[#171717]">
                        {value}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </section>

          <div className="mt-16 border-t border-gray-200 pt-8">
            <Link
              href="/#projects"
              className="text-sm font-semibold text-[#171717] transition hover:text-[#C9434B]"
            >
              Explore More Projects →
            </Link>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
