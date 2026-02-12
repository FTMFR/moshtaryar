import { LandingPageShell } from "@/components/landing/LandingPageShell";
import { PricingSection } from "@/components/landing/PricingSection";
import { Badge } from "@/components/ui/Badge";
import { CheckCircle2, X } from "lucide-react";

const comparisonFeatures = [
  {
    category: "عملکرد اصلی",
    features: [
      {
        name: "تعداد مشتریان",
        starter: "1,000",
        pro: "10,000",
        enterprise: "نامحدود",
      },
      {
        name: "کمپین‌های فعال",
        starter: "5",
        pro: "نامحدود",
        enterprise: "نامحدود",
      },
      {
        name: "ارسال پیام ماهانه",
        starter: "10,000",
        pro: "100,000",
        enterprise: "نامحدود",
      },
      {
        name: "سگمنت‌بندی خودکار",
        starter: true,
        pro: true,
        enterprise: true,
      },
    ],
  },
  {
    category: "گزارش‌ها و آنالیز",
    features: [
      { name: "گزارش‌های پایه", starter: true, pro: true, enterprise: true },
      {
        name: "گزارش‌های پیشرفته",
        starter: false,
        pro: true,
        enterprise: true,
      },
      {
        name: "گزارش سفارشی",
        starter: false,
        pro: false,
        enterprise: true,
      },
      {
        name: "داشبورد لحظه‌ای",
        starter: false,
        pro: true,
        enterprise: true,
      },
    ],
  },
  {
    category: "پشتیبانی",
    features: [
      { name: "پشتیبانی ایمیل", starter: true, pro: true, enterprise: true },
      {
        name: "پشتیبانی چت و تلفن 24/7",
        starter: false,
        pro: true,
        enterprise: true,
      },
      {
        name: "مدیر اختصاصی",
        starter: false,
        pro: false,
        enterprise: true,
      },
      {
        name: "آموزش اختصاصی",
        starter: false,
        pro: false,
        enterprise: true,
      },
    ],
  },
  {
    category: "ویژگی‌های پیشرفته",
    features: [
      { name: "دسترسی API", starter: false, pro: true, enterprise: true },
      { name: "Webhook", starter: false, pro: true, enterprise: true },
      {
        name: "اولویت در پردازش",
        starter: false,
        pro: false,
        enterprise: true,
      },
      {
        name: "SLA تضمین شده",
        starter: false,
        pro: false,
        enterprise: true,
      },
    ],
  },
];

function ComparisonValue({
  value,
}: {
  value: string | number | boolean;
}) {
  if (typeof value === "boolean") {
    return value ? (
      <CheckCircle2 className="w-5 h-5 text-[#10B981] mx-auto" />
    ) : (
      <X className="w-5 h-5 text-slate-300 dark:text-slate-600 mx-auto" />
    );
  }
  return (
    <span className="text-sm font-bold text-slate-900 dark:text-white">
      {value}
    </span>
  );
}

export default function Pricing() {
  return (
    <LandingPageShell>
      <section className="py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white dark:from-[#1E293B] dark:to-[#0F172A]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#1E3A8A]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F97316]/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto">
            <Badge className="bg-[#1E3A8A] text-white border-0 font-bold text-sm px-5 py-2 mb-6 shadow-md">
              قیمت‌گذاری
            </Badge>
            <h1
              className="text-[2.5rem] md:text-[3rem] font-black mb-6 text-slate-900 dark:text-white"
              style={{ lineHeight: "1.2" }}
            >
              پلن{" "}
              <span className="bg-gradient-to-r from-[#1E3A8A] to-[#F97316] bg-clip-text text-transparent">
                مناسب
              </span>{" "}
              خود را انتخاب کنید
            </h1>
            <p
              className="text-lg text-slate-600 dark:text-slate-300 font-medium"
              style={{ lineHeight: "1.6" }}
            >
              قیمت‌گذاری شفاف و منصفانه برای هر اندازه کسب‌وکار
            </p>
          </div>
        </div>
      </section>

      <PricingSection />

      <section className="py-16 bg-slate-50 dark:bg-[#1E293B]/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="text-[2rem] font-black text-slate-900 dark:text-white mb-4"
              style={{ lineHeight: "1.2" }}
            >
              مقایسه کامل پلن‌ها
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 font-medium">
              تمام ویژگی‌ها در یک نگاه
            </p>
          </div>

          <div className="max-w-5xl mx-auto overflow-x-auto">
            <div className="bg-white dark:bg-[#1E293B] rounded-2xl border-2 border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="grid grid-cols-4 gap-4 p-6 bg-slate-100 dark:bg-slate-800/50 border-b-2 border-slate-200 dark:border-slate-700">
                <div className="text-sm font-black text-slate-900 dark:text-white">
                  ویژگی
                </div>
                <div className="text-center text-sm font-black text-slate-900 dark:text-white">
                  استارتر
                </div>
                <div className="text-center text-sm font-black text-slate-900 dark:text-white">
                  حرفه‌ای
                </div>
                <div className="text-center text-sm font-black text-slate-900 dark:text-white">
                  سازمانی
                </div>
              </div>

              {comparisonFeatures.map((category, catIndex) => (
                <div key={catIndex}>
                  <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/30">
                    <h4 className="text-base font-black text-slate-900 dark:text-white">
                      {category.category}
                    </h4>
                  </div>
                  {category.features.map((feature, featIndex) => (
                    <div
                      key={featIndex}
                      className="grid grid-cols-4 gap-4 p-4 border-t border-slate-200 dark:border-slate-700"
                    >
                      <div className="text-sm font-medium text-slate-600 dark:text-slate-300">
                        {feature.name}
                      </div>
                      <div className="text-center">
                        <ComparisonValue value={feature.starter} />
                      </div>
                      <div className="text-center">
                        <ComparisonValue value={feature.pro} />
                      </div>
                      <div className="text-center">
                        <ComparisonValue value={feature.enterprise} />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="text-[2rem] font-black text-slate-900 dark:text-white mb-4"
              style={{ lineHeight: "1.2" }}
            >
              سوالات متداول
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-4">
            {[
              {
                q: "آیا می‌توانم پلن خود را تغییر دهم؟",
                a: "بله، می‌توانید در هر زمان پلن خود را ارتقا یا کاهش دهید.",
              },
              {
                q: "آیا هزینه راه‌اندازی دارد؟",
                a: "خیر، هیچ هزینه راه‌اندازی یا پنهانی وجود ندارد.",
              },
              {
                q: "چگونه پرداخت کنم؟",
                a: "پرداخت از طریق درگاه بانکی معتبر به صورت ماهانه یا سالانه.",
              },
            ].map((faq, i) => (
              <div
                key={i}
                className="bg-white dark:bg-[#1E293B] rounded-xl p-6 border-2 border-slate-200 dark:border-slate-700"
              >
                <h4 className="text-lg font-black text-slate-900 dark:text-white mb-2">
                  {faq.q}
                </h4>
                <p className="text-base text-slate-600 dark:text-slate-300 font-medium">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </LandingPageShell>
  );
}
