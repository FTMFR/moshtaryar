import { Badge } from "@/components/ui/Badge";
import { Star } from "lucide-react";

export function TestimonialsSection() {
  const testimonials = [
    {
      name: "علی احمدی",
      role: "مدیرعامل فروشگاه دیجیتال",
      text: "با مشتریار فروش ما ۳ برابر شد. واقعاً شگفت‌انگیز است!",
      rating: 5,
      color: "#1E3A8A",
    },
    {
      name: "سارا رضایی",
      role: "مدیر بازاریابی",
      text: "بهترین پلتفرم اتوماسیون که تا حالا استفاده کردم. پشتیبانی عالی دارند.",
      rating: 5,
      color: "#F97316",
    },
    {
      name: "محمد کریمی",
      role: "صاحب استارتاپ",
      text: "در عرض ۲ هفته نرخ بازگشت مشتریان ما ۶۰٪ افزایش پیدا کرد.",
      rating: 5,
      color: "#1E3A8A",
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-16 md:py-20 lg:py-24 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-white dark:bg-[#0F172A]" />
      <div
        className="absolute inset-0 opacity-[0.04] dark:opacity-[0.02]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, #10B981 2px, transparent 0)",
          backgroundSize: "50px 50px",
        }}
      />
      <div className="absolute top-0 left-0 w-1/3 h-1/2 bg-gradient-to-br from-green-100/40 to-transparent dark:from-green-900/10 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-1/3 h-1/2 bg-gradient-to-tl from-blue-100/40 to-transparent dark:from-blue-900/10 blur-3xl" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center mb-12 md:mb-16 max-w-3xl mx-auto">
          <Badge className="bg-[#10B981] text-white border-0 font-bold text-sm px-5 py-2 mb-6 shadow-md">
            نظرات مشتریان
          </Badge>
          <h2
            className="text-[2rem] sm:text-[2.25rem] md:text-[2.5rem] font-black mb-4 text-slate-900 dark:text-white px-4 sm:px-0"
            style={{ lineHeight: "1.2" }}
          >
            <span className="bg-gradient-to-r from-[#10B981] to-[#059669] bg-clip-text text-transparent">
              مشتریان ما چه می‌گویند؟
            </span>
          </h2>
          <p
            className="text-base md:text-lg text-slate-600 dark:text-slate-300 font-medium px-4 sm:px-0"
            style={{ lineHeight: "1.6" }}
          >
            بازخورد واقعی از کسب‌وکارهای موفق
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, i) => (
            <div
              key={i}
              className="rounded-2xl p-6 md:p-8 border-2 bg-white dark:bg-[#1E293B] hover:shadow-xl transition-all hover:-translate-y-2 relative overflow-hidden group"
              style={{
                borderColor: `${testimonial.color}30`,
                boxShadow: "var(--elevation-2)",
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-1"
                style={{ background: testimonial.color }}
              />

              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                style={{
                  background: `radial-gradient(circle at top right, ${testimonial.color}15, transparent 70%)`,
                }}
              />

              <div className="relative z-10">
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star
                      key={j}
                      className="w-5 h-5 fill-[#F97316] text-[#F97316]"
                    />
                  ))}
                </div>

                <p
                  className="text-base md:text-lg text-slate-700 dark:text-slate-200 mb-8 font-medium"
                  style={{ lineHeight: "1.6" }}
                >
                  &quot;{testimonial.text}&quot;
                </p>

                <div className="flex items-center gap-4">
                  <div
                    className="w-12 md:w-14 h-12 md:h-14 rounded-full shadow-md relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${testimonial.color} 0%, ${testimonial.color}cc 100%)`,
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-white/25 to-transparent" />
                  </div>
                  <div>
                    <p
                      className="font-black text-slate-900 dark:text-white text-lg"
                      style={{ lineHeight: "1.3" }}
                    >
                      {testimonial.name}
                    </p>
                    <p
                      className="text-sm text-slate-600 dark:text-slate-400 font-medium"
                      style={{ lineHeight: "1.5" }}
                    >
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
