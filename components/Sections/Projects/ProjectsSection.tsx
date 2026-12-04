"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { useTheme } from "../../../context/ThemeContext";
import { Project } from "../../../utils/data";
import {PROJECTS} from "../../../utils/ProjectData";
import ProjectModal from "./ProjectModal";
import { containerVariants, itemVariants } from "../../../utils/Helper";
import ProjectCard from "./ProjectCard";

interface ProjectsSectionProps {
  dict: {
    projects: {
      badge: string;
      title1: string;
      title2: string;
      desc: string;
      buttons: Record<string, string>;
      labels: Record<string, string>;
    };
    projectsData: Record<
      string,
      {
        title: string;
        shortDesc: string;
        fullDesc: string;
      }
    >;
  };
  id: string;
}

const ProjectsSection = ({ dict, id }: ProjectsSectionProps) => {
  const { isDarkMode } = useTheme();
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  // استیت فقط برای مدیریت باز و بسته شدن مودال باقی ماند
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section
      id={id.toLowerCase()}
      ref={sectionRef}
      className={`py-24 px-6 ${
        isDarkMode ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900"
      } relative overflow-hidden min-h-screen`}
    >
      {/* 1. پس‌زمینه (هاله‌های نوری سایبری) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className={`absolute top-20 right-1/4 w-[30rem] h-[30rem] rounded-full blur-[120px] opacity-30 ${
            isDarkMode ? "bg-purple-600/20" : "bg-purple-400/30"
          }`}
        />
        <div
          className={`absolute bottom-20 left-1/4 w-[30rem] h-[30rem] rounded-full blur-[120px] opacity-30 ${
            isDarkMode ? "bg-primary-600/20" : "bg-primary-400/30"
          }`}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* 2. هدر سکشن (عنوان و توضیحات) */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.div
            variants={itemVariants}
            className={`text-sm uppercase tracking-widest ${
              isDarkMode ? "text-gray-500" : "text-gray-600"
            } mb-4 font-mono`}
          >
            {dict.projects.badge}
          </motion.div>
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-5xl font-light mb-6"
          >
            {dict.projects.title1}
            <span className="text-primary-500 font-medium">
              {dict.projects.title2}
            </span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className={`text-lg ${
              isDarkMode ? "text-gray-400" : "text-gray-600"
            } max-w-2xl mx-auto font-light`}
          >
            {dict.projects.desc}
          </motion.p>
        </motion.div>

        {/* 3. گرید کارت‌های پروژه (بدون فیلتر) */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              projectData={dict.projectsData[project.id]}
              dictUI={dict.projects}
              isDarkMode={isDarkMode}
              onClick={() => setSelectedProject(project)}
            />
          ))}
        </motion.div>
      </div>

      {/* 4. مودال (پنجره بازشو) پروژه */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            projectData={dict.projectsData[selectedProject.id]}
            dictUI={dict.projects}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
