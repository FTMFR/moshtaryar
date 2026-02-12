import { Users, TrendingUp, Mail, Shield } from "lucide-react";

export function StatsSection() {
  const stats = [
    {
      value: "12,847",
      label: "کسب‌وکار فعال",
      sublabel: "در سراسر کشور",
      icon: Users,
      color: "#1E3A8A",
    },
    {
      value: "+68%",
      label: "افزایش متوسط تبدیل",
      sublabel: "در 90 روز اول",
      icon: TrendingUp,
      color: "#10B981",
    },
    {
      value: "2.5M",
      label: "پیام ارسالی روزانه",
      sublabel: "با نرخ موفقیت 89%",
      icon: Mail,
      color: "#F97316",
    },
    {
      value: "99.9%",
      label: "آپتایم و پایداری",
      sublabel: "تضمین شده",
      icon: Shield,
      color: "#1E3A8A",
    },
  ];

  return (
    <section className="py-16 md:py-20 lg:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/60 via-orange-50/40 to-green-50/50 dark:from-[#1E3A8A]/10 dark:via-[#F97316]/5 dark:to-[#10B981]/5" />
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-64 md:w-96 h-64 md:h-96 bg-[#1E3A8A]/15 dark:bg-[#3B82F6]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-64 md:w-96 h-64 md:h-96 bg-[#F97316]/15 dark:bg-[#F97316]/20 rounded-full blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.15] dark:opacity-[0.08]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 2px 2px, rgba(30, 58, 138, 0.2) 1px, transparent 0)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-12 md:mb-16 max-w-3xl mx-auto">
          <h2
            className="text-[2rem] sm:text-[2.25rem] md:text-[2.5rem] font-black mb-4 text-slate-900 dark:text-white"
            style={{ lineHeight: "1.2" }}
          >
            نتایج قابل اندازه‌گیری{" "}
            <span className="bg-gradient-to-r from-[#F97316] to-[#EA580C] bg-clip-text text-transparent">
              برای کسب‌وکار شما
            </span>
          </h2>
          <p
            className="text-base md:text-lg text-slate-600 dark:text-slate-300 font-medium"
            style={{ lineHeight: "1.6" }}
          >
            آمار واقعی از مشتریان موفق ما
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {stats.map((stat, i) => (
            <div key={i} className="relative group">
              <div
                className="bg-white dark:bg-[#1E293B] rounded-2xl p-6 border-2 border-slate-200 dark:border-slate-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 relative overflow-hidden flex flex-col"
                style={{
                  minHeight: "240px",
                  maxHeight: "240px",
                  height: "240px",
                }}
              >
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `radial-gradient(circle at top right, ${stat.color}15, transparent 60%)`,
                  }}
                />

                <div className="relative z-10 flex flex-col h-full">
                  <div
                    className="inline-flex w-14 h-14 rounded-xl items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform flex-shrink-0"
                    style={{
                      background: `${stat.color}15`,
                      boxShadow: `0 8px 24px ${stat.color}20`,
                    }}
                  >
                    <stat.icon
                      className="w-7 h-7"
                      style={{ color: stat.color }}
                    />
                  </div>

                  <div
                    className="text-[2.5rem] font-black mb-3 flex-shrink-0 leading-none"
                    style={{ color: stat.color }}
                  >
                    {stat.value}
                  </div>

                  <p
                    className="text-base font-bold text-slate-900 dark:text-white mb-2 flex-shrink-0"
                    style={{ lineHeight: "1.3", minHeight: "42px" }}
                  >
                    {stat.label}
                  </p>

                  <p
                    className="text-sm font-medium text-slate-600 dark:text-slate-400 flex-shrink-0"
                    style={{ lineHeight: "1.4" }}
                  >
                    {stat.sublabel}
                  </p>
                </div>

                <div
                  className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl"
                  style={{
                    background: `linear-gradient(90deg, ${stat.color} 0%, ${stat.color}80 100%)`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
