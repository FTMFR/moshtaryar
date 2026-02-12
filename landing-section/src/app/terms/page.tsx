import Link from "next/link";
import { LandingPageShell } from "@/components/landing/LandingPageShell";
import {
  FileText,
  Scale,
  AlertCircle,
  CheckCircle,
  XCircle,
  Users,
} from "lucide-react";

export default function Terms() {
  return (
    <LandingPageShell>

        <section className="py-16 md:py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white dark:from-[#1E293B] dark:to-[#0F172A]" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#F97316]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#1E3A8A]/10 rounded-full blur-3xl" />

          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[#F97316] to-[#F59E0B] mb-6 shadow-xl">
                <Scale className="w-10 h-10 text-white" />
              </div>
              <h1
                className="text-[2.5rem] md:text-[3rem] font-black mb-6 text-slate-900 dark:text-white"
                style={{ lineHeight: "1.2" }}
              >
                شرایط و قوانین استفاده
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
                    با استفاده از پلتفرم مشتریار، شما این شرایط و قوانین را
                    می‌پذیرید. لطفاً قبل از استفاده از خدمات ما، این موارد را با
                    دقت مطالعه کنید.
                  </p>
                </section>

                <section>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#1E3A8A]/10 dark:bg-[#3B82F6]/10 flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 text-[#1E3A8A] dark:text-[#3B82F6]" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-3">
                        ۱. پذیرش شرایط
                      </h2>
                    </div>
                  </div>
                  <div className="pr-16 space-y-4">
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      با ایجاد حساب کاربری در مشتریار، شما تایید می‌کنید که:
                    </p>
                    <ul className="space-y-2">
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • حداقل ۱۸ سال سن دارید یا اجازه قانونی برای استفاده از
                        خدمات را دارید
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • اطلاعات صحیح و کامل ارائه می‌دهید
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • تمام شرایط و قوانین را می‌پذیرید و متعهد به رعایت آنها
                        هستید
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • مسئولیت حفظ امنیت حساب کاربری خود را بر عهده می‌گیرید
                      </li>
                    </ul>
                  </div>
                </section>

                <section>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#10B981]/10 flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-6 h-6 text-[#10B981]" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-3">
                        ۲. استفاده مجاز از خدمات
                      </h2>
                    </div>
                  </div>
                  <div className="pr-16 space-y-4">
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      شما مجاز هستید از مشتریار برای موارد زیر استفاده کنید:
                    </p>
                    <div className="space-y-3">
                      {[
                        "مدیریت و اتوماسیون کمپین‌های بازاریابی",
                        "ارسال نوتیفیکیشن به مشتریان (با رضایت آنها)",
                        "تجزیه و تحلیل داده‌های مشتریان",
                        "بهینه‌سازی فرآیندهای فروش",
                      ].map((item, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <span className="text-[#10B981] mt-1">✓</span>
                          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                            {item}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </section>

                <section>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center flex-shrink-0">
                      <XCircle className="w-6 h-6 text-red-500" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-3">
                        ۳. استفاده‌های ممنوع
                      </h2>
                    </div>
                  </div>
                  <div className="pr-16 space-y-4">
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      موارد زیر اکیداً ممنوع است:
                    </p>
                    <ul className="space-y-2">
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • ارسال اسپم یا محتوای مزاحم
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • استفاده برای فعالیت‌های غیرقانونی یا تقلبی
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • تلاش برای دسترسی غیرمجاز به سیستم‌ها
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • انتشار محتوای توهین‌آمیز، تبعیض‌آمیز یا مضر
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • استفاده از ربات‌ها یا ابزارهای خودکار بدون مجوز
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • فروش، اجاره یا انتقال حساب کاربری به دیگران
                      </li>
                    </ul>
                  </div>
                </section>

                <section>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F97316]/10 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-6 h-6 text-[#F97316]" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-3">
                        ۴. مالکیت معنوی
                      </h2>
                    </div>
                  </div>
                  <div className="pr-16 space-y-4">
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      تمام حقوق مالکیت معنوی مشتریار متعلق به شرکت ماست. این
                      شامل:
                    </p>
                    <ul className="space-y-2">
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • نرم‌افزار و کد منبع
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • طراحی رابط کاربری و تجربه کاربری
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • لوگو، علائم تجاری و برند
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • محتوای آموزشی و مستندات
                      </li>
                    </ul>
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      داده‌های شما متعلق به خودتان است و ما از آن سوءاستفاده
                      نمی‌کنیم.
                    </p>
                  </div>
                </section>

                <section>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#1E3A8A]/10 dark:bg-[#3B82F6]/10 flex items-center justify-center flex-shrink-0">
                      <AlertCircle className="w-6 h-6 text-[#1E3A8A] dark:text-[#3B82F6]" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-3">
                        ۵. محدودیت مسئولیت
                      </h2>
                    </div>
                  </div>
                  <div className="pr-16 space-y-4">
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      مشتریار تلاش می‌کند خدمات با کیفیت ارائه دهد، اما:
                    </p>
                    <ul className="space-y-2">
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • ما تضمین نمی‌کنیم که سرویس همیشه بدون وقفه و خطا باشد
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • مسئولیت خسارات مستقیم یا غیرمستقیم ناشی از استفاده یا
                        عدم استفاده از خدمات را نداریم
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • شما مسئول پشتیبان‌گیری از داده‌های خود هستید
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • استفاده از خدمات به مسئولیت شخصی شماست
                      </li>
                    </ul>
                  </div>
                </section>

                <section>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#10B981]/10 flex items-center justify-center flex-shrink-0">
                      <Scale className="w-6 h-6 text-[#10B981]" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-3">
                        ۶. پرداخت و لغو اشتراک
                      </h2>
                    </div>
                  </div>
                  <div className="pr-16 space-y-4">
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                        پرداخت:
                      </h3>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        هزینه‌های اشتراک به صورت ماهانه یا سالانه محاسبه می‌شود.
                        پرداخت‌ها باید در موعد مقرر انجام شوند.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                        لغو اشتراک:
                      </h3>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        شما می‌توانید در هر زمان اشتراک خود را لغو کنید. پس از
                        لغو، دسترسی شما تا پایان دوره پرداخت‌شده ادامه خواهد
                        داشت.
                      </p>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white mb-2">
                        بازپرداخت:
                      </h3>
                      <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        بازپرداخت فقط در شرایط خاص و پس از بررسی انجام می‌شود.
                      </p>
                    </div>
                  </div>
                </section>

                <section>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#F97316]/10 flex items-center justify-center flex-shrink-0">
                      <FileText className="w-6 h-6 text-[#F97316]" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-3">
                        ۷. تغییرات در شرایط
                      </h2>
                    </div>
                  </div>
                  <div className="pr-16 space-y-4">
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      مشتریار ممکن است این شرایط را در هر زمان تغییر دهد. در
                      صورت تغییرات مهم، از طریق ایمیل به شما اطلاع می‌دهیم.
                      استفاده مستمر شما پس از تغییرات به معنای پذیرش آنهاست.
                    </p>
                  </div>
                </section>

                <section>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center flex-shrink-0">
                      <XCircle className="w-6 h-6 text-red-500" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-3">
                        ۸. تعلیق و خاتمه حساب
                      </h2>
                    </div>
                  </div>
                  <div className="pr-16 space-y-4">
                    <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                      ما حق داریم در موارد زیر حساب شما را تعلیق یا حذف کنیم:
                    </p>
                    <ul className="space-y-2">
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • نقض شرایط استفاده
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • عدم پرداخت به موقع
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • استفاده‌های مشکوک یا غیرقانونی
                      </li>
                      <li className="text-slate-700 dark:text-slate-300 leading-relaxed">
                        • درخواست شما برای حذف حساب
                      </li>
                    </ul>
                  </div>
                </section>

                <section className="pt-8 border-t-2 border-slate-200 dark:border-slate-700">
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-4">
                    سوالات؟
                  </h2>
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                    اگر سوالی درباره شرایط و قوانین دارید، با ما تماس بگیرید:
                  </p>
                  <div className="space-y-2">
                    <p className="text-slate-700 dark:text-slate-300">
                      <span className="font-bold">ایمیل:</span>{" "}
                      legal@moshtariyar.com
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
