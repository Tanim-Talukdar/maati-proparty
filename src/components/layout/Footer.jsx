import Link from "next/link";
import { ArrowUpRight, MapPin, Mail, Phone } from "lucide-react";
import site from "@/data/site.json";

export default function Footer() {
  return (
    <footer className="bg-[#171717] text-white">
      <div className="container-main py-20">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-black tracking-tight">
              <span className="text-[#C9434B]">MAATI</span> PROPERTIES
            </h2>

            <p className="mt-6 max-w-md text-sm leading-7 text-white/60">
              {site.tagline} Discover thoughtfully designed spaces built
              for modern living.
            </p>

            <a
              href="mailto:info@maatiproperties.com"
              className="mt-8 inline-flex items-center gap-3 bg-[#C9434B] px-6 py-4 text-sm font-bold transition hover:bg-[#a92f38]"
            >
              Start a Conversation <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-[#C9434B]">
                Explore
              </h3>

              <div className="flex flex-col gap-4 text-sm text-white/70">
                <Link href="/">Home</Link>
                <Link href="/#about">About Us</Link>
                <Link href="/#projects">Our Projects</Link>
                <Link href="/#contact">Contact</Link>
              </div>
            </div>

            <div>
              <h3 className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-[#C9434B]">
                Contact
              </h3>

              <div className="flex flex-col gap-5 text-sm text-white/70">
                <p className="flex gap-3">
                  <MapPin size={18} className="shrink-0 text-[#C9434B]" />
                  {site.location}
                </p>

                <a href={`mailto:${site.email}`} className="flex gap-3">
                  <Mail size={18} className="shrink-0 text-[#C9434B]" />
                  {site.email}
                </a>

                <a href={`tel:${site.phone}`} className="flex gap-3">
                  <Phone size={18} className="shrink-0 text-[#C9434B]" />
                  {site.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-white/15 pt-7 text-xs text-white/40 sm:flex-row">
          <p>© 2026 Maati Properties. All rights reserved.</p>
          <p>Designed with purpose. Built with care.</p>
        </div>
      </div>
    </footer>
  );
}