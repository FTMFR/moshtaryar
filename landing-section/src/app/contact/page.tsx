import Link from "next/link";
import { LandingPageShell } from "@/components/landing/LandingPageShell";
import { ContactForm } from "@/components/landing/ContactForm";
import { Badge } from "@/components/ui/Badge";
import { Mail, Phone, MapPin } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "ایمیل",
    value: "support@moshtariyar.com",
    link: "mailto:support@moshtariyar.com",
    color: "#1E3A8A",
  },
  {
    icon: Phone,
    title: "تلفن",
    value: "021-12345678",
    link: "tel:02112345678",
    color: "#F97316",
  },
  {
    icon: MapPin,
    title: "آدرس",
    value: "تهران، خیابان ولیعصر، پلاک 1234",
    link: "#",
    color: "#1E3A8A",
  },
];

export default function Contact() {
  return (
    <LandingPageShell>
      <section className="py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white dark:from-[#1E293B] dark:to-[#0F172A]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#1E3A8A]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F97316]/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center max-w-3xl mx-auto">
            <Badge className="bg-[#1E3A8A] text-white border-0 font-bold text-sm px-5 py-2 mb-6 shadow-md">
              تماس با ما
            </Badge>
            <h1
              className="text-[2.5rem] md:text-[3rem] font-black mb-6 text-slate-900 dark:text-white"
              style={{ lineHeight: "1.2" }}
            >
              آماده{" "}
              <span className="bg-gradient-to-r from-[#1E3A8A] to-[#F97316] bg-clip-text text-transparent">
                پاسخگویی
              </span>{" "}
              هستیم
            </h1>
            <p
              className="text-lg text-slate-600 dark:text-slate-300 font-medium"
              style={{ lineHeight: "1.6" }}
            >
              سوال، پیشنهاد یا نیاز به کمک دارید؟ تیم ما در خدمت شماست
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-16">
            {contactInfo.map((info, i) => (
              <a
                key={i}
                href={info.link}
                className="bg-white dark:bg-[#1E293B] rounded-xl p-6 border-2 border-slate-200 dark:border-slate-700 hover:shadow-lg transition-all text-center group"
              >
                <div
                  className="w-14 h-14 rounded-xl mx-auto mb-4 flex items-center justify-center group-hover:scale-110 transition-transform"
                  style={{ background: `${info.color}15` }}
                >
                  <info.icon
                    className="w-7 h-7"
                    style={{ color: info.color }}
                  />
                </div>
                <h3 className="text-lg font-black text-slate-900 dark:text-white mb-2">
                  {info.title}
                </h3>
                <p className="text-base text-slate-600 dark:text-slate-300 font-medium">
                  {info.value}
                </p>
              </a>
            ))}
          </div>

          <div className="max-w-2xl mx-auto">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50 dark:bg-[#1E293B]/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h3
              className="text-[1.75rem] font-black text-slate-900 dark:text-white mb-8 text-center"
              style={{ lineHeight: "1.2" }}
            >
              راه‌های سریع ارتباط
            </h3>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-white dark:bg-[#1E293B] rounded-xl p-6 border-2 border-slate-200 dark:border-slate-700">
                <h4 className="text-lg font-black text-slate-900 dark:text-white mb-3">
                  پشتیبانی فوری
                </h4>
                <p
                  className="text-sm text-slate-600 dark:text-slate-300 font-medium mb-4"
                  style={{ lineHeight: "1.6" }}
                >
                  برای مشکلات فوری، مستقیماً با تیم پشتیبانی تماس بگیرید
                </p>
                <a
                  href="tel:02112345678"
                  className="inline-flex items-center text-sm font-bold text-[#F97316] hover:text-[#EA580C] transition-colors"
                >
                  تماس فوری
                  <Phone className="w-4 h-4 mr-2" />
                </a>
              </div>

              <div className="bg-white dark:bg-[#1E293B] rounded-xl p-6 border-2 border-slate-200 dark:border-slate-700">
                <h4 className="text-lg font-black text-slate-900 dark:text-white mb-3">
                  مرکز راهنما
                </h4>
                <p
                  className="text-sm text-slate-600 dark:text-slate-300 font-medium mb-4"
                  style={{ lineHeight: "1.6" }}
                >
                  راهنماها و ویدیوهای آموزشی کامل در مرکز راهنما
                </p>
                <Link
                  href="/faq"
                  className="inline-flex items-center text-sm font-bold text-[#1E3A8A] dark:text-[#3B82F6] hover:underline transition-colors"
                >
                  مشاهده سوالات متداول
                  <Mail className="w-4 h-4 mr-2" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </LandingPageShell>
  );
}
