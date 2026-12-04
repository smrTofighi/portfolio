"use client";

import React from "react";
import { textVariants } from "../../../../../../utils/Helper";
import { motion } from "framer-motion";
import { useTheme } from "../../../../../../context/ThemeContext";

interface MobileJobTitleProps {
  title: string;
}

const MobileJobTitile = ({ title }: MobileJobTitleProps) => {
  const { isDarkMode } = useTheme();
  return (
    <motion.div
      variants={textVariants}
      className={`text-sm uppercase tracking-widest ${
        isDarkMode ? "text-gray-500" : "text-gray-600"
      } mb-4`}
    >
      {title}
    </motion.div>
  );
};

export default MobileJobTitile;
