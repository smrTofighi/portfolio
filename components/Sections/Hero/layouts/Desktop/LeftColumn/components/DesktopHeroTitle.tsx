"use client";

import React from "react";
import { itemVariants } from "../../../../../../../utils/Helper";
import { motion } from "framer-motion";
import { useTheme } from "../../../../../../../context/ThemeContext";
const DesktopHeroTitle = ({
  title,
  title2,
  subTitle,
}: {
  title: string;
  title2: string;
  subTitle: string;
}) => {
  const { isDarkMode } = useTheme();
  return (
    <motion.h1
      variants={itemVariants}
      className="text-5xl xl:text-6xl font-light mb-8 leading-tight"
    >
      <span className={isDarkMode ? "text-white" : "text-gray-900"}>
        {title}
      </span>
      <br />
      <span className="text-purple-600 font-medium">{title2}</span>
      <br />
      <span className={isDarkMode ? "text-white" : "text-gray-900"}>
        {subTitle}
      </span>
    </motion.h1>
  );
};

export default DesktopHeroTitle;
