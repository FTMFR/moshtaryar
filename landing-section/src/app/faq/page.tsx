import Link from "next/link";
import { LandingPageShell } from "@/components/landing/LandingPageShell";
import { FAQAccordion } from "@/components/landing/FAQAccordion";
import { Badge } from "@/components/ui/Badge";

const faqs = [
  {
    question: "مشتریار چیست و چگونه کار می‌کند؟",
    answer:
      "مشتریار یک پلتفرم اتوماسیون بازاریابی است که به کسب‌وکارها کمک می‌کند تا با ارسال خودکار پیام‌ها و کمپین‌های هدفمند، مشتریان را برای خرید مجدد ترغیب کنند. سیستم ما بر اساس رفتار مشتری، زمان‌بندی بهینه را برای ارسال پیام تعیین می‌کند.",
  },
  {
    question: "آیا نیاز به دانش فنی برای استفاده از مشتریار دارم؟",
    answer:
      "خیر! رابط کاربری مشتریار به گونه‌ای طراحی شده که حتی افراد بدون دانش فنی هم می‌توانند به راحتی از آن استفاده کنند. تنها کافی است کمپین خود را تنظیم کنید و بقیه کارها را به سیستم خودکار ما بسپارید.",
  },
  {
    question: "آیا می‌توانم قبل از پرداخت، مشتریار را امتحان کنم؟",
    answer:
      "بله! ما 14 روز دوره رایگان بدون نیاز به کارت اعتباری ارائه می‌دهیم. می‌توانید تمام ویژگی‌های پلن حرفه‌ای را به صورت کامل تست کنید و سپس تصمیم بگیرید.",
  },
  {
    question: "چه نوع کسب‌وکارهایی می‌توانند از مشتریار استفاده کنند؟",
    answer:
      "مشتریار برای انواع کسب‌وکارها مناسب است: فروشگاه‌های آنلاین، خدمات دیجیتال، آموزشگاه‌ها، کلینیک‌ها، رستوران‌ها، و هر کسب‌وکاری که می‌خواهد نرخ بازگشت مشتریان خود را افزایش دهد.",
  },
  {
    question: "چگونه می‌توانم کمپین خود را راه‌اندازی کنم؟",
    answer:
      "راه‌اندازی کمپین در مشتریار فوق‌العاده آسان است: 1) مشتریان خود را وارد سیستم کنید 2) متن پیام و پیشنهاد خود را بنویسید 3) بازه زمانی ارسال را تعیین کنید 4) کمپین را فعال کنید. سیستم به صورت خودکار بقیه کارها را انجام می‌دهد.",
  },
  {
    question: "آیا می‌توانم پلن خود را تغییر دهم؟",
    answer:
      "بله، شما می‌توانید در هر زمان پلن خود را ارتقا یا کاهش دهید. تغییرات از ابتدای دوره بعدی اعمال می‌شود و هیچ هزینه اضافی دریافت نمی‌شود.",
  },
  {
    question: "چگونه از امنیت اطلاعات مشتریان اطمینان حاصل می‌کنم؟",
    answer:
      "امنیت داده‌ها برای ما اولویت اول است. تمام اطلاعات با استانداردهای رمزنگاری بین‌المللی محافظت می‌شوند و سرورهای ما دارای گواهینامه‌های امنیتی معتبر هستند. ما هیچ‌گاه اطلاعات شما را با شخص ثالث به اشتراک نمی‌گذاریم.",
  },
  {
    question: "پشتیبانی مشتریار چگونه است؟",
    answer:
      "تیم پشتیبانی ما آماده کمک به شماست: پلن استارتر (پشتیبانی ایمیل)، پلن حرفه‌ای (پشتیبانی 24/7 چت و تلفن)، پلن سازمانی (مدیر اختصاصی). همچنین مرکز راهنما و ویدیوهای آموزشی کامل در دسترس است.",
  },
];

export default function FAQ() {
  return (
    <LandingPageShell>
      <section className="py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white dark:from-[#1E293B] dark:to-[#0F172A]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#1E3A8A]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F97316]/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto">
            <Badge className="bg-[#1E3A8A] text-white border-0 font-bold text-sm px-5 py-2 mb-6 shadow-md">
              سوالات متداول
            </Badge>
            <h1
              className="text-[2.5rem] md:text-[3rem] font-black mb-6 text-slate-900 dark:text-white"
              style={{ lineHeight: "1.2" }}
            >
              پاسخ سوالات شما
            </h1>
            <p
              className="text-lg text-slate-600 dark:text-slate-300 font-medium"
              style={{ lineHeight: "1.6" }}
            >
              هر چیزی که باید درباره مشتریار بدانید
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <FAQAccordion faqs={faqs} />
        </div>
      </section>

      <section className="py-16 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] rounded-2xl p-8 md:p-12 text-white">
            <h2
              className="text-[2rem] font-black mb-4"
              style={{ lineHeight: "1.2" }}
            >
              سوال دیگری دارید؟
            </h2>
            <p className="text-lg mb-6 opacity-95" style={{ lineHeight: "1.5" }}>
              تیم پشتیبانی ما آماده پاسخگویی است
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-white text-[#1E3A8A] font-bold rounded-lg hover:shadow-xl transition-all hover:scale-105"
            >
              تماس با ما
            </Link>
          </div>
        </div>
      </section>
    </LandingPageShell>
  );
}
