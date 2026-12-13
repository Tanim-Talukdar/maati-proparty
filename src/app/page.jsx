import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import Projects from "@/components/home/Projects";
import About from "@/components/home/About";
import Contact from "../components/home/Contact";
import MapSection from "@/components/home/MapSection";

export const metadata = {
  title: "Maati Properties | Building Spaces, Creating Legacies",
  description:
    "Explore thoughtfully designed residential developments by Maati Properties in Dhaka, Bangladesh.",
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Contact />
        <MapSection />
      </main>
      <Footer />
    </>
  );
}