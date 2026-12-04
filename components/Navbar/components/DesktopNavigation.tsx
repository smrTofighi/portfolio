"use client";

import { motion } from 'framer-motion'
import { useTheme } from '../../../context/ThemeContext';
interface DesktopNavigationProps {
  scrollToSection: (sectionId: string) => void;
  navbar: string[];
}

const DesktopNavigation = ({scrollToSection, navbar}: DesktopNavigationProps) => {
    const {isDarkMode} = useTheme();
  return (
    <div className="hidden md:flex items-center gap-8 flex-none justify-center">
      {navbar.map((item) => (
        <motion.button
          key={item}
          whileHover={{ y: -2 }}
          onClick={() => scrollToSection(item.toLowerCase())}
          className={`text-sm uppercase tracking-wider transition-colors ${
            isDarkMode
              ? "text-gray-400 hover:text-primary-600"
              : "text-gray-600 hover:text-primary-600"
          }`}
        >
          {item}
        </motion.button>
      ))}
    </div>
  );
}

export default DesktopNavigation