import CaseStudies from "@/components/sections/CaseStudies";
import Contact from "@/components/sections/Contact";
import Experience from "@/components/sections/Experience";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Nav from "@/components/sections/Nav";
import OpenSource from "@/components/sections/OpenSource";
import Skills from "@/components/sections/Skills";

export default function Page() {
  return (
    <>
      <Nav />
      <Hero />
      <Experience />
      <CaseStudies />
      <OpenSource />
      <Skills />
      <Contact />
      <Footer />
    </>
  );
}
