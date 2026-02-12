"use client";

import { Button } from "@/components/ui/Button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/Logo";

interface NavigationProps {
  darkMode: boolean;
  setDarkMode: (value: boolean) => void;
}

export function Navigation({ darkMode, setDarkMode }: NavigationProps) {
  return (
    <nav
      className="sticky top-0 z-50 bg-white/90 dark:bg-[#0F172A]/90 backdrop-blur-xl border-b-2 border-slate-200/80 dark:border-white/10"
      style={{ boxShadow: "var(--elevation-2)" }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 md:h-16">
          <Link href="/" className="flex items-center">
            <Logo size="sm" showText={true} />
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            <Link
              href="/pricing"
              className="text-sm font-semibold text-slate-700 hover:text-[#1E3A8A] dark:text-slate-300 dark:hover:text-white transition-all"
            >
              قیمت‌گذاری
            </Link>
            <Link
              href="/about"
              className="text-sm font-semibold text-slate-700 hover:text-[#1E3A8A] dark:text-slate-300 dark:hover:text-white transition-all"
            >
              درباره ما
            </Link>
            <Link
              href="/contact"
              className="text-sm font-semibold text-slate-700 hover:text-[#1E3A8A] dark:text-slate-300 dark:hover:text-white transition-all"
            >
              تماس با ما
            </Link>
            <Link
              href="/faq"
              className="text-sm font-semibold text-slate-700 hover:text-[#1E3A8A] dark:text-slate-300 dark:hover:text-white transition-all"
            >
              سوالات متداول
            </Link>
          </div>

          <div className="flex items-center gap-2 md:gap-3">
            <div className="flex items-center gap-1.5 px-1.5 py-1.5 rounded-lg bg-gradient-to-br from-slate-100 to-slate-50 dark:from-slate-800 dark:to-slate-900 border-2 border-slate-200 dark:border-slate-700 shadow-sm">
              <button
                onClick={() => setDarkMode(false)}
                className={`p-2 rounded-md transition-all duration-300 relative ${
                  !darkMode
                    ? "bg-white shadow-md text-[#F97316] scale-105"
                    : "text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-300"
                }`}
                aria-label="Light Mode"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
                {!darkMode && (
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 to-transparent rounded-md pointer-events-none" />
                )}
              </button>

              <div className="w-px h-6 bg-slate-300 dark:bg-slate-600" />

              <button
                onClick={() => setDarkMode(true)}
                className={`p-2 rounded-md transition-all duration-300 relative ${
                  darkMode
                    ? "bg-slate-700 shadow-md text-[#3B82F6] scale-105"
                    : "text-slate-400 hover:text-slate-700 dark:text-slate-500 dark:hover:text-slate-300"
                }`}
                aria-label="Dark Mode"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                  />
                </svg>
                {darkMode && (
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-transparent rounded-md pointer-events-none" />
                )}
              </button>
            </div>

            <Button
              href="/login"
              variant="ghost"
              className="hidden md:flex font-semibold text-sm text-slate-700 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white transition-all h-10"
            >
              ورود به حساب
            </Button>
            <Button
              href="/signup"
              className="font-bold text-sm text-white shadow-lg hover:shadow-xl transition-all hover:scale-105 h-10 px-4 md:px-5"
              style={{
                background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)",
              }}
            >
              <span className="hidden sm:inline">14 روز رایگان</span>
              <span className="sm:hidden">رایگان</span>
              <ArrowRight className="w-4 h-4 mr-1.5" />
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
