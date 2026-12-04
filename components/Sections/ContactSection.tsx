"use client";

import { useState, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

import { Send, Mail } from "lucide-react";
import { useTheme } from "@/context/ThemeContext"; 
import { CONTACT_INFO, SOCIAL_LINKS } from "@/utils/data";
import { containerVariants, itemVariants } from "@/utils/Helper";
import TextInput from "../Inputs/TextInput";  // مسیر را چک کن درست باشد
// import SuccessModal from "../SuccessModal"; // فعلا کامنت است، اگر خودت ساخته‌ای از کامنت خارج کن

interface ContactSectionProps {
  dict: {
    badge: string;
    title1: string;
    title2: string;
    desc: string;
    form: Record<string, string>;
    infoTitle: string;
    socialsTitle: string;
    availability: Record<string, string>;
    cta: Record<string, string>;
    info: Record<string, string>;
  };
  id: string;
}

const ContactSection = ({ dict,id }: ContactSectionProps) => {
  const { isDarkMode } = useTheme();
  const sectionRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const handleInputChange = (key: string, value: string) => {
    setFormData({ ...formData, [key]: value });
  };

  const handleSumbit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // شبیه‌سازی ارسال درخواست به سرور (نمایش مهارت تو در هندل کردن UI)
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setShowSuccess(true);
    setFormData({ name: "", email: "", message: "" });

    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <section
      id={id.toLowerCase()}
      ref={sectionRef}
      className={`py-24 px-6 ${
        isDarkMode ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900"
      } relative overflow-hidden`}
    >
      {/* 1. پس‌زمینه (Cyber Grid & Orbs) */}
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
            className={`absolute top-20 left-1/4 w-[30rem] h-[30rem] rounded-full blur-[120px] ${isDarkMode ? "bg-purple-600/10" : "bg-purple-400/20"}`}
          />
          <div
            className={`absolute bottom-40 right-1/4 w-[30rem] h-[30rem] rounded-full blur-[120px] ${isDarkMode ? "bg-cyan-600/10" : "bg-cyan-400/20"}`}
          />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* 2. هدر سکشن */}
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
            {dict.title1}{" "}
            <span className="text-purple-500 font-medium">{dict.title2}</span>
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className={`text-lg max-w-2xl mx-auto ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}
          >
            {dict.desc}
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* 3. فرم تماس (سمت چپ) */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
          >
            <motion.div
              variants={itemVariants}
              className={`p-8 md:p-10 rounded-[2rem] border backdrop-blur-md shadow-sm ${
                isDarkMode
                  ? "bg-gray-900/40 border-gray-800"
                  : "bg-white/60 border-gray-200"
              }`}
            >
              <h3 className="text-2xl font-bold mb-8">{dict.form.title}</h3>

              <form onSubmit={handleSumbit} className="flex flex-col gap-y-6">
                <TextInput
                  isDarkMode={isDarkMode}
                  value={formData.name}
                  handleInputChange={(text: string) =>
                    handleInputChange("name", text)
                  }
                  label={dict.form.name}
                />
                <TextInput
                  isDarkMode={isDarkMode}
                  value={formData.email}
                  handleInputChange={(text: string) =>
                    handleInputChange("email", text)
                  }
                  label={dict.form.email}
                />
                <TextInput
                  isDarkMode={isDarkMode}
                  value={formData.message}
                  textarea
                  handleInputChange={(text: string) =>
                    handleInputChange("message", text)
                  }
                  label={dict.form.message}
                />

                <motion.button
                  whileHover={{ y: -2, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isSubmitting || !formData.name || !formData.message} // اگر خالی بود دکمه خاموش شود
                  type="submit"
                  className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white py-4 rounded-xl text-sm uppercase tracking-wider font-bold transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-purple-500/25 mt-2"
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                      <span>{dict.form.sending}</span>
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      <span>{dict.form.send}</span>
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </motion.div>

          {/* 4. اطلاعات تماس و شبکه‌های اجتماعی (سمت راست) */}
          <motion.div
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={containerVariants}
            className="flex flex-col gap-y-10"
          >
            {/* اطلاعات تماس */}
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold mb-6">{dict.infoTitle}</h3>
              <div className="flex flex-col gap-y-4">
                {CONTACT_INFO.map((item) => (
                  <motion.div
                    key={item.key}
                    whileHover={{ scale: 1.02 }}
                    className={`flex items-center gap-4 p-5 rounded-2xl border transition-all duration-300 ${
                      isDarkMode
                        ? "bg-gray-900/40 border-gray-800 hover:border-purple-500/30"
                        : "bg-white/60 border-gray-200 hover:border-purple-400/50"
                    } backdrop-blur-sm shadow-sm hover:shadow-md cursor-default`}
                  >
                    <div
                      className={`p-4 rounded-xl flex-shrink-0 transition-colors ${
                        isDarkMode
                          ? "bg-gray-800/80 group-hover:bg-purple-500/20"
                          : "bg-gray-100/80 group-hover:bg-purple-100"
                      }`}
                    >
                      <item.icon size={22} className="text-purple-500" />
                    </div>

                    <div className="flex flex-col flex-grow overflow-hidden">
                      {/* لیبل (مثلاً "ایمیل" یا "شماره تلفن") */}
                      <span
                        className={`text-xs font-semibold uppercase tracking-wider mb-1 ${
                          isDarkMode ? "text-gray-500" : "text-gray-400"
                        }`}
                      >
                        {dict.info[`${item.key}Label`]}
                      </span>

                      {/* مقدار (مثلاً "mrtofxn@gmail.com") */}
                      <span
                        className={`font-medium truncate ${
                          // اگر کلید، ایمیل یا تلفن بود، برای حفظ ترتیب در زبان فارسی از کلاس dir-ltr استفاده کن
                          item.key === "email" || item.key === "phone"
                            ? "dir-ltr text-start"
                            : ""
                        }`}
                      >
                        {dict.info[item.key]}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* شبکه‌های اجتماعی */}
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold mb-6">{dict.socialsTitle}</h3>
              <div className="grid grid-cols-2 gap-4">
                {SOCIAL_LINKS.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-3 p-4 rounded-xl border transition-all duration-300 ${
                      isDarkMode
                        ? "bg-gray-900/40 border-gray-800 hover:border-gray-600"
                        : "bg-white/60 border-gray-200 hover:border-gray-300"
                    } ${social.bgColor} ${social.color} backdrop-blur-sm`}
                  >
                    <social.icon size={20} />
                    <span className="font-medium">{social.name}</span>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* وضعیت در دسترس بودن */}
            <motion.div
              variants={itemVariants}
              className={`p-6 rounded-2xl border backdrop-blur-sm ${
                isDarkMode
                  ? "bg-rose-500/10 border-rose-500/20"
                  : "bg-rose-50 border-rose-200"
              }`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-3 h-3 bg-rose-500 rounded-full animate-pulse" />
                <span className="font-bold text-rose-500">
                  {dict.availability.status}
                </span>
              </div>
              <p
                className={`text-sm leading-relaxed ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}
              >
                {dict.availability.desc}
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* 5. دکمه ایمیل مستقیم (Bottom CTA) */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={containerVariants}
          className="text-center mt-24"
        >
          <motion.div
            variants={itemVariants}
            className={`max-w-2xl mx-auto p-10 rounded-[2rem] border backdrop-blur-md ${
              isDarkMode
                ? "bg-gray-900/40 border-gray-800"
                : "bg-white/60 border-gray-200"
            }`}
          >
            <h3 className="text-2xl font-bold mb-4">{dict.cta.title}</h3>
            <p
              className={`mb-8 ${isDarkMode ? "text-gray-400" : "text-gray-600"}`}
            >
              {dict.cta.desc}
            </p>

            <motion.a
              href="mailto:your.email@example.com" // ایمیل واقعی خودت رو اینجا بگذار
              whileHover={{ y: -2, scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 font-bold transition-all duration-300 ${
                isDarkMode
                  ? "border-purple-500 text-purple-400 hover:bg-purple-500 hover:text-white"
                  : "border-purple-500 text-purple-600 hover:bg-purple-500 hover:text-white"
              }`}
            >
              <Mail size={18} />
              {dict.cta.button}
            </motion.a>
          </motion.div>
        </motion.div>
      </div>

      {/* <SuccessModal showSuccess={showSuccess} setShowSuccess={setShowSuccess} isDarkMode={isDarkMode} /> */}
    </section>
  );
};

export default ContactSection;
