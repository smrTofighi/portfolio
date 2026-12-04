"use client";

import React from "react";
import { itemVariants } from "../../../../../../utils/Helper";
import { motion } from "framer-motion";
import { useTheme } from "../../../../../../context/ThemeContext";

interface MobileHeroTitleProps {
  title1: string;
  title2: string;
  title3: string;
}

const MobileHeroTitle = ({ title1, title2, title3 }: MobileHeroTitleProps) => {
  const { isDarkMode } = useTheme();
  return (
    <motion.h1
      variants={itemVariants}
      className="text-3xl md:text-5xl font-light mb-6 leading-tight"
    >
      <span className={`${isDarkMode ? "text-white" : "text-gray-900"}`}>
        {title1}
      </span>
      <br />
      <span className="text-purple-500 font-medium ms-2">{title2}</span>
      <br />
      <span className={`${isDarkMode ? "text-white" : "text-gray-900"}`}>
        {title3}
      </span>
    </motion.h1>
  );
};

export default MobileHeroTitle;
