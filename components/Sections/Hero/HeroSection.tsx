"use client";

import { useScroll, motion, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useTheme } from "../../../context/ThemeContext";
import MobileLayout from "./layouts/Mobile/MobileLayout";
import DesktopLayout from "./layouts/Desktop/DesktopLayout";
import { HeroDictionary } from "@/utils/types";
import FloatingTechBackground from "@/components/FloatingTechBackground";

interface HeroSectionProps {
  dict: HeroDictionary;
  id: string
}

const HeroSection = ({ dict,id }: HeroSectionProps) => {
 
  
  const { isDarkMode }= useTheme();
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, -100]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

 
  return (
    <div
      className={`min-h-screen transition-all duration-500 ${
        isDarkMode ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900"
      }`}
    >
      {/* Hero Section */}
      <motion.section
        id={id.toLowerCase()}
        style={{ y: heroY }}
        className="min-h-screen flex items-center relative px-6 pt-10"
      >
        <div className="absolute inset-0 overflow-hidden">
          <FloatingTechBackground />
        </div>
        <div className="max-w-7xl mx-auto w-full z-10 mt-20">
          <MobileLayout scrollToSection={scrollToSection} dict={dict} />
          <DesktopLayout scrollToSection={scrollToSection} dict={dict} />
        </div>
        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <ArrowDown
            size={20}
            className={isDarkMode ? "text-gray-600" : "text-gray-400"}
          />
        </motion.div>
      </motion.section>
    </div>
  );
};

export default HeroSection;
