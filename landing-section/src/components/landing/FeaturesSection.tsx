"use client";

import { Badge } from "@/components/ui/Badge";
import {
  Zap,
  Target,
  Users,
  Bell,
  BarChart3,
  Shield,
} from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { motion } from "motion/react";

export function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: "ارسال خودکار کمپین",
      desc: "نوتیفیکیشن‌های خرید مجدد را بدون دخالت دستی بر اساس تریگرهای مشخص ارسال کنید",
      color: "#F97316",
      emphasis: "automation",
    },
    {
      icon: Target,
      title: "افزایش نرخ بازگشت تا 68%",
      desc: "با پیام‌های هدفمند در زمان مناسب، مشتریان را به خرید مجدد ترغیب کنید",
      color: "#10B981",
      emphasis: "conversion",
    },
    {
      icon: Users,
      title: "جلوگیری از ریزش مشتری",
      desc: "یادآوری خودکار به مشتریان غیرفعال برای افزایش وفاداری و خرید مستمر",
      color: "#1E3A8A",
      emphasis: "retention",
    },
    {
      icon: Bell,
      title: "زمان‌بندی هوشمند پیام",
      desc: "سیستم ML تعیین می‌کند چه زمانی احتمال پاسخ مشتری بیشتر است",
      color: "#F97316",
      emphasis: "automation",
    },
    {
      icon: BarChart3,
      title: "ردیابی ROI لحظه‌ای",
      desc: "گزارش دقیق درآمد، نرخ باز شدن و کلیک برای هر کمپین",
      color: "#1E3A8A",
      emphasis: "conversion",
    },
    {
      icon: Shield,
      title: "سگمنت خودکار مشتری",
      desc: "دسته‌بندی مشتریان بر اساس سابقه خرید و رفتار برای کمپین‌های دقیق‌تر",
      color: "#F97316",
      emphasis: "retention",
    },
  ];

  return (
    <section
      id="features"
      className="py-16 md:py-20 lg:py-24 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50/50 to-white dark:from-[#0F172A] dark:via-[#1E293B]/30 dark:to-[#0F172A]" />
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[350px] md:w-[500px] h-[350px] md:h-[500px] bg-gradient-to-bl from-[#1E3A8A]/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[350px] md:w-[500px] h-[350px] md:h-[500px] bg-gradient-to-tr from-[#F97316]/5 to-transparent rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.02] dark:opacity-[0.015]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg, #1E3A8A, #1E3A8A 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, #1E3A8A, #1E3A8A 1px, transparent 1px, transparent 40px)",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <ScrollReveal className="text-center mb-12 md:mb-16 max-w-3xl mx-auto">
          <Badge className="bg-[#1E3A8A] text-white border-0 font-bold text-sm px-5 py-2 mb-6 shadow-md">
            ویژگی‌ها
          </Badge>
          <h2
            className="text-[2rem] sm:text-[2.25rem] md:text-[2.5rem] font-black mb-4 text-slate-900 dark:text-white px-4 sm:px-0"
            style={{ lineHeight: "1.2" }}
          >
            همه‌چیز که برای{" "}
            <span className="bg-gradient-to-r from-[#1E3A8A] to-[#F97316] bg-clip-text text-transparent">
              موفقیت نیاز دارید
            </span>
          </h2>
          <p
            className="text-base md:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-medium px-4 sm:px-0"
            style={{ lineHeight: "1.6" }}
          >
            ابزارهای قدرتمند برای خودکارسازی کامل فرآیند بازاریابی و افزایش
            فروش شما
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {features.map((feature, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <motion.div
                className="group rounded-2xl p-6 md:p-8 bg-white dark:bg-[#1E293B] hover:shadow-xl transition-all duration-300 hover:-translate-y-2 relative overflow-hidden"
                style={{
                  boxShadow: "var(--elevation-2)",
                  border: `2px solid ${feature.color}20`,
                }}
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{
                    background: `linear-gradient(90deg, transparent 0%, ${feature.color} 50%, transparent 100%)`,
                  }}
                />

                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at top right, ${feature.color}15, transparent 70%)`,
                  }}
                />

                <div className="relative z-10">
                  <div
                    className="w-14 md:w-16 h-14 md:h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform relative"
                    style={{
                      background: `linear-gradient(135deg, ${feature.color}20 0%, ${feature.color}10 100%)`,
                      boxShadow: `0 8px 24px ${feature.color}25`,
                    }}
                  >
                    <feature.icon
                      className="w-7 md:w-8 h-7 md:h-8"
                      style={{ color: feature.color }}
                    />
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
                  </div>

                  <h4
                    className="text-[1.375rem] md:text-[1.5rem] font-black mb-3 text-slate-900 dark:text-white"
                    style={{ lineHeight: "1.3" }}
                  >
                    {feature.title}
                  </h4>

                  <p
                    className="text-base text-slate-600 dark:text-slate-300 font-medium mb-5"
                    style={{ lineHeight: "1.6" }}
                  >
                    {feature.desc}
                  </p>

                  <div className="pt-4 border-t-2 border-slate-200 dark:border-slate-700">
                    <span
                      className="text-xs font-bold uppercase tracking-wider px-3 py-1.5 rounded-full inline-block"
                      style={{
                        background: `${feature.color}15`,
                        color: feature.color,
                      }}
                    >
                      {feature.emphasis === "automation" && "🤖 اتوماسیون"}
                      {feature.emphasis === "retention" && "🔁 بازگشت"}
                      {feature.emphasis === "conversion" && "📈 تبدیل"}
                    </span>
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
