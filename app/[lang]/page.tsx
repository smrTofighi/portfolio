import AboutSection from "@/components/Sections/AboutSection";
import ContactSection from "@/components/Sections/ContactSection";
import HeroSection from "@/components/Sections/Hero/HeroSection";
import ProjectsSection from "@/components/Sections/Projects/ProjectsSection";
import SkillsSection from "@/components/Sections/Skills/SkillsSection";
import { getDictionary } from "@/dictionaries/GetDictionary";

export default async function Home({ params }: { params: Promise<{ lang: "en" | "fa" }> }) {
 const { lang } = await params;
  const dict = await getDictionary(lang);
  return (
    <div className="">
      <HeroSection dict={dict.hero} id={dict.navbar[0]} />
      <SkillsSection dict={dict.skills} id={dict.navbar[2]} />
      <ProjectsSection dict={dict} id={dict.navbar[1]} />
      <AboutSection dict={dict.about} id={dict.navbar[3]} />
      <ContactSection dict={dict.contact} id={dict.navbar[4]} />
    </div>
  );
}
