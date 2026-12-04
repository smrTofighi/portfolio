"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Project } from "../../../utils/data";

interface ProjectCardProps {
  project: Project;
  index: number;
  projectData?: {
    title: string;
    shortDesc: string;
    fullDesc: string;
  };
  dictUI: {
    labels: Record<string, string>;
    buttons: Record<string, string>;
  };
  isDarkMode: boolean;
  onClick: () => void;
}

const ProjectCard = ({
  project,
  index,
  projectData,
  dictUI,
  isDarkMode,
  onClick,
}: ProjectCardProps) => {
  // تجمیع تمام تکنولوژی‌ها در یک آرایه با محافظت
  const allTechs = [
    ...(project.techStack?.frontend || []),
    ...(project.techStack?.stateManagement
      ? [project.techStack.stateManagement]
      : []),
    ...(project.techStack?.backend || []),
  ];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      onClick={onClick}
      className={`group relative rounded-3xl overflow-hidden cursor-pointer border transition-all duration-300 shadow-sm hover:shadow-xl backdrop-blur-md flex flex-col ${
        isDarkMode
          ? "bg-gray-900/40 border-gray-800 hover:border-purple-500/50"
          : "bg-white/60 border-gray-200 hover:border-purple-400/50"
      }`}
    >
      {/* 1. بخش تصویر پروژه */}
      <div className="relative w-full h-56 overflow-hidden bg-gray-100 dark:bg-gray-800">
        <Image
          src={project.image}
          alt={projectData?.title || "Project Image"}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* فیلتر گرادیانت روی عکس */}
        <div
          className={`absolute inset-0 bg-gradient-to-t ${
            isDarkMode
              ? "from-gray-950 via-gray-900/40"
              : "from-white via-white/40"
          } to-transparent opacity-80`}
        />

        {/* تگ‌های پروژه به جای برچسب وضعیت */}
        <div className="absolute top-4 start-4 flex gap-2">
          <span className="px-3 py-1 rounded-full text-xs font-medium backdrop-blur-md border bg-purple-500/20 text-purple-600 dark:text-purple-400 border-purple-500/30">
            {project.type}
          </span>
        </div>
      </div>

      {/* 2. محتوای کارت */}
      <div className="p-6 flex flex-col grow relative z-10 -mt-6">
        <h3 className="text-2xl font-bold mb-2 transition-colors duration-300 group-hover:text-purple-500">
          {projectData?.title || "عنوان پروژه"}
        </h3>

        <p
          className={`text-sm mb-6 grow line-clamp-2 ${
            isDarkMode ? "text-gray-400" : "text-gray-600"
          }`}
        >
          {projectData?.shortDesc ||
            "توضیحات کوتاه پروژه در فایل دیکشنری ثبت نشده است."}
        </p>

        {/* نمایش آیکون تکنولوژی‌ها */}
        <div className="flex flex-wrap gap-2 mb-6">
          {allTechs.slice(0, 4).map((tech, i) => {
            if (!tech || !tech.icon) return null;
            const Icon = tech.icon;

            return (
              <div
                key={i}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border ${
                  isDarkMode
                    ? "bg-gray-800/50 border-gray-700 text-gray-300"
                    : "bg-gray-100/50 border-gray-200 text-gray-700"
                }`}
                title={tech.name}
              >
                <Icon className="text-sm" />
                <span>{tech.name}</span>
              </div>
            );
          })}

          {allTechs.length > 4 && (
            <div
              className={`px-2 py-1 rounded-lg text-xs font-medium border flex items-center justify-center ${
                isDarkMode
                  ? "bg-gray-800/50 border-gray-700 text-gray-300"
                  : "bg-gray-100/50 border-gray-200 text-gray-700"
              }`}
            >
              +{allTechs.length - 4}
            </div>
          )}
        </div>

        {/* دکمه "جزئیات بیشتر" */}
        <div
          className={`pt-4 border-t flex items-center justify-between ${
            isDarkMode ? "border-gray-800" : "border-gray-200"
          }`}
        >
          <span
            className={`text-sm font-medium transition-colors ${
              isDarkMode
                ? "text-gray-400 group-hover:text-purple-400"
                : "text-gray-500 group-hover:text-purple-600"
            }`}
          >
            {dictUI?.buttons?.viewDetails}
          </span>
          <div
            className={`p-2 rounded-full transition-all duration-300 ${
              isDarkMode
                ? "bg-gray-800 group-hover:bg-purple-500 group-hover:text-white"
                : "bg-gray-100 group-hover:bg-purple-500 group-hover:text-white"
            }`}
          >
            <ArrowUpRight size={18} />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
