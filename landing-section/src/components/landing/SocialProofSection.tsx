"use client";

export function SocialProofSection() {
  const companies = [
    { name: "دیجی‌کالا", color: "#1E3A8A" },
    { name: "اسنپ", color: "#F97316" },
    { name: "تپسی", color: "#1E3A8A" },
    { name: "کافه‌بازار", color: "#F97316" },
    { name: "بامیلو", color: "#1E3A8A" },
    { name: "ترب", color: "#F97316" },
  ];

  return (
    <section className="py-12 md:py-16 relative overflow-hidden border-y-2 border-slate-200 dark:border-slate-800">
      <div className="absolute inset-0 bg-gradient-to-r from-slate-100 via-white to-slate-100 dark:from-[#1E293B] dark:via-[#0F172A] dark:to-[#1E293B]" />
      <div
        className="absolute inset-0 opacity-[0.03] dark:opacity-[0.02]"
        style={{
          backgroundImage:
            "linear-gradient(30deg, #1E3A8A 12%, transparent 12.5%, transparent 87%, #1E3A8A 87.5%, #1E3A8A), linear-gradient(150deg, #1E3A8A 12%, transparent 12.5%, transparent 87%, #1E3A8A 87.5%, #1E3A8A), linear-gradient(30deg, #1E3A8A 12%, transparent 12.5%, transparent 87%, #1E3A8A 87.5%, #1E3A8A), linear-gradient(150deg, #1E3A8A 12%, transparent 12.5%, transparent 87%, #1E3A8A 87.5%, #1E3A8A)",
          backgroundSize: "80px 140px",
          backgroundPosition: "0 0, 0 0, 40px 70px, 40px 70px",
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <p
          className="text-center text-sm md:text-base font-bold tracking-wider uppercase text-slate-500 dark:text-slate-400 mb-8"
          style={{ lineHeight: "1.4" }}
        >
          بیش از 12,000 کسب‌وکار پیشرو به ما اعتماد می‌کنند
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
          {companies.map((company, i) => (
            <div
              key={i}
              className="text-xl md:text-2xl lg:text-3xl font-black text-slate-400 dark:text-slate-600 hover:scale-110 transition-all duration-300 cursor-pointer grayscale hover:grayscale-0"
              style={{ transition: "all 0.3s ease" }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = company.color;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "";
              }}
            >
              {company.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
