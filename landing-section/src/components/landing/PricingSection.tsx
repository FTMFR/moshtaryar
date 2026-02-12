"use client";

import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CheckCircle2 } from "lucide-react";

export function PricingSection() {
  const plans = [
    {
      name: "استارتر",
      price: "۴۹۰,۰۰۰",
      features: [
        "تا ۱,۰۰۰ مشتری",
        "۵ کمپین فعال",
        "پشتیبانی ایمیل",
        "گزارش‌های پایه",
      ],
      color: "#1E3A8A",
      popular: false,
    },
    {
      name: "حرفه‌ای",
      price: "۹۹۰,۰۰۰",
      features: [
        "تا ۱۰,۰۰۰ مشتری",
        "کمپین نامحدود",
        "پشتیبانی ۲۴/۷",
        "گزارش‌های پیشرفته",
        "دسترسی API",
      ],
      color: "#F97316",
      popular: true,
    },
    {
      name: "سازمانی",
      price: "۲,۹۹۰,۰۰۰",
      features: [
        "مشتری نامحدود",
        "کمپین نامحدود",
        "مدیر اختصاصی",
        "گزارش سفارشی",
        "آموزش اختصاصی",
      ],
      color: "#1E3A8A",
      popular: false,
    },
  ];

  return (
    <section
      id="pricing"
      className="py-16 md:py-20 lg:py-24 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/30 to-orange-50/20 dark:from-[#1E293B] dark:via-[#1E293B]/50 dark:to-[#0F172A]" />
      <div className="absolute inset-0">
        <div className="absolute top-0 right-1/3 w-64 md:w-96 h-64 md:h-96 bg-[#1E3A8A]/10 dark:bg-[#1E3A8A]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-64 md:w-96 h-64 md:h-96 bg-[#F97316]/10 dark:bg-[#F97316]/20 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-12 md:mb-16 max-w-3xl mx-auto">
          <Badge className="bg-[#1E3A8A] text-white border-0 font-bold text-sm px-5 py-2 mb-6 shadow-md">
            قیمت‌گذاری
          </Badge>
          <h2
            className="text-[2rem] sm:text-[2.25rem] md:text-[2.5rem] font-black mb-4 text-slate-900 dark:text-white px-4 sm:px-0"
            style={{ lineHeight: "1.2" }}
          >
            یک پلن{" "}
            <span className="bg-gradient-to-r from-[#1E3A8A] to-[#F97316] bg-clip-text text-transparent">
              مناسب
            </span>{" "}
            انتخاب کنید
          </h2>
          <p
            className="text-base md:text-lg text-slate-600 dark:text-slate-300 font-medium px-4 sm:px-0"
            style={{ lineHeight: "1.6" }}
          >
            قیمت‌گذاری شفاف و منصفانه برای هر سایز کسب‌وکار
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`group rounded-2xl p-6 md:p-8 border-2 bg-white dark:bg-[#1E293B] shadow-lg hover:shadow-xl transition-all duration-300 relative overflow-hidden ${
                plan.popular ? "scale-100 md:scale-105" : ""
              }`}
              style={{
                borderColor: plan.popular
                  ? plan.color
                  : "rgba(226, 232, 240, 0.5)",
                boxShadow: plan.popular
                  ? `var(--elevation-3), 0 0 0 2px ${plan.color}35`
                  : "var(--elevation-2)",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                if (!plan.popular) {
                  e.currentTarget.style.borderColor = plan.color;
                }
              }}
              onMouseLeave={(e) => {
                if (!plan.popular) {
                  e.currentTarget.style.borderColor =
                    "rgba(226, 232, 240, 0.5)";
                }
              }}
            >
              {plan.popular && (
                <>
                  <div
                    className="absolute top-0 left-0 right-0 h-1"
                    style={{ background: plan.color }}
                  />
                  <Badge className="absolute -top-3 right-1/2 translate-x-1/2 bg-[#F97316] text-white border-0 font-bold text-sm px-5 py-3 shadow-md">
                    محبوب‌ترین
                  </Badge>
                </>
              )}

              <div className={plan.popular ? "mt-16" : ""}>
                <h4
                  className="text-[1.75rem] md:text-[2rem] font-black mb-4 text-slate-900 dark:text-white"
                  style={{ lineHeight: "1.25" }}
                >
                  {plan.name}
                </h4>

                <div className="mb-6 md:mb-8">
                  <span
                    className="text-[1.75rem] md:text-[2rem] font-black"
                    style={{ color: plan.color, lineHeight: "1" }}
                  >
                    {plan.price}
                  </span>
                  <span className="text-sm text-slate-600 dark:text-slate-400 font-medium mr-1">
                    تومان/ماه
                  </span>
                </div>

                <Button
                  className={`w-full h-12 font-bold text-base mb-6 md:mb-8 ${
                    plan.popular
                      ? "text-white shadow-lg hover:shadow-xl"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200 dark:hover:bg-slate-700"
                  }`}
                  style={
                    plan.popular
                      ? {
                          background: `linear-gradient(135deg, ${plan.color} 0%, ${plan.color}dd 100%)`,
                        }
                      : undefined
                  }
                >
                  شروع رایگان
                </Button>

                <div className="space-y-3">
                  {plan.features.map((feature, j) => (
                    <div key={j} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#10B981] flex-shrink-0" />
                      <span
                        className="text-base text-slate-700 dark:text-slate-300 font-medium"
                        style={{ lineHeight: "1.5" }}
                      >
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
