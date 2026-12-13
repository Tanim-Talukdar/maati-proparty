
import site from "@/data/site.json";

export default function Hero() {
  return (
    <section className="w-full overflow-hidden bg-[#F7F6F3] pt-20 md:pt-24">
      <div className="w-full">
        <img
          src={site.heroImage}
          alt="Maati Properties - 20 Years"
          fetchPriority="high"
          loading="eager"
          className="block h-[200px] w-full object-fill sm:h-[360px] md:h-auto"
        />
      </div>
    </section>
  );
}
