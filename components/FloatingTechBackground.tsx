"use client";

import React from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/context/ThemeContext"; 

// ایمپورت لوگوی تکنولوژی‌ها از react-icons
import {
  RiReactjsLine,
  RiNextjsLine,
  RiTailwindCssFill,
  RiNodejsLine,
} from "react-icons/ri";
import {
  SiTypescript,
  SiJavascript,
  SiMongodb,
  SiDocker,
  SiGit,
  SiFlutter,
} from "react-icons/si";

// آرایه ترکیبی شامل نمادهای متنی و آیکون‌های تکنولوژی
const techElements = [
  // نمادهای متنی کد
  {
    type: "text",
    content: "< />",
    top: "12%",
    left: "8%",
    size: "text-2xl",
    color: "text-primary-500",
    delay: 0,
  },
  {
    type: "text",
    content: "{ }",
    top: "78%",
    left: "88%",
    size: "text-3xl",
    color: "text-purple-500",
    delay: 1.5,
  },
  {
    type: "text",
    content: "=>",
    top: "48%",
    left: "12%",
    size: "text-2xl",
    color: "text-rose-500",
    delay: 3,
  },
  {
    type: "text",
    content: "[ ]",
    top: "28%",
    left: "78%",
    size: "text-3xl",
    color: "text-blue-500",
    delay: 1,
  },
  {
    type: "text",
    content: "()",
    top: "88%",
    left: "22%",
    size: "text-4xl",
    color: "text-amber-500",
    delay: 2.5,
  },
  {
    type: "text",
    content: ";",
    top: "8%",
    left: "48%",
    size: "text-3xl",
    color: "text-primary-400",
    delay: 2,
  },
  {
    type: "text",
    content: "&&",
    top: "68%",
    left: "42%",
    size: "text-2xl",
    color: "text-purple-400",
    delay: 3.5,
  },

  // لوگوهای تکنولوژی
  {
    type: "icon",
    icon: RiReactjsLine,
    top: "20%",
    left: "82%",
    size: 36,
    color: "text-cyan-400",
    delay: 0.8,
  },
  {
    type: "icon",
    icon: RiNextjsLine,
    top: "82%",
    left: "62%",
    size: 34,
    color: "text-gray-400",
    delay: 2.2,
  },
  {
    type: "icon",
    icon: SiTypescript,
    top: "38%",
    left: "32%",
    size: 28,
    color: "text-blue-500",
    delay: 1.8,
  },
  {
    type: "icon",
    icon: RiTailwindCssFill,
    top: "62%",
    left: "18%",
    size: 32,
    color: "text-teal-400",
    delay: 2.8,
  },
  {
    type: "icon",
    icon: RiNodejsLine,
    top: "15%",
    left: "30%",
    size: 34,
    color: "text-emerald-500",
    delay: 0.4,
  },
  {
    type: "icon",
    icon: SiMongodb,
    top: "52%",
    left: "86%",
    size: 30,
    color: "text-green-500",
    delay: 1.2,
  },
  {
    type: "icon",
    icon: SiDocker,
    top: "90%",
    left: "8%",
    size: 32,
    color: "text-blue-400",
    delay: 3.2,
  },
  {
    type: "icon",
    icon: SiGit,
    top: "35%",
    left: "68%",
    size: 30,
    color: "text-orange-500",
    delay: 2.0,
  },
  {
    type: "icon",
    icon: SiFlutter,
    top: "75%",
    left: "55%",
    size: 28,
    color: "text-cyan-500",
    delay: 1.6,
  }
];

const FloatingTechBackground = () => {
  const { isDarkMode } = useTheme();

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 font-mono">
      {techElements.map((item, index) => {
        const IconComponent = item.type === "icon" ? item.icon : null;

        return (
          <motion.div
            key={index}
            className={`absolute select-none ${item.color}`}
            style={{ top: item.top, left: item.left }}
            animate={{
              y: [0, -22, 0],
              rotate: [-6, 6, -6],
              opacity: isDarkMode ? [0.15, 0.45, 0.15] : [0.2, 0.55, 0.2],
            }}
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
              delay: item.delay,
            }}
          >
            {item.type === "text" ? (
              <span className={`font-bold ${item.size}`}>{item.content}</span>
            ) : IconComponent ? (
              <IconComponent size={item.size} />
            ) : null}
          </motion.div>
        );
      })}
    </div>
  );
};

export default FloatingTechBackground;
