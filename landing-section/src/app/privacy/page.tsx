import Link from "next/link";
import { LandingPageShell } from "@/components/landing/LandingPageShell";
import {
  Shield,
  Lock,
  Eye,
  Database,
  UserCheck,
  FileText,
} from "lucide-react";

export default function Privacy() {
  return (
    <LandingPageShell>

        <section className="py-16 md:py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white dark:from-[#1E293B] dark:to-[#0F172A]" />
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#1E3A8A]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#10B981]/10 rounded-full blur-3xl" />

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[#1E3A8A] to-[#3B82F6] mb-6 shadow-xl">
                <Shield className="w-10 h-10 text-white" />
              </div>
              <h1
                className="text-[2.5rem] md:text-[3rem] font-black mb-6 text-slate-900 dark:text-white"
                style={{ lineHeight: "1.2" }}
              >
                سیاست حریم خصوصی
              </h1>
              <p
                className="text-lg text-slate-600 dark:text-slate-300 font-medium"
                style={{ lineHeight: "1.6" }}
              >
                آخرین بروزرسانی: دی ۱۴۰۵
              </p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-16 relative">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-xl border-2 border-slate-200 dark:border-slate-700 p-8 md:p-12 space-y-10">
                <section>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                    در مشتریار، ما متعهد به حفاظت از حریم خصوصی و امنیت اطلاعات
                    شخصی شما هستیم. این سیاست توضیح می‌دهد که چگونه اطلاعات شما
                    را جمع‌آوری، استفاده، و محافظت می‌کنیم.
                  </p>
                </section>

                <section>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#1E3A8A]/10 dark:bg-[#3B82F6]/10 flex items-center justify-center flex-shrink-0">
                      <Database className="w-6 h-6 text-[#1E3A8A] dark:text-[#3B82F6]" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-3">
                        ۱. اطلاعاتی که جمع‌آوری می‌کنیم
                      </h2>
                    </div>
                  </div>
                  <div className="pr-16 space-y-4">
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                        اطلاعات حساب کاربری:
                      </h3>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        نام، ایمیل، شماره تماس، و اطلاعات کسب‌وکار شما هنگام
                        ثبت‌نام جمع‌آوری می‌شود.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                        اطلاعات استفاده:
                      </h3>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        اطلاعات مربوط به نحوه استفاده شما از پلتفرم، شامل
                        کمپین‌ها، گزارش‌ها، و تنظیمات.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                        اطلاعات فنی:
                      </h3>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        آدرس IP، نوع مرورگر، سیستم عامل، و اطلاعات دستگاه برای
                        بهبود عملکرد و امنیت.
                      </p>
                    </div>
                  </div>
                </section>

                <section>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F97316]/10 flex items-center justify-center flex-shrink-0">
                      <Eye className="w-6 h-6 text-[#F97316]" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-3">
                        ۲. نحوه استفاده از اطلاعات
                      </h2>
                    </div>
                  </div>
                  <div className="pr-16 space-y-3">
                    {[
                      "ارائه و بهبود خدمات مشتریار",
                      "پردازش تراکنش‌ها و ارسال اعلان‌های مهم",
                      "ارائه پشتیبانی فنی و پاسخگویی به سوالات شما",
                      "تجزیه و تحلیل و بهینه‌سازی عملکرد پلتفرم",
                      "ارسال اطلاعات بازاریابی (با اجازه شما)",
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <span className="text-[#10B981] mt-1">✓</span>
                        <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                <section>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#10B981]/10 flex items-center justify-center flex-shrink-0">
                      <Lock className="w-6 h-6 text-[#10B981]" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-3">
                        ۳. امنیت اطلاعات
                      </h2>
                    </div>
                  </div>
                  <div className="pr-16 space-y-4">
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      ما از تدابیر امنیتی پیشرفته برای محافظت از اطلاعات شما
                      استفاده می‌کنیم:
                    </p>
                    <ul className="space-y-2">
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • رمزنگاری SSL/TLS برای انتقال داده‌ها
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • ذخیره‌سازی رمزنگاری‌شده در سرورهای امن
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • احراز هویت دو مرحله‌ای برای حساب‌های کاربری
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • نظارت و ممیزی امنیتی منظم
                      </li>
                    </ul>
                  </div>
                </section>

                <section>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F97316]/10 flex items-center justify-center flex-shrink-0">
                      <UserCheck className="w-6 h-6 text-[#F97316]" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-3">
                        ۴. حقوق شما
                      </h2>
                    </div>
                  </div>
                  <div className="pr-16 space-y-3">
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      شما حق دارید:
                    </p>
                    <div className="space-y-2">
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • به اطلاعات شخصی خود دسترسی داشته باشید
                      </p>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • درخواست تصحیح یا حذف اطلاعات نادرست کنید
                      </p>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • از ایمیل‌های بازاریابی ما لغو اشتراک کنید
                      </p>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • درخواست حذف کامل حساب کاربری خود کنید
                      </p>
                    </div>
                  </div>
                </section>

                <section>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#1E3A8A]/10 dark:bg-[#3B82F6]/10 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-6 h-6 text-[#1E3A8A] dark:text-[#3B82F6]" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-3">
                        ۵. اشتراک‌گذاری اطلاعات
                      </h2>
                    </div>
                  </div>
                  <div className="pr-16 space-y-4">
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      ما اطلاعات شما را با اشخاص ثالث به اشتراک نمی‌گذاریم، مگر
                      در موارد زیر:
                    </p>
                    <ul className="space-y-2">
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • ارائه‌دهندگان خدمات که به ما کمک می‌کنند (مانند
                        پردازش پرداخت)
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • الزامات قانونی یا درخواست‌های مقامات قضایی
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • با رضایت صریح شما
                      </li>
                    </ul>
                  </div>
                </section>

                <section className="pt-8 border-t-2 border-slate-200 dark:border-slate-700">
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-4">
                    تماس با ما
                  </h2>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                    برای سوالات یا نگرانی‌های مربوط به حریم خصوصی، با ما تماس
                    بگیرید:
                  </p>
                  <div className="space-y-2">
                    <p className="text-slate-700 dark:text-slate-300">
                      <span className="font-bold">ایمیل:</span>{" "}
                      privacy@moshtariyar.com
                    </p>
                    <p className="text-slate-700 dark:text-slate-300">
                      <span className="font-bold">تلفن:</span> ۰۲۱-۱۲۳۴۵۶۷۸
                    </p>
                  </div>
                </section>
              </div>

              <div className="text-center mt-8">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 font-bold text-[#1E3A8A] dark:text-[#3B82F6] hover:underline"
                >
                  ← بازگشت به صفحه اصلی
                </Link>
              </div>
            </div>
          </div>
        </section>
    </LandingPageShell>
  );
}
