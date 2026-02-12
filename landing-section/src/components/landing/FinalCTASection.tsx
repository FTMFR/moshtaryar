import { Button } from "@/components/ui/Button";
import { Zap } from "lucide-react";

export function FinalCTASection() {
  return (
    <section className="py-16 md:py-20 lg:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#1E3A8A] via-[#1E3A8A] to-[#F97316]" />
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 right-10 w-48 md:w-72 h-48 md:h-72 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-10 left-10 w-64 md:w-96 h-64 md:h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 md:w-64 h-40 md:h-64 bg-[#10B981]/60 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-3xl mx-auto text-center">
          <h2
            className="text-[2rem] sm:text-[2.25rem] md:text-[2.5rem] font-black mb-4 md:mb-6 text-white px-4 sm:px-0"
            style={{ lineHeight: "1.2" }}
          >
            آماده برای شروع هستید؟
          </h2>
          <p
            className="text-lg md:text-xl text-white/95 mb-8 md:mb-10 font-medium px-4 sm:px-0"
            style={{ lineHeight: "1.5" }}
          >
            امروز شروع کنید و نرخ تبدیل خود را تا 68% افزایش دهید
          </p>

          <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center mb-6 md:mb-8 px-4 sm:px-0">
            <Button
              size="lg"
              className="text-base md:text-lg h-12 md:h-14 px-8 md:px-12 font-bold bg-white text-[#1E3A8A] hover:bg-slate-100 shadow-xl hover:scale-105 transition-all w-full sm:w-auto"
            >
              <Zap className="w-5 h-5 ml-2" />
              شروع رایگان
            </Button>
            <Button
              size="lg"
              className="text-base md:text-lg h-12 md:h-14 px-8 md:px-12 font-bold bg-slate-900 text-white border-2 border-slate-700 hover:bg-slate-800 hover:border-slate-600 shadow-xl hover:scale-105 transition-all w-full sm:w-auto"
            >
              تماس با فروش
            </Button>
          </div>

          <p
            className="text-white/90 font-medium text-sm px-4 sm:px-0"
            style={{ lineHeight: "1.5" }}
          >
            ✓ بدون کارت اعتباری • ✓ راه‌اندازی رایگان • ✓ لغو در هر زمان
          </p>
        </div>
      </div>
    </section>
  );
}
