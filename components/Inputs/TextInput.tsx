import React from "react";

interface TextInputProps {
  isDarkMode: boolean;
  value: string;
  handleInputChange: (value: string) => void;
  textarea?: boolean;
  label: string;
}

const TextInput = ({
  isDarkMode,
  value,
  handleInputChange,
  textarea,
  label,
}: TextInputProps) => {
  const InputComponent = textarea ? "textarea" : "input";

  return (
    <div className="relative group">
      <InputComponent
        // اگر تکست‌اریا باشد ارتفاع می‌دهیم تا بزرگتر باشد
        className={`w-full px-5 pt-8 pb-3 border rounded-[1.25rem] transition-all duration-300 outline-none shadow-sm peer ${
          textarea ? "min-h-[140px] resize-y" : "h-16"
        } ${
          isDarkMode
            ? "bg-gray-900/50 border-gray-700 text-white focus:border-purple-500 focus:bg-gray-800 focus:ring-4 focus:ring-purple-500/20"
            : "bg-white/60 border-gray-200 text-gray-900 focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-500/20"
        }`}
        value={value}
        onChange={(e) => handleInputChange(e.target.value)}
        placeholder=" " // این اسپیس مهم است تا لیبل متحرک کار کند
      />
      {/* 
        استفاده از start-5 به جای left-4 باعث می‌شود در فارسی به راست و در انگلیسی به چپ برود 
        همچنین کلاس‌های peer-focus و peer-placeholder-shown انیمیشن بالا رفتن لیبل را هندل می‌کنند
      */}
      <label
        className={`absolute start-5 transition-all duration-300 pointer-events-none transform origin-start
        ${
          value || textarea
            ? "top-2.5 text-xs text-purple-500 font-medium"
            : "top-5 text-base text-gray-400 peer-focus:top-2.5 peer-focus:text-xs peer-focus:text-purple-500 font-medium"
        }
        `}
      >
        {label}
      </label>
    </div>
  );
};

export default TextInput;
