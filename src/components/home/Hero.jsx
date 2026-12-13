
import site from "@/data/site.json";

export default function Hero() {
  return (
    <section className="w-full overflow-hidden bg-[#F7F6F3] pt-20 md:pt-24">
      <div className="w-full overflow-x-auto md:overflow-hidden">
        <img
          src={site.heroImage}
          alt="Maati Properties - 20 Years"
          fetchPriority="high"
          loading="eager"
          className="block h-auto w-full min-w-[700px] md:min-w-0"
        />
      </div>
    </section>
  );
}
