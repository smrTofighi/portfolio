import type { Metadata } from "next";
import { Geist, Geist_Mono, Vazirmatn } from "next/font/google";
import "../globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import Navbar from "@/components/Navbar/Navbar";
import { getDictionary } from "@/dictionaries/GetDictionary";

// ۱. تنظیمات فونت انگلیسی
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ۲. تنظیمات فونت فارسی (وزیرمتن)
const vazirmatn = Vazirmatn({
  variable: "--font-vazirmatn",
  subsets: ["arabic"], // ساب‌ست عربی شامل حروف فارسی هم می‌شود
});

export const metadata: Metadata = {
  title: "smrTofighi | سیدمحمد رضاتوفیقی",
  description: "سایت شخصی",
};

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{lang: "en" | "fa"}>; // get from params
}>) {
  const { lang } = await params;
  const dir: string = lang === "fa" ? "rtl" : "ltr";
  const mainFontClass =
    lang === "fa" ? vazirmatn.className : geistSans.className;
  const dict = await getDictionary(lang);
  return (
    <html
      lang={lang}
      dir={dir}
      className={`h-full antialiased`}
    >
      <body className={`${mainFontClass} min-h-full flex flex-col`}>
        <ThemeProvider>
          <Navbar navbar={dict.navbar} />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
