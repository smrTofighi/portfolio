"use client";

import React from "react";
import { itemVariants } from "../../../../../../utils/Helper";
import { useTheme } from "../../../../../../context/ThemeContext";
import { motion } from "framer-motion";

interface MobileIntroTextProps {
  intro: string;
}

const MobileIntroText = ({ intro }: MobileIntroTextProps) => {
  const { isDarkMode } = useTheme();
  return (
    <motion.p
      variants={itemVariants}
      className={`text-base md:text-lg ${
        isDarkMode ? "text-gray-400" : "text-gray-600"
      } mb-8 max-w-xl mx-auto font-light leading-relaxed`}
    >
      {intro}
    </motion.p>
  );
};

export default MobileIntroText;
