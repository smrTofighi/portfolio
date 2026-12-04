"use client";

import { imageVariants } from "../../../../../../utils/Helper";
import { useTheme } from "../../../../../../context/ThemeContext";
import { motion } from "framer-motion";
import Image from "next/image";

const MobileProfileImage = () => {
  const { isDarkMode } = useTheme();

  return (
    <motion.div variants={imageVariants} className="mb-10 z-10 relative">
      <div className="relative w-40 h-40 mx-auto">
        {/* 1. پس‌زمینه درخشان (Glow) ثابت */}
        <div
          className={`absolute -inset-1.5 rounded-3xl blur-xl opacity-60 ${
            isDarkMode
              ? "bg-linear-to-tr from-primary-600 to-purple-600"
              : "bg-linear-to-tr from-primary-400 to-purple-400"
          }`}
        />

        {/* 2. قاب عکس شیشه‌ای */}
        <div
          className={`relative w-full h-full rounded-3xl p-0.5 backdrop-blur-sm shadow-2xl z-10 ${
            isDarkMode ? "bg-white/5" : "bg-black/5"
          }`}
          style={{
            background: isDarkMode
              ? "linear-gradient(135deg, rgba(38, 118, 111, 0.4) 0%, rgba(255,255,255,0) 50%, rgba(168, 85, 247, 0.4) 100%)"
              : "linear-gradient(135deg, rgba(38, 118, 111, 0.3) 0%, rgba(0,0,0,0) 50%, rgba(168, 85, 247, 0.3) 100%)",
          }}
        >
          {/* ماسک تصویر با انحنای متناسب */}
          <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-gray-100 dark:bg-gray-900">
            <Image
              src={"/images/profile.jpg"}
              alt="Profile Image"
              width={200}
              height={200}
              className="w-full h-full object-cover"
            />

            {/* 3. افکت اسکنر سایبری (همیشه فعال برای موبایل) */}
            <motion.div
              animate={{ top: ["-10%", "110%"] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute left-0 right-0 h-0.5 w-full z-20 opacity-80"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(38,118,111,0.8), transparent)",
                boxShadow: "0 0 12px 1px rgba(38,118,111,0.6)",
              }}
            />

            {/* 4. فیلتر رنگی ملایم */}
            <div
              className={`absolute inset-0 z-10 ${
                isDarkMode ? "bg-gray-950/10" : "bg-white/5"
              }`}
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MobileProfileImage;
