import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import Skills from "@/components/home/Skills";
import ProjectsPreview from "@/components/home/ProjectsPreview";
import ContactCTA from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <Skills />
      <ProjectsPreview />
      <ContactCTA />
    </>
  );
}
