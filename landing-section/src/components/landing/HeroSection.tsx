"use client";

import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  Zap,
  BarChart3,
  Sparkles,
  Shield,
  CheckCircle2,
  Clock,
  TrendingUp,
  Award,
} from "lucide-react";
import { ThreeBackground } from "./ThreeBackground";
import { motion } from "motion/react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24 lg:py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50/40 dark:from-[#0F172A] dark:via-[#1E293B] dark:to-[#1E3A8A]/10">
      <ThreeBackground />

      <div className="absolute inset-0">
        <div className="absolute top-10 md:top-20 right-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] bg-gradient-to-br from-[#1E3A8A]/20 to-[#1E3A8A]/10 dark:from-[#1E3A8A]/30 dark:to-[#1E3A8A]/20 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-0 left-0 w-[350px] md:w-[500px] h-[350px] md:h-[500px] bg-gradient-to-tr from-[#F97316]/20 to-[#F97316]/10 dark:from-[#F97316]/30 dark:to-[#F97316]/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div
        className="absolute inset-0 opacity-[0.05] dark:opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #1E3A8A 1.5px, transparent 1.5px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center max-w-7xl mx-auto">
          <motion.div
            className="text-center lg:text-right"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 md:py-2.5 rounded-full bg-gradient-to-r from-[#1E3A8A]/10 to-[#F97316]/10 border-2 border-[#1E3A8A]/30 dark:border-white/20 backdrop-blur-xl mb-6 shadow-lg"
              style={{ boxShadow: "var(--elevation-2)" }}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Sparkles className="w-4 md:w-5 h-4 md:h-5 text-[#F97316]" />
              <span className="font-semibold text-sm md:text-base bg-gradient-to-r from-[#1E3A8A] to-[#F97316] bg-clip-text text-transparent">
                پلتفرم اتوماسیون بازاریابی
              </span>
              <Badge className="bg-[#10B981] text-white border-0 font-bold text-xs shadow-sm">
                جدید
              </Badge>
            </motion.div>

            <h1 className="mb-6" style={{ lineHeight: "1.2" }}>
              <span className="block mb-3 font-black text-slate-900 dark:text-white text-[1.75rem] sm:text-[2rem] md:text-[2.5rem]">
                افزایش فروش تکراری تا{" "}
                <span className="bg-gradient-to-r from-[#F97316] via-[#EA580C] to-[#F97316] bg-clip-text text-transparent">
                  ۶۸٪
                </span>
              </span>
              <span
                className="block text-slate-700 dark:text-slate-200 font-semibold text-[1.125rem] sm:text-[1.25rem] md:text-[1.5rem]"
                style={{ lineHeight: "1.3" }}
              >
                با ارسال خودکار نوتیفیکیشن خرید مجدد
              </span>
            </h1>

            <p
              className="text-base md:text-lg max-w-xl mx-auto lg:mx-0 mb-8 font-medium px-4 lg:px-0 text-slate-600 dark:text-slate-300"
              style={{ lineHeight: "1.6" }}
            >
              کمپین‌های زمان‌بندی شده بر اساس رفتار مشتری → بازگشت خودکار
              مشتری →{" "}
              <span className="font-bold text-[#1E3A8A] dark:text-[#3B82F6]">
                درآمد مستمر
              </span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8 px-4 lg:px-0">
              <Button
                size="lg"
                className="text-base h-12 px-6 font-bold text-white shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all relative overflow-hidden group w-full sm:w-auto"
                style={{
                  background:
                    "linear-gradient(135deg, #F97316 0%, #EA580C 100%)",
                }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  <Zap className="w-4 h-4" />
                  شروع رایگان
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-base h-12 px-6 font-semibold border-2 border-slate-300 dark:border-slate-600 text-slate-900 dark:text-white hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white transition-all shadow-md hover:shadow-lg w-full sm:w-auto"
              >
                <BarChart3 className="w-4 h-4 ml-2" />
                محاسبه ROI
              </Button>
            </div>

            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-6 text-sm text-slate-600 dark:text-slate-300 font-medium px-4 lg:px-0">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#10B981]/20 dark:bg-[#10B981]/30 flex items-center justify-center shadow-sm">
                  <Shield className="w-4 h-4 text-[#10B981]" />
                </div>
                <span className="text-sm">رمزگذاری بانکی</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#10B981]/20 dark:bg-[#10B981]/30 flex items-center justify-center shadow-sm">
                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                </div>
                <span className="text-sm">۹۹.۹٪ آپتایم</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#10B981]/20 dark:bg-[#10B981]/30 flex items-center justify-center shadow-sm">
                  <Clock className="w-4 h-4 text-[#10B981]" />
                </div>
                <span className="text-sm">نصب ۵ دقیقه‌ای</span>
              </div>
            </div>
          </motion.div>

          <div className="lg:order-last order-first relative">
            <div
              className="absolute -top-10 -right-6 bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] text-white rounded-xl p-3 shadow-2xl z-20 hidden md:block"
              style={{ animation: "float 3s ease-in-out infinite" }}
            >
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs opacity-90 leading-tight font-medium">
                    اتوماسیون
                  </p>
                  <p className="text-base font-black leading-tight">۲۴/۷</p>
                </div>
              </div>
            </div>

            <div
              className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 rounded-xl p-3 shadow-2xl border-2 border-[#10B981] z-20 hidden md:block"
              style={{ animation: "float 3s ease-in-out infinite 1.5s" }}
            >
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5] dark:from-[#10B981]/20 dark:to-[#059669]/20 rounded-lg flex items-center justify-center">
                  <Award className="w-5 h-5 text-[#10B981]" />
                </div>
                <div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-tight font-medium">
                    رضایت مشتری
                  </p>
                  <p className="text-base font-black text-slate-900 dark:text-white leading-tight">
                    ۹۸٪
                  </p>
                </div>
              </div>
            </div>

            <div
              className="rounded-2xl overflow-hidden shadow-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-[#1E293B] relative"
              style={{ boxShadow: "var(--elevation-4)" }}
            >
              <div className="p-5 border-b-2 border-slate-200 dark:border-slate-700 flex items-center justify-between bg-gradient-to-br from-slate-50 to-white dark:from-[#1E293B] dark:to-[#0F172A]">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shadow-md"
                    style={{
                      background:
                        "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)",
                    }}
                  >
                    <BarChart3 className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h4
                      className="text-base font-black text-slate-900 dark:text-white"
                      style={{ lineHeight: "1.2" }}
                    >
                      داشبورد تحلیلی
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                      آمار لحظه‌ای
                    </p>
                  </div>
                </div>
                <Badge className="bg-[#10B981]/20 text-[#10B981] border-2 border-[#10B981]/30 font-bold text-xs px-3 py-1 shadow-sm">
                  فعال
                </Badge>
              </div>

              <div className="p-5 grid grid-cols-3 gap-3">
                {[
                  {
                    icon: BarChart3,
                    label: "مشتریان",
                    value: "۱۲.۸هزار",
                    color: "#1E3A8A",
                  },
                  {
                    icon: TrendingUp,
                    label: "تبدیل",
                    value: "۶۸٪",
                    color: "#F97316",
                  },
                  {
                    icon: CheckCircle2,
                    label: "درآمد",
                    value: "۴۵م تومان",
                    color: "#10B981",
                  },
                ].map((stat, i) => (
                  <div
                    key={i}
                    className="rounded-xl p-3 border-2 shadow-sm"
                    style={{
                      background: `linear-gradient(135deg, ${stat.color}08 0%, ${stat.color}03 100%)`,
                      borderColor: `${stat.color}20`,
                    }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div
                        className="w-7 h-7 rounded-lg flex items-center justify-center"
                        style={{ background: `${stat.color}15` }}
                      >
                        <stat.icon
                          className="w-4 h-4"
                          style={{ color: stat.color }}
                        />
                      </div>
                    </div>
                    <div
                      className="text-xl font-black mb-1"
                      style={{ color: stat.color, lineHeight: "1" }}
                    >
                      {stat.value}
                    </div>
                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              <div
                className="mx-5 mb-5 rounded-xl p-4 border-2 shadow-sm"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(249, 115, 22, 0.1) 0%, rgba(234, 88, 12, 0.05) 100%)",
                  borderColor: "rgba(249, 115, 22, 0.3)",
                }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🎁</span>
                    <div>
                      <p
                        className="text-sm font-black text-slate-900 dark:text-white"
                        style={{ lineHeight: "1.2" }}
                      >
                        کمپین بهاری
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                        در حال اجرا
                      </p>
                    </div>
                  </div>
                  <span className="text-lg font-black text-[#F97316]">
                    ۷۸٪
                  </span>
                </div>
                <div className="h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: "78%",
                      background:
                        "linear-gradient(90deg, #F97316 0%, #EA580C 100%)",
                    }}
                  />
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-2">
                  ۷,۸۴۵ از ۱۰,۰۰۰ هدف
                </p>
              </div>
            </div>
      </div>
    </div>
  </div>
    </section>
  );
}
