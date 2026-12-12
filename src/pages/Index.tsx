import Layout from "@/components/portfolio/Layout";
import HeroSection, { HeroSky } from "@/components/portfolio/sections/HeroSection";
import ClientsSection from "@/components/portfolio/sections/ClientsSection";
import ProjectsSection from "@/components/portfolio/sections/ProjectsSection";
import TestimonialsSection from "@/components/portfolio/sections/TestimonialsSection";
import AboutSection from "@/components/portfolio/sections/AboutSection";
import ServicesSection from "@/components/portfolio/sections/ServicesSection";
import ExperienceSection from "@/components/portfolio/sections/ExperienceSection";
import SkillsSection from "@/components/portfolio/sections/SkillsSection";
import ContactSection from "@/components/portfolio/sections/ContactSection";

/** Real sites come right after the hero; the rest follows the navbar's order. */
const Index = () => (
  <Layout>
    <div className="relative isolate overflow-hidden">
      <HeroSky />
      <HeroSection />
      <ClientsSection />
    </div>
    <ProjectsSection />
    <TestimonialsSection />
    <AboutSection />
    <ServicesSection />
    <ExperienceSection />
    <SkillsSection />
    <ContactSection />
  </Layout>
);

export default Index;
