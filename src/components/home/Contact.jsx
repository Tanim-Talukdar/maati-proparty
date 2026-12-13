
import {
  ArrowUpRight,
  MapPin,
  Mail,
  Phone,
  ExternalLink,
} from "lucide-react";

import site from "@/data/site.json";

function SocialIcon({ name }) {
  if (name === "Facebook") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.5 1.6-1.5h1.7V3.1c-.3 0-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.1H7v3.2h2.8V21h3.7Z" />
      </svg>
    );
  }

  if (name === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === "YouTube") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
      </svg>
    );
  }

  return null;
}

export default function Contact() {
  const socialLinks = [
    { name: "Facebook", url: site.socials?.facebook },
    { name: "Instagram", url: site.socials?.instagram },
    { name: "YouTube", url: site.socials?.youtube },
  ].filter((item) => item.url);

  return (
    <section id="contact" className="bg-[#F7F7F7] py-20 md:py-28">
      <div className="container-main">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">

          {/* Left: Main Contact Information */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#C9434B]">
              We'd Love to Hear From You
            </p>

            <h2 className="mt-5 text-5xl font-semibold leading-tight tracking-tight text-[#171717] md:text-7xl">
              Contact
              <span className="text-[#C9434B]"> Us.</span>
            </h2>

            <p className="mt-6 max-w-lg text-sm leading-8 text-neutral-500">
              Interested in our properties or have a question?
              Connect with Maati Properties. Our team is ready to
              help you find your next space.
            </p>

            {/* Highlighted Contact Details */}
            <div className="mt-12 space-y-4">

              {/* Phone */}
              <a
                href={`tel:${site.phone}`}
                className="group flex items-center gap-5 border-l-4 border-[#C9434B] bg-white p-5 transition duration-300 hover:shadow-md md:p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#C9434B] text-white">
                  <Phone size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-neutral-400">
                    Call Us Directly
                  </p>

                  <p className="mt-2 break-all text-lg font-bold text-[#171717] transition group-hover:text-[#C9434B] md:text-xl">
                    {site.phone}
                  </p>
                </div>

                <ArrowUpRight className="shrink-0 text-[#C9434B]" size={21} />
              </a>

              {/* Email */}
              <a
                href={`mailto:${site.email}`}
                className="group flex items-center gap-5 border-l-4 border-[#C9434B] bg-white p-5 transition duration-300 hover:shadow-md md:p-6"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#C9434B] text-white">
                  <Mail size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-neutral-400">
                    Email Address
                  </p>

                  <p className="mt-2 break-all text-base font-bold text-[#171717] transition group-hover:text-[#C9434B] md:text-lg">
                    {site.email}
                  </p>
                </div>

                <ArrowUpRight className="shrink-0 text-[#C9434B]" size={21} />
              </a>

              {/* Location */}
              <div className="flex items-center gap-5 border-l-4 border-[#C9434B] bg-white p-5 md:p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#C9434B] text-white">
                  <MapPin size={21} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold uppercase tracking-[0.15em] text-neutral-400">
                    Visit Our Office
                  </p>

                  <p className="mt-2 text-base font-bold leading-6 text-[#171717]">
                    {site.location}
                  </p>

                  {site.mapUrl && (
                    <a
                      href={site.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#C9434B] transition hover:text-[#A92F38]"
                    >
                      Get Directions
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-12 border-t border-neutral-200 pt-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-neutral-500">
                Follow Maati Properties
              </p>

              <div className="mt-5 flex items-center gap-3">
                {socialLinks.map((item) => (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit Maati Properties on ${item.name}`}
                    title={item.name}
                    className="flex h-12 w-12 items-center justify-center border border-[#C9434B] bg-[#C9434B] text-white transition-all duration-300 hover:bg-white hover:text-[#C9434B]"
                  >
                    <SocialIcon name={item.name} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Contact Actions */}
          <div className="flex flex-col justify-between bg-white p-8 shadow-sm md:p-12">

            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#C9434B]">
                Start a Conversation
              </span>

              <h3 className="mt-5 text-3xl font-semibold leading-tight text-[#171717] md:text-4xl">
                How can we help you?
              </h3>

              <p className="mt-5 text-sm leading-8 text-neutral-500">
                Have questions about our properties, studio apartments,
                or investment opportunities? Get in touch with our team.
              </p>

              {/* Primary Action */}
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent(
                  "Property Inquiry - Maati Properties"
                )}`}
                className="mt-10 flex w-full items-center justify-between bg-[#C9434B] px-6 py-5 text-sm font-bold text-white transition hover:bg-[#A92F38]"
              >
                Send Us an Email
                <ArrowUpRight size={21} />
              </a>

              <a
                href={`tel:${site.phone}`}
                className="mt-4 flex w-full items-center justify-between border border-neutral-200 px-6 py-5 text-sm font-bold text-[#171717] transition hover:border-[#C9434B] hover:text-[#C9434B]"
              >
                Call Our Team
                <Phone size={19} />
              </a>

              {site.mapUrl && (
                <a
                  href={site.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 flex w-full items-center justify-between border border-neutral-200 px-6 py-5 text-sm font-bold text-[#171717] transition hover:border-[#C9434B] hover:text-[#C9434B]"
                >
                  Find Us on Google Maps
                  <MapPin size={19} />
                </a>
              )}
            </div>

            <div className="mt-12 border-t border-neutral-100 pt-7">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-neutral-400">
                MAATI PROPERTIES
              </p>

              <p className="mt-2 text-sm text-neutral-500">
                Building Spaces. Creating Legacies.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
