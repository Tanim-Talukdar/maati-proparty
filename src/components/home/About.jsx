
"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import about from "@/data/about.json";

function Accordion({ title, children, defaultOpen = false }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-t border-neutral-200">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
      >
        <span className="text-lg font-semibold text-[#171717]">
          {title}
        </span>

        <ChevronDown
          size={21}
          className={`shrink-0 text-[#C9434B] transition-transform duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <div
        className={`grid transition-all duration-300 ${
          isOpen ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="bg-[#e4e4e4] py-20 md:py-28">
      <div className="container-main">

        {/* Header */}
        <div className="flex flex-col justify-between gap-7 border-b border-neutral-200 pb-10 md:flex-row md:items-center">
          <h2 className="text-5xl font-semibold tracking-tight text-[#171717] md:text-7xl">
            About Us<span className="text-[#C9434B]">.</span>
          </h2>

          <a
            href="https://www.rehab-bd.org/member-details/1550"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-3 border border-[#C9434B] px-6 py-4 text-sm font-semibold text-[#C9434B] transition-all duration-300 hover:bg-[#C9434B] hover:text-white"
          >
            View Official REHAB Membership
            <span aria-hidden="true">↗</span>
          </a>
        </div>

        {/* Banner and Establishment */}
        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.5fr_0.5fr] lg:gap-16">
          <div className="overflow-hidden bg-[#FAF8F6]">
            <img
              src={about.image}
              alt="Maati Properties"
              className="block h-auto w-full"
              loading="lazy"
            />
          </div>

          <div className="lg:pl-4">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-400">
              Our Beginning
            </p>

            <h3 className="mt-5 text-7xl font-semibold tracking-tighter text-[#C9434B] md:text-8xl">
              {about.founded}
            </h3>

            <div className="mt-6 h-px w-16 bg-[#C9434B]" />

            <p className="mt-6 text-lg font-medium leading-8 text-[#171717]">
              Established in Bangladesh
            </p>

            <p className="mt-3 text-sm leading-7 text-neutral-500">
              Founded by Shamim Ahmed, Maati Properties began its journey
              with a vision to create distinctive living spaces.
            </p>
          </div>
        </div>

        {/* Our Journey */}
        <div className="mt-20">

          {/* Desktop */}
          <div className="hidden gap-9 md:grid md:grid-cols-2 lg:grid-cols-3">
            {about.sections.map((item, index) => (
              <article
                key={item.title}
                className="border-t border-neutral-200 pt-6"
              >
                <span className="text-sm font-medium text-[#C9434B]">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <h4 className="mt-4 text-xl font-semibold text-[#171717]">
                  {item.title}
                </h4>

                <p className="mt-3 text-sm leading-7 text-neutral-500">
                  {item.content}
                </p>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#C9434B] transition-colors hover:text-[#A92F38]"
                  >
                    {item.linkText}
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </article>
            ))}
          </div>

          {/* Mobile */}
          <div className="md:hidden">
            {about.sections.map((item, index) => (
              <Accordion
                key={item.title}
                title={`${String(index + 1).padStart(2, "0")} — ${item.title}`}
                defaultOpen={index === 0}
              >
                <p className="text-sm leading-7 text-neutral-500">
                  {item.content}
                </p>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#C9434B]"
                  >
                    {item.linkText}
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </Accordion>
            ))}
          </div>
        </div>

        {/* Leadership & Philosophy */}
        <div className="mt-20 border-t border-neutral-200 pt-10">

          {/* Desktop */}
          <div className="hidden gap-12 md:grid md:grid-cols-2 md:gap-16">

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9434B]">
                {about.leadership.eyebrow}
              </p>

              <h3 className="mt-4 text-3xl font-semibold tracking-tight text-[#171717]">
                {about.leadership.title}
              </h3>

              <div className="mt-5 space-y-3 text-sm leading-7 text-neutral-600">
                {about.leadership.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="border-l border-neutral-200 pl-12">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9434B]">
                {about.philosophy.eyebrow}
              </p>

              <h3 className="mt-4 text-3xl font-semibold tracking-tight text-[#171717]">
                {about.philosophy.title}
              </h3>

              <div className="mt-5 space-y-3 text-sm leading-7 text-neutral-600">
                {about.philosophy.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile */}
          <div className="md:hidden">
            <Accordion title={about.leadership.title}>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#C9434B]">
                {about.leadership.eyebrow}
              </p>

              <div className="space-y-3 text-sm leading-7 text-neutral-600">
                {about.leadership.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </Accordion>

            <Accordion title={about.philosophy.title}>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#C9434B]">
                {about.philosophy.eyebrow}
              </p>

              <div className="space-y-3 text-sm leading-7 text-neutral-600">
                {about.philosophy.paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </Accordion>
          </div>

        </div>
      </div>
    </section>
  );
}
