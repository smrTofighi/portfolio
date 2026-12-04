import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// زبان‌های پشتیبانی شده و زبان پیش‌فرض
const locales = ["en", "fa"];
const defaultLocale = "fa";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // ۱. اگر مسیر فعلی شامل زبان بود (مثلا /fa یا /en/projects)، کاری نداشته باش
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`,
  );
  if (pathnameHasLocale) return;

  // ۲. فایل‌های استاتیک مثل عکس‌ها و کدهای Next.js را نادیده بگیر
  if (pathname.startsWith("/_next") || pathname.includes(".")) return;

  // ۳. زبان ذخیره شده کاربر را از کوکی بخوان
  const savedLocale = request.cookies.get("NEXT_LOCALE")?.value;

  // اگر زبانی قبلاً انتخاب کرده بود همان را اعمال کن، در غیر این صورت روی فارسی (پیش‌فرض) بگذار
  const locale =
    savedLocale && locales.includes(savedLocale) ? savedLocale : defaultLocale;

  // ۴. کاربر را به مسیر زبان درست هدایت (ریدایرکت) کن
  request.nextUrl.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

// این تنظیم مشخص می‌کند میدلور روی کدام مسیرها اعمال شود
export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|images).*)"],
};
