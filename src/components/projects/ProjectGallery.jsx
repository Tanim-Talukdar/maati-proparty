
"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Expand,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

export default function ProjectGallery({
  images = [],
  coverImage,
  name,
}) {
  const [showAll, setShowAll] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const allImages = [
    ...new Set([coverImage, ...images].filter(Boolean)),
  ];

  const visibleImages = showAll
    ? allImages
    : allImages.slice(0, 5);

  const closePreview = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showPrevious = useCallback((event) => {
    event?.stopPropagation();

    setSelectedIndex((prev) =>
      prev === 0 ? allImages.length - 1 : prev - 1
    );
  }, [allImages.length]);

  const showNext = useCallback((event) => {
    event?.stopPropagation();

    setSelectedIndex((prev) =>
      prev === allImages.length - 1 ? 0 : prev + 1
    );
  }, [allImages.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") closePreview();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    }

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedIndex, closePreview, showPrevious, showNext]);

  return (
    <section>
      {/* Image Grid */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-4 md:grid-rows-2">
        {visibleImages.map((image, index) => (
          <button
            key={image}
            type="button"
            onClick={() => setSelectedIndex(index)}
            aria-label={`View ${name} image ${index + 1}`}
            className={`
              group relative overflow-hidden bg-gray-100 text-left
              ${index === 0
                ? "aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto"
                : "aspect-[4/3]"
              }
            `}
          >
            <img
              src={image}
              alt={`${name} - image ${index + 1}`}
              loading={index === 0 ? "eager" : "lazy"}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/0 transition group-hover:bg-black/15" />

            <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/85 text-[#171717] opacity-0 backdrop-blur-md transition group-hover:opacity-100">
              <Expand size={16} />
            </div>

            {index === 0 && (
              <span className="absolute bottom-4 left-4 bg-white/90 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#171717] backdrop-blur-md">
                Main View
              </span>
            )}

            {!showAll && index === 4 && allImages.length > 5 && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-white">
                <span className="text-center">
                  <span className="block text-3xl font-bold">
                    +{allImages.length - 5}
                  </span>
                  <span className="mt-1 block text-xs uppercase tracking-widest">
                    More Images
                  </span>
                </span>
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Show More / Less */}
      {allImages.length > 5 && (
        <div className="mt-7 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="border border-[#171717]/20 px-8 py-3 text-sm font-semibold text-[#171717] transition hover:border-[#C9434B] hover:bg-[#C9434B] hover:text-white"
          >
            {showAll ? "Show Less" : "Show All Photos"}
          </button>
        </div>
      )}

      {/* Image Preview */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4"
          onClick={closePreview}
          role="dialog"
          aria-modal="true"
          aria-label={`${name} photo gallery`}
        >
          {/* Close */}
          <button
            type="button"
            onClick={closePreview}
            aria-label="Close image preview"
            className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <X size={23} />
          </button>

          {/* Previous */}
          {allImages.length > 1 && (
            <button
              type="button"
              onClick={showPrevious}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-[#C9434B] md:left-8 md:h-14 md:w-14"
            >
              <ChevronLeft size={28} />
            </button>
          )}

          {/* Image */}
          <img
            src={allImages[selectedIndex]}
            alt={`${name} preview ${selectedIndex + 1}`}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[85vh] max-w-[85%] object-contain"
          />

          {/* Next */}
          {allImages.length > 1 && (
            <button
              type="button"
              onClick={showNext}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-[#C9434B] md:right-8 md:h-14 md:w-14"
            >
              <ChevronRight size={28} />
            </button>
          )}

          {/* Counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-sm font-medium tracking-widest text-white">
            {selectedIndex + 1} / {allImages.length}
          </div>
        </div>
      )}
    </section>
  );
}
