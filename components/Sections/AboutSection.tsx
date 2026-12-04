"use client";

import React, { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useTheme } from "@/context/ThemeContext"; 
import { JOURNEY_STEPS, PASSIONS } from "@/utils/data";
import { containerVariants, itemVariants } from "@/utils/Helper";

interface AboutSectionProps {
  dict: {
    badge: string;
    title1: string;
    title2: string;
    missionTitle: string;
    missionP1: string;
    missionP2: string;
    passionsTitle: string;
    signaturePre: string;
    signatureName: string;
    journeyTitle: string;
    ctaText: string;
    ctaButton: string;
    passions: { title: string; desc: string }[];
    journey: { year: string; title: string; company: string; desc: string }[];
  };
  id: string;
}

const AboutSection = ({ dict,id }: AboutSectionProps) => {
  const { isDarkMode } = useTheme();
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);

  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const timelineInView = useInView(timelineRef, {
    once: true,
    margin: "-50px",
  });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const timelineVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.2 },
    },
  };

  const stepVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section
      id={id.toLowerCase()}
      ref={sectionRef}
      className={`py-24 px-6 ${
        isDarkMode ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900"
      } relative overflow-hidden`}
    >
      {/* 1. Background Elements (Cyber Grid & Glow) */}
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
            className={`absolute top-40 right-1/4 w-[30rem] h-[30rem] rounded-full blur-[120px] ${isDarkMode ? "bg-blue-600/10" : "bg-blue-400/20"}`}
          />
          <div
            className={`absolute bottom-20 left-1/4 w-[30rem] h-[30rem] rounded-full blur-[120px] ${isDarkMode ? "bg-purple-600/10" : "bg-purple-400/20"}`}
          />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* 2. Section Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="text-center mb-20"
        >
          <motion.div
            variants={itemVariants}
            className={`text-sm uppercase tracking-widest ${isDarkMode ? "text-gray-500" : "text-gray-600"} mb-4 font-mono`}
          >
            {dict.badge}
          </motion.div>
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-5xl font-light mb-6"
          >
            {dict.title1}
            <span className="text-purple-500 font-medium">{dict.title2}</span>
          </motion.h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* 3. Personal Story & Passions (Left Column) */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
            className="flex flex-col gap-y-8"
          >
            <motion.div
              variants={itemVariants}
              className={`p-8 rounded-[2rem] border transition-all duration-300 hover:shadow-xl ${isDarkMode ? "bg-gray-900/40 border-gray-800 backdrop-blur-md" : "bg-white/60 border-gray-200 backdrop-blur-md"}`}
            >
              <h3 className="text-2xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
                {dict.missionTitle}
              </h3>
              <p
                className={`text-lg leading-relaxed mb-6 ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
              >
                {dict.missionP1}
              </p>
              <p
                className={`text-base leading-relaxed ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}
              >
                {dict.missionP2}
              </p>
            </motion.div>

            {/* What I Love Building */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col gap-y-4 mt-4"
            >
              <h3 className="text-xl font-bold mb-4">{dict.passionsTitle}</h3>
              <div className="grid gap-4">
                {PASSIONS.map((passion, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 8, scale: 1.02 }}
                    className={`flex items-center gap-4 p-5 rounded-2xl border transition-all duration-300 ${
                      isDarkMode
                        ? "bg-gray-900/40 border-gray-800 hover:border-purple-500/30"
                        : "bg-white/60 border-gray-200 hover:border-purple-400/50"
                    } backdrop-blur-sm shadow-sm`}
                  >
                    <div className={`p-3 rounded-xl ${passion.bg}`}>
                      <passion.icon size={24} className={passion.color} />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1">
                        {dict.passions[index].title}
                      </h4>
                      <p
                        className={`text-sm leading-relaxed ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}
                      >
                        {dict.passions[index].desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* 4. Developer Journey TimeLine (Right Column) */}
          <motion.div
            ref={timelineRef}
            initial="hidden"
            animate={timelineInView ? "visible" : "hidden"}
            variants={timelineVariants}
            className="relative lg:pl-10"
          >
            <h3 className="text-2xl font-bold mb-12 text-center lg:text-left">
              {dict.journeyTitle}
            </h3>

            {/* Glowing TimeLine Line */}
            {/* Glowing TimeLine Line */}
            <div
              className={`absolute inset-s-7 top-20 bottom-0 w-0.5 rounded-full ${
                isDarkMode
                  ? "bg-linear-to-b from-purple-500 via-blue-500 to-transparent opacity-30"
                  : "bg-linear-to-b from-purple-400 via-blue-400 to-transparent opacity-50"
              }`}
            />

            <div className="flex flex-col gap-y-10 relative">
              {JOURNEY_STEPS.map((step, index) => (
                <motion.div
                  key={index}
                  variants={stepVariants}
                  className="relative flex items-start gap-6 group"
                >
                  {/* TimeLine Dot */}
                  <div
                    className={`relative z-10 shrink-0 w-14 h-14 rounded-full ${step.color} flex items-center justify-center shadow-lg shadow-${step.color}/30 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <step.icon size={22} className="text-white" />
                  </div>

                  {/* Content */}
                  <div
                    className={`grow p-6 rounded-4xl border transition-all duration-300 ${
                      isDarkMode
                        ? "bg-gray-900/40 border-gray-800 group-hover:border-purple-500/30 group-hover:bg-gray-800/60"
                        : "bg-white/60 border-gray-200 group-hover:border-purple-400/50 group-hover:bg-white"
                    } backdrop-blur-md shadow-sm group-hover:shadow-xl`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 gap-2">
                      <h4 className="text-xl font-bold">
                        {dict.journey[index].title}
                      </h4>
                      <span
                        className={`text-xs font-mono px-3 py-1 rounded-full whitespace-nowrap ${isDarkMode ? "bg-gray-800 text-purple-400" : "bg-purple-50 text-purple-600"}`}
                      >
                        {dict.journey[index].year}
                      </span>
                    </div>
                    <div
                      className={`text-sm font-medium mb-4 ${isDarkMode ? "text-blue-400" : "text-blue-600"}`}
                    >
                      {dict.journey[index].company}
                    </div>
                    <p
                      className={`text-sm leading-relaxed ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}
                    >
                      {dict.journey[index].desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* 5. Call of Action & Signature */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="text-center mt-32"
        >
          <motion.div
            variants={itemVariants}
            className="flex flex-col items-center gap-y-6"
          >
            <p
              className={`text-xl font-medium ${isDarkMode ? "text-gray-300" : "text-gray-700"}`}
            >
              {dict.ctaText}
            </p>
            <motion.a
              href="#contact"
              whileHover={{ y: -4, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 text-white px-10 py-4 rounded-full text-sm uppercase tracking-widest font-bold transition-all duration-300 shadow-lg shadow-purple-500/25"
            >
              {dict.ctaButton}
            </motion.a>

            {/* Digital Signature */}
            <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 w-full max-w-md mx-auto">
              <div
                className={`text-xs uppercase tracking-widest mb-3 ${isDarkMode ? "text-gray-500" : "text-gray-400"}`}
              >
                {dict.signaturePre}
              </div>
              <div className="text-2xl font-light italic text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
                {dict.signatureName}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
