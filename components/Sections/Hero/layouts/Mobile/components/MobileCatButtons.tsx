"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "../../../../../../context/ThemeContext";
import { itemVariants } from "../../../../../../utils/Helper";

interface MobileCatButtonsProps {
  scrollToSection: (sectionId: string) => void;
  btnWork: string;
  btnContact: string;
}

const MobileCatButtons = ({
  scrollToSection,
  btnWork,
  btnContact,
}: MobileCatButtonsProps) => {
  const { isDarkMode } = useTheme();
  return (
    <motion.div
      variants={itemVariants}
      className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
    >
      <motion.button
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => scrollToSection("work")}
        className="bg-purple-500 hover:bg-purple-600 text-white px-8 py-3 rounded-full text-sm uppercase tracking-wider font-medium transition-all duration-300"
      >
        {btnWork}
      </motion.button>
      <motion.button
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => scrollToSection("contact")}
        className={`border ${
          isDarkMode
            ? "border-gray-700 hover:border-gray-600 text-gray-300"
            : "border-gray-300 hover:border-gray-400 text-gray-700"
        } px-8 py-3 rounded-full text-sm uppercase tracking-wider font-medium transition-all duration-300`}
      >
        {btnContact}
      </motion.button>
    </motion.div>
  );
};

export default MobileCatButtons;
