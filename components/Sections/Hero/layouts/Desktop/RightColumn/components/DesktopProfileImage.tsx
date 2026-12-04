"use client";

import React from "react";
import { useTheme } from "../../../../../../../context/ThemeContext";
import { motion } from "framer-motion";
import Image from "next/image";

const DesktopProfileImage = () => {
  const { isDarkMode } = useTheme();

  return (
    <div className="relative w-80 h-96 mx-auto group z-10 mt-8 lg:mt-0">
      {/* 1. پس‌زمینه درخشان (Glow) ثابت پشت قاب */}
      <div
        className={`absolute -inset-2 rounded-4xl blur-2xl transition-all duration-700 opacity-40 group-hover:opacity-70 ${
          isDarkMode
            ? "bg-linear-to-tr from-primary-600 to-purple-600"
            : "bg-linear-to-tr from-primary-400 to-purple-400"
        }`}
      />

      {/* 2. قاب عکس ثابت، تمیز و بدون هیچ انیمیشن اضافه‌ای */}
      <div
        className={`relative w-full h-full rounded-4xl p-0.5 backdrop-blur-sm shadow-2xl z-10 ${
          isDarkMode ? "bg-white/5" : "bg-black/5"
        }`}
        style={{
          background: isDarkMode
            ? "linear-gradient(135deg, rgba(38, 118, 111, 0.4) 0%, rgba(255,255,255,0) 50%, rgba(168, 85, 247, 0.4) 100%)"
            : "linear-gradient(135deg, rgba(38, 118, 111, 0.3) 0%, rgba(0,0,0,0) 50%, rgba(168, 85, 247, 0.3) 100%)",
        }}
      >
        {/* ماسک تصویر */}
        <div className="relative w-full h-full rounded-[30px] overflow-hidden bg-gray-100 dark:bg-gray-900">
          <Image
            src={"/images/profile.jpg"}
            alt="Profile Image"
            width={400}
            height={480}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {/* 3. افکت اسکنر سایبری (خط نوری متحرک روی عکس) */}
          <motion.div
            animate={{ top: ["-10%", "110%"] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
            className="absolute left-0 right-0 h-0.5 w-full z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background:
                "linear-gradient(90deg, transparent, rgba(38,118,111,0.8), transparent)",
              boxShadow: "0 0 15px 2px rgba(38,118,111,0.6)",
            }}
          />

          {/* 4. فیلتر رنگی روی عکس */}
          <div
            className={`absolute inset-0 transition-colors duration-500 z-10 ${
              isDarkMode
                ? "bg-gray-950/20 group-hover:bg-transparent"
                : "bg-white/10 group-hover:bg-transparent"
            }`}
          />
        </div>
      </div>
    </div>
  );
};

export default DesktopProfileImage;
