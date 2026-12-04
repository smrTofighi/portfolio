"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  X,
  ExternalLink,
  Download,
  PlayCircle,
  Store,
  AlertCircle,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { useTheme } from "../../../context/ThemeContext";
import { Project, TechItem } from "../../../utils/types"; // مسیر را چک کن

interface ProjectModalProps {
  project: Project;
  projectData: {
    title: string;
    shortDesc: string;
    fullDesc: string;
    alertMessage?: string;
  };
  dictUI: {
    labels: Record<string, string>;
    buttons: Record<string, string>;
  };
  onClose: () => void;
}

const ProjectModal = ({
  project,
  projectData,
  dictUI,
  onClose,
}: ProjectModalProps) => {
  const { isDarkMode } = useTheme();

  // جلوگیری از اسکرول صفحه اصلی هنگام باز بودن مودال
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  // تابع رندر دسته‌های تکنولوژی
  const renderTechCategory = (title: string, techs?: TechItem[]) => {
    if (!techs || techs.length === 0) return null;
    return (
      <div className="mb-4">
        <h4
          className={`text-xs font-semibold uppercase tracking-wider mb-2 ${
            isDarkMode ? "text-gray-500" : "text-gray-400"
          }`}
        >
          {title}
        </h4>
        <div className="flex flex-wrap gap-2">
          {techs.map((tech, i) => {
            const Icon = tech.icon;
            return (
              <div
                key={i}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${
                  isDarkMode
                    ? "bg-gray-800/80 border-gray-700 text-gray-200 hover:border-gray-500"
                    : "bg-gray-100 border-gray-200 text-gray-800 hover:border-gray-300"
                }`}
              >
                <Icon className="text-lg" />
                <span>{tech.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 backdrop-blur-md bg-black/50"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()} // جلوگیری از بسته شدن با کلیک داخل مودال
        // کلا به صورت ستونی (عمودی) در همه دیوایس‌ها تنظیم شد
        className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-[2rem] shadow-2xl border flex flex-col ${
          isDarkMode
            ? "bg-gray-900 border-gray-800"
            : "bg-white border-gray-200"
        }`}
      >
        {/* دکمه بستن - شناور بالا */}
        <button
          onClick={onClose}
          className={`absolute top-4 end-4 p-2 rounded-full z-20 backdrop-blur-md border transition-colors ${
            isDarkMode
              ? "bg-gray-900/50 border-gray-700 text-gray-300 hover:bg-rose-500 hover:text-white hover:border-rose-500"
              : "bg-white/50 border-gray-200 text-gray-600 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200"
          }`}
        >
          <X size={20} />
        </button>

        {/* 1. بخش تصویر اصلی در بالا - تمام عرض با نسبت 16:9 یا نزدیک به آن */}
        <div
          className="w-full relative bg-gray-100 dark:bg-gray-800 flex-shrink-0"
          style={{ paddingBottom: "50%" }}
        >
          <Image
            src={project.image}
            alt={projectData?.title}
            fill
            className="object-cover"
          />
          {/* گرادیانت محو شونده پایین عکس برای اتصال نرم به متن */}
          <div
            className={`absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t ${
              isDarkMode
                ? "from-gray-900 to-transparent"
                : "from-white to-transparent"
            }`}
          />

          {/* تگ روی عکس */}
          <div className="absolute top-6 start-6 z-10">
            <span className="px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-md border bg-purple-500/20 text-purple-600 dark:text-purple-400 border-purple-500/30 uppercase tracking-wider">
              {project.type}
            </span>
          </div>
        </div>

        {/* 2. بخش محتوا و اطلاعات در پایین */}
        <div className="w-full p-6 md:p-10 pt-0 md:pt-4 flex flex-col relative z-10">
          <h3 className="text-3xl font-bold mb-4">{projectData?.title}</h3>

          {/* متن توضیحات کامل */}
          <p
            className={`text-base leading-relaxed mb-6 ${
              isDarkMode ? "text-gray-300" : "text-gray-600"
            }`}
          >
            {projectData?.fullDesc}
          </p>

          {/* پیام هشدار (مثلاً برای فیلترشکن) */}
          {projectData?.alertMessage && (
            <div
              className={`flex items-start gap-3 p-4 mb-8 rounded-xl border ${
                isDarkMode
                  ? "bg-amber-500/10 border-amber-500/20 text-amber-400"
                  : "bg-amber-50 border-amber-200 text-amber-700"
              }`}
            >
              <AlertCircle size={20} className="flex-shrink-0 mt-0.5" />
              <p className="text-sm font-medium">{projectData.alertMessage}</p>
            </div>
          )}

          {/* بخش تکنولوژی‌ها */}
          <div className="mb-8 flex-grow">
            <h3
              className={`text-lg font-bold mb-5 pb-2 border-b ${
                isDarkMode
                  ? "text-white border-gray-800"
                  : "text-gray-900 border-gray-100"
              }`}
            >
              {dictUI.labels.techStack || "Tech Stack"}
            </h3>

            {renderTechCategory("Frontend / UI", project.techStack.frontend)}

            {renderTechCategory(
              "Architecture & State",
              project.techStack.stateManagement
                ? [project.techStack.stateManagement]
                : undefined,
            )}

            {renderTechCategory(
              "Backend & Database",
              project.techStack.backend,
            )}

            {project.techStack.packages &&
              renderTechCategory("Core Packages", project.techStack.packages)}
          </div>

          {/* بخش دکمه‌های لینک‌دار داینامیک */}
          <div
            className={`pt-6 mt-auto border-t flex flex-wrap gap-3 pb-2 ${
              isDarkMode ? "border-gray-800" : "border-gray-200"
            }`}
          >
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-500 text-white font-medium hover:bg-purple-600 transition-colors shadow-lg shadow-purple-500/30"
              >
                <ExternalLink size={18} />
                {dictUI.buttons.live || "Live Demo"}
              </a>
            )}

            {project.links.video && (
              <a
                href={project.links.video}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-500 text-white font-medium hover:bg-rose-600 transition-colors shadow-lg shadow-rose-500/30"
              >
                <PlayCircle size={18} />
                {dictUI.buttons.video || "Watch Demo"}
              </a>
            )}

            {project.links.download && (
              <a
                href={project.links.download}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-500 text-white font-medium hover:bg-blue-600 transition-colors shadow-lg shadow-blue-500/30"
              >
                <Download size={18} />
                {dictUI.buttons.download || "Download App"}
              </a>
            )}

            {project.links.market && (
              <a
                href={project.links.market}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 text-white font-medium hover:bg-emerald-600 transition-colors shadow-lg shadow-emerald-500/30"
              >
                <Store size={18} />
                {dictUI.buttons.market || "View in Store"}
              </a>
            )}

            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-colors border ${
                  isDarkMode
                    ? "bg-gray-800 border-gray-700 text-white hover:bg-gray-700"
                    : "bg-gray-100 border-gray-200 text-gray-900 hover:bg-gray-200"
                }`}
              >
                <FaGithub size={18} />
                {dictUI.buttons.github || "Source Code"}
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectModal;
