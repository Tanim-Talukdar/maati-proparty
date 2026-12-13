
import { MapPin, ExternalLink } from "lucide-react";
import site from "@/data/site.json";

export default function MapSection() {
  return (
    <section id="location" className="bg-white py-24">
      <div className="container-main">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-brand">
              Find Us
            </p>

            <h2 className="text-3xl font-bold md:text-5xl">
              Our <span className="text-brand">Location.</span>
            </h2>

            <p className="mt-4 max-w-xl leading-7 text-gray-500">
              Visit Maati Properties at {site.location}. We would be happy
              to discuss your next home.
            </p>
          </div>

          <a
            href={site.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary w-fit gap-2"
          >
            Get Directions <ExternalLink size={17} />
          </a>
        </div>

        <div className="grid overflow-hidden border border-gray-200 md:grid-cols-[1fr_2fr]">
          <div className="flex flex-col justify-center bg-[#171717] p-8 text-white md:p-12">
            <MapPin size={32} className="mb-6 text-[#C9434B]" />

            <h3 className="text-2xl font-semibold">Maati Properties</h3>

            <p className="mt-4 leading-7 text-gray-300">
              {site.location}
            </p>

            <div className="mt-8 h-px bg-white/20" />

            <p className="mt-6 text-sm text-gray-400">
              {site.tagline}
            </p>
          </div>

          <div className="h-[350px] md:h-[450px]">
            <iframe
              title="Maati Properties Location"
              src={site.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
