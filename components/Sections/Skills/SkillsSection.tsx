"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

import { useTheme } from "../../../context/ThemeContext";
import { SKILLS_CATEGORY, STATS, TECH_STACK } from "../../../utils/data";
import { containerVariants, itemVariants } from "../../../utils/Helper";

// تعریف تایپ برای دیکشنری
interface SkillsSectionProps {
  dict: {
    badge: string;
    title1: string;
    title2: string;
    desc: string;
    categoryTitles: string[];
    categoryDescs: string[];
    alsoWorking: string;
    statLabels: string[];
  };
  id: string;
}

const SkillsSection = ({ dict, id }: SkillsSectionProps) => {
  const { isDarkMode } = useTheme();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const skiilBarVariants = {
    hidden: { width: 0, opacity: 0 },
    visible: (level: number) => ({
      width: `${level}%`,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: "easeOut",
        delay: 0.3,
      },
    }),
  };

  return (
    <section
      ref={sectionRef}
      id={id.toLowerCase()}
      className={`py-24 px-6 ${
        isDarkMode ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900"
      } relative overflow-hidden`}
    >
      {/* 1. Background Element (Cyber Grid) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] ${
            isDarkMode ? "opacity-30" : "opacity-50"
          }`}
          style={{
            maskImage:
              "radial-gradient(ellipse 80% 80% at 50% 50%, #000 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 80% at 50% 50%, #000 40%, transparent 100%)",
          }}
        />
        <motion.div style={{ y }} className="absolute inset-0">
          <div
            className={`absolute top-20 right-1/4 w-120 h-120 rounded-full blur-[120px] ${isDarkMode ? "bg-primary-600/20" : "bg-primary-400/20"}`}
          />
          <div
            className={`absolute bottom-20 left-1/4 w-120 h-120 rounded-full blur-[120px] ${isDarkMode ? "bg-primary-600/20" : "bg-primary-400/20"}`}
          />
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* 2. Section Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="text-center mb-20"
        >
          <motion.div
            variants={itemVariants}
            className={`text-sm uppercase tracking-widest ${isDarkMode ? "text-gray-500" : "text-gray-600"} mb-4`}
          >
            {dict.badge}
          </motion.div>
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-5xl font-light mb-6"
          >
            {dict.title1}
            <span className="text-primary-500 font-medium"> {dict.title2}</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className={`text-lg ${isDarkMode ? "text-gray-400" : "text-gray-600"} max-w-2xl mx-auto font-light`}
          >
            {dict.desc}
          </motion.p>
        </motion.div>

        {/* 3. Skills Grid */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid md:grid-cols-2 gap-8 lg:gap-12"
        >
          {SKILLS_CATEGORY.map((category, index) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className={`p-8 rounded-2xl border ${
                isDarkMode
                  ? "bg-gray-900/50 border-gray-800 backdrop-blur-sm"
                  : "bg-white/80 border-gray-200 backdrop-blur-sm"
              }`}
            >
              {/* Category Header */}
              <div className="flex items-center mb-6">
                <div
                  className={`p-3 rounded-xl ${isDarkMode ? "bg-gray-800" : "bg-gray-100"} mx-4`}
                >
                  <category.icon size={24} className="text-primary-500" />
                </div>
                <div>
                  {/* عنوان و توضیحات داینامیک */}
                  <h3 className="text-xl font-medium mb-1">
                    {dict.categoryTitles[index]}
                  </h3>
                  <p
                    className={`text-sm ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}
                  >
                    {dict.categoryDescs[index]}
                  </p>
                </div>
              </div>

              {/* Skills List */}
              <div className="flex flex-col gap-y-4">
                {category.skills.map((skill) => {
                  const SkillIcon = skill.icon; // دریافت آیکون اختصاصی هر مهارت
                  return (
                    <div key={skill.name} className="group">
                      <div className="flex justify-between items-center mb-2">
                        {/* بخش نام و آیکون مهارت */}
                        <div className="flex items-center gap-2">
                          <SkillIcon
                            className={`text-lg ${skill.textColor} transition-colors`}
                          />
                          <span className="text-sm font-medium">
                            {skill.name}
                          </span>
                        </div>
                        <span
                          className={`text-xs ${isDarkMode ? "text-gray-500" : "text-gray-600"}`}
                        >
                          {skill.level}%
                        </span>
                      </div>
                      <div
                        className={`h-2 rounded-full overflow-hidden ${isDarkMode ? "bg-gray-800" : "bg-gray-200"}`}
                      >
                        <motion.div
                          variants={skiilBarVariants}
                          initial="hidden"
                          animate={isInView ? "visible" : "hidden"}
                          custom={skill.level}
                          className={`h-full ${skill.color} rounded-full relative`}
                        >
                          <div className="absolute inset-0 bg-white/20 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                        </motion.div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </motion.div>

       
      </div>
    </section>
  );
};

export default SkillsSection;
