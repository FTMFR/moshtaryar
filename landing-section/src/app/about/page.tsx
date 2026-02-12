import { LandingPageShell } from "@/components/landing/LandingPageShell";
import { Badge } from "@/components/ui/Badge";
import { Target, Users, Zap, Heart } from "lucide-react";

const values = [
  {
    icon: Target,
    title: "تمرکز روی نتیجه",
    desc: "ما فقط روی ابزارهایی کار می‌کنیم که نتایج قابل اندازه‌گیری برای کسب‌وکارها ایجاد کنند.",
    color: "#1E3A8A",
  },
  {
    icon: Users,
    title: "مشتری‌محوری",
    desc: "موفقیت شما، موفقیت ماست. تمام تصمیمات ما بر اساس نیازهای واقعی کسب‌وکارها گرفته می‌شود.",
    color: "#F97316",
  },
  {
    icon: Zap,
    title: "نوآوری مداوم",
    desc: "هر روز در حال بهبود و اضافه کردن ویژگی‌های جدید برای رقابتی‌تر کردن کسب‌وکار شما هستیم.",
    color: "#1E3A8A",
  },
  {
    icon: Heart,
    title: "شفافیت کامل",
    desc: "بدون هزینه پنهان، بدون قرارداد بلندمدت اجباری. همه چیز شفاف و صادقانه است.",
    color: "#F97316",
  },
];

const team = [
  { name: "علی محمدی", role: "مدیرعامل و بنیانگذار", color: "#1E3A8A" },
  { name: "سارا احمدی", role: "مدیر محصول", color: "#F97316" },
  { name: "رضا کریمی", role: "مدیر فنی", color: "#1E3A8A" },
  { name: "مریم رضایی", role: "مدیر بازاریابی", color: "#F97316" },
];

export default function About() {
  return (
    <LandingPageShell>
      <section className="py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white dark:from-[#1E293B] dark:to-[#0F172A]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#1E3A8A]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F97316]/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto">
            <Badge className="bg-[#1E3A8A] text-white border-0 font-bold text-sm px-5 py-2 mb-6 shadow-md">
              درباره ما
            </Badge>
            <h1
              className="text-[2.5rem] md:text-[3rem] font-black mb-6 text-slate-900 dark:text-white"
              style={{ lineHeight: "1.2" }}
            >
              ماموریت ما{" "}
              <span className="bg-gradient-to-r from-[#1E3A8A] to-[#F97316] bg-clip-text text-transparent">
                رشد کسب‌وکار شماست
              </span>
            </h1>
            <p
              className="text-lg text-slate-600 dark:text-slate-300 font-medium"
              style={{ lineHeight: "1.6" }}
            >
              مشتریار با هدف کمک به کسب‌وکارهای ایرانی برای افزایش فروش و
              بهبود ارتباط با مشتریان در سال 1401 تأسیس شد.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2
                  className="text-[2rem] font-black text-slate-900 dark:text-white mb-4"
                  style={{ lineHeight: "1.2" }}
                >
                  داستان ما
                </h2>
                <div
                  className="space-y-4 text-base text-slate-600 dark:text-slate-300 font-medium"
                  style={{ lineHeight: "1.7" }}
                >
                  <p>
                    مشتریار از یک مشکل واقعی شروع شد: کسب‌وکارهای کوچک و متوسط
                    ایرانی برای حفظ و بازگشت مشتریان با چالش‌های زیادی روبرو
                    بودند.
                  </p>
                  <p>
                    ما متوجه شدیم که ابزارهای موجود یا خیلی پیچیده هستند یا
                    خیلی گران. به همین دلیل تصمیم گرفتیم پلتفرمی بسازیم که هم
                    ساده باشد، هم مقرون‌به‌صرفه، و هم نتایج واقعی ایجاد کند.
                  </p>
                  <p>
                    امروز بیش از 12,000 کسب‌وکار به مشتریار اعتماد کرده‌اند و
                    روزانه میلیون‌ها پیام هدفمند از طریق پلتفرم ما ارسال
                    می‌شود.
                  </p>
                </div>
              </div>

              <div className="relative">
                <div className="bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] rounded-2xl p-8 text-white">
                  <div className="space-y-6">
                    <div>
                      <p className="text-[2.5rem] font-black mb-1">12,847</p>
                      <p className="text-base opacity-90">کسب‌وکار فعال</p>
                    </div>
                    <div>
                      <p className="text-[2.5rem] font-black mb-1">+68%</p>
                      <p className="text-base opacity-90">افزایش متوسط فروش</p>
                    </div>
                    <div>
                      <p className="text-[2.5rem] font-black mb-1">2.5M</p>
                      <p className="text-base opacity-90">پیام روزانه</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50 dark:bg-[#1E293B]/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2
              className="text-[2rem] font-black text-slate-900 dark:text-white mb-4"
              style={{ lineHeight: "1.2" }}
            >
              ارزش‌های ما
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 font-medium">
              اصولی که ما را هدایت می‌کنند
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, i) => {
              const Icon = value.icon;
              return (
                <div
                  key={i}
                  className="bg-white dark:bg-[#1E293B] rounded-xl p-6 border-2 border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all"
                >
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                    style={{ background: `${value.color}15` }}
                  >
                    <Icon
                      className="w-6 h-6"
                      style={{ color: value.color }}
                    />
                  </div>
                  <h4 className="text-lg font-black text-slate-900 dark:text-white mb-2">
                    {value.title}
                  </h4>
                  <p
                    className="text-sm text-slate-600 dark:text-slate-300 font-medium"
                    style={{ lineHeight: "1.6" }}
                  >
                    {value.desc}
                  </p>
                </div>
              );
            })}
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
              تیم ما
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 font-medium">
              افرادی که مشتریار را می‌سازند
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {team.map((member, i) => (
              <div key={i} className="text-center">
                <div
                  className="w-24 h-24 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-black"
                  style={{
                    background: `linear-gradient(135deg, ${member.color} 0%, ${member.color}dd 100%)`,
                  }}
                >
                  {member.name.charAt(0)}
                </div>
                <h4 className="text-lg font-black text-slate-900 dark:text-white mb-1">
                  {member.name}
                </h4>
                <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </LandingPageShell>
  );
}
