"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";
import NavbarLogo from "./components/NavbarLogo";
import MobileMenu from "./components/MobileMenu";
import MobileMenuButton from "./components/MobileMenuButton";
import DesktopNavigation from "./components/DesktopNavigation";
import LanguageModeButton from "./components/LanguageModeButton";
import ThemeModeButton from "./components/ThemeModeButton";
// import ThemeToggleButton from "./components/ThemeToggleButton"; // اگر دکمه تم داری اینجا ایمپورت کن

interface NavbarProps {
  navbar: string[]; // (پیشنهاد: بعدا این را به تایپ دیکشنری تغییر بده)
}

const Navbar = ({ navbar }: NavbarProps) => {
  const { isDarkMode } = useTheme();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <motion.nav
      style={{ opacity: 1 }}
      className={`fixed top-0 w-full z-50 px-6 py-3 ${
        isDarkMode ? "bg-gray-950/80" : "bg-gray-50/80"
      } backdrop-blur-md border-b ${
        isDarkMode ? "border-gray-800" : "border-gray-200"
      }`}
    >
      
      <div className="max-w-7xl mx-auto flex items-center justify-between w-full h-10">
       
       
          <NavbarLogo />
      
        
          <DesktopNavigation
            scrollToSection={scrollToSection}
            navbar={navbar}
          />
       

        {/* ۳. بخش سوم (پایان): دکمه زبان، دکمه تم و دکمه منوی موبایل */}
        <div className="flex-1 flex items-center justify-end gap-2 sm:gap-4">
          <LanguageModeButton />

          <ThemeModeButton />

          {/* دکمه منوی همبرگری فقط در موبایل نشان داده می‌شود */}
          
            <MobileMenuButton
              isMenuOpen={isMenuOpen}
              setIsMenuOpen={setIsMenuOpen}
            />
        
        </div>
      </div>

      {/* منوی بازشونده موبایل */}
      <MobileMenu
        isMenuOpen={isMenuOpen}
        scrollToSection={scrollToSection}
        navbar={navbar}
      />
    </motion.nav>
  );
};

export default Navbar;
