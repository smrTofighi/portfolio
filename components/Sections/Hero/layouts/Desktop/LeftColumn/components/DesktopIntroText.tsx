"use client";

import React from "react";
import { itemVariants } from "../../../../../../../utils/Helper";
import { useTheme } from "../../../../../../../context/ThemeContext";
import { motion } from "framer-motion";
const DesktopIntroText = ({intro} : {intro: string}) => {
  const { isDarkMode } = useTheme();
  return (
    <motion.p
      variants={itemVariants}
      className={`text-xl ${
        isDarkMode ? "text-gray-400" : "text-gray-600"
      } mb-12 font-light leading-relaxed max-w-lg`}
    >
      {intro}
    </motion.p>
  );
};

export default DesktopIntroText;
