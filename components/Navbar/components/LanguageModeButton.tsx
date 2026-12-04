"use client";

import { useTheme } from "@/context/ThemeContext";
import { motion } from "framer-motion";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { LuLanguages } from "react-icons/lu";

const LanguageModeButton = () => {
  const { isDarkMode } = useTheme();
  const pathname = usePathname();
  const router = useRouter();
  const isFarsi = pathname.startsWith("/fa");

 const toggleLanguage = () => {
   const newLang = isFarsi ? "en" : "fa";

   // ذخیره زبان انتخابی در کوکی به مدت یک سال
   document.cookie = `NEXT_LOCALE=${newLang}; path=/; max-age=31536000`;

   const newPath = pathname.replace(`/${isFarsi ? "fa" : "en"}`, `/${newLang}`);
   router.push(newPath);
 };
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleLanguage} // تابع را به رویداد کلیک متصل کردیم
      className={`p-2 rounded-full transition-colors flex items-center justify-center gap-3 ${
        isDarkMode
          ? "text-gray-400 hover:text-white hover:bg-gray-800"
          : "text-gray-600 hover:text-gray-900 hover:bg-gray-200"
      }`}
    >
      {/* متن دکمه: اگر در صفحه فارسی هستیم، گزینه رفتن به English را نشان بده */}
      <Image
        src={!isFarsi ? "/england.svg" : "/iran.svg"}
        width={24}
        height={24}
        alt=""
      />{" "}
      <LuLanguages />
    </motion.button>
  );
};

export default LanguageModeButton;
