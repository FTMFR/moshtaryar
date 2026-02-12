import { Badge } from "@/components/ui/Badge";
import { Zap, Target, Bell } from "lucide-react";

export function HowItWorksSection() {
  const steps = [
    {
      step: "۰۱",
      title: "اتصال فروشگاه شما",
      desc: "با استفاده از API ساده یا افزونه آماده، فروشگاه خود را در کمتر از ۵ دقیقه متصل کنید",
      icon: Zap,
      color: "#1E3A8A",
    },
    {
      step: "۰۲",
      title: "تنظیم تریگرهای کمپین",
      desc: "کمپین‌های خودکار بر اساس رفتار مشتری تنظیم کنید: خرید، بازدید، سبد خرید رها شده و...",
      icon: Target,
      color: "#F97316",
    },
    {
      step: "۰۳",
      title: "زمان‌بندی نوتیفیکیشن‌ها",
      desc: "سیستم هوشمند ما بهترین زمان را برای ارسال پیام به هر مشتری تعیین می‌کند",
      icon: Bell,
      color: "#10B981",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-16 md:py-20 lg:py-24 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-orange-50/30 to-blue-50/20 dark:from-[#1E293B] dark:via-[#1E293B] dark:to-[#0F172A]" />
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            #1E3A8A,
            #1E3A8A 10px,
            transparent 10px,
            transparent 20px
          ), repeating-linear-gradient(
            -45deg,
            #F97316,
            #F97316 10px,
            transparent 10px,
            transparent 20px
          )`,
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-12 md:mb-16 max-w-3xl mx-auto">
          <Badge className="bg-[#F97316] text-white border-0 font-bold text-sm px-5 py-2 mb-6 shadow-md">
            نحوه کار
          </Badge>
          <h2
            className="text-[1.5rem] sm:text-[1.75rem] md:text-[2rem] font-black mb-4 text-slate-900 dark:text-white px-4 sm:px-0"
            style={{ lineHeight: "1.2" }}
          >
            شروع در{" "}
            <span className="bg-gradient-to-r from-[#F97316] to-[#EA580C] bg-clip-text text-transparent">
              ۳ مرحله ساده
            </span>
          </h2>
          <p
            className="text-base md:text-lg text-slate-600 dark:text-slate-300 font-medium px-4 sm:px-0"
            style={{ lineHeight: "1.6" }}
          >
            پیاده‌سازی سریع و آسان برای توسعه‌دهندگان و بازاریاب‌های دیجیتال
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-10 md:space-y-12">
          {steps.map((item, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row items-start gap-6 group"
            >
              <div
                className="flex-shrink-0 w-20 md:w-24 h-20 md:h-24 rounded-2xl flex items-center justify-center text-white text-2xl md:text-3xl font-black group-hover:scale-105 transition-transform relative overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${item.color} 0%, ${item.color}99 100%)`,
                  boxShadow: `0 12px 32px ${item.color}35, inset 0 -3px 6px rgba(0,0,0,0.15)`,
                }}
              >
                <span className="relative z-10">{item.step}</span>
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-white/25 to-transparent" />
              </div>

              <div className="flex-1 pt-0 sm:pt-2">
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-3">
                  <h4
                    className="text-[1.75rem] md:text-[2rem] font-black text-slate-900 dark:text-white"
                    style={{ lineHeight: "1.25" }}
                  >
                    {item.title}
                  </h4>
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center shadow-md"
                    style={{ background: `${item.color}20` }}
                  >
                    <item.icon
                      className="w-6 h-6"
                      style={{ color: item.color }}
                    />
                  </div>
                </div>
                <p
                  className="text-base md:text-lg text-slate-600 dark:text-slate-300 font-medium"
                  style={{ lineHeight: "1.6" }}
                >
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
