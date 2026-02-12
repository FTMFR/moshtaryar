"use client";

import { useState } from "react";
import { Navigation } from "@/components/landing/Navigation";
import { Footer } from "@/components/landing/Footer";

export function LandingPageShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div
        className="min-h-screen bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white transition-colors duration-300"
        dir="rtl"
      >
        <Navigation darkMode={darkMode} setDarkMode={setDarkMode} />
        {children}
        <Footer />
      </div>
    </div>
  );
}
