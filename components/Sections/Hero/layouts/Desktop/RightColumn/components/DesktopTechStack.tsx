"use client";

import { itemVariants } from "../../../../../../../utils/Helper";
import { motion } from "framer-motion";
import { useTheme } from "../../../../../../../context/ThemeContext";
import { MY_SKILLS } from "@/utils/data";
import Image from "next/image";
const DesktopTechStack = () => {
  const { isDarkMode } = useTheme();
  return (
    <motion.div
      variants={itemVariants}
      className="flex items-center gap-12 text-xs uppercase tracking-widest absolute -top-16 "
    >
      {MY_SKILLS.map((skill) => (
        <motion.div className={`p-2 rounded-lg ${skill.color}`} key={skill.id} whileHover={
          {
            scale: 1.1, 
            y: -4,
            transition: {
              duration: 0.3,
            },
          }
        }>
          <skill.icon
            
            className={`text-white text-[28px]`}
          />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default DesktopTechStack;
