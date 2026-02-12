import Link from "next/link";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="bg-slate-900 dark:bg-[#020617] text-white py-12 md:py-16 border-t-4 border-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
          <div className="col-span-2 md:col-span-1">
            <div className="mb-6">
              <Logo size="sm" showText={true} />
            </div>
            <p
              className="text-slate-400 font-medium text-base"
              style={{ lineHeight: "1.6" }}
            >
              پلتفرم اتوماسیون بازاریابی برای رشد کسب‌وکار شما
            </p>
          </div>

          <div>
            <h6
              className="font-black mb-6 text-base"
              style={{ lineHeight: "1.2" }}
            >
              محصول
            </h6>
            <div className="space-y-3">
              <a
                href="#features"
                className="block text-slate-400 hover:text-white font-medium text-sm transition-colors"
                style={{ lineHeight: "1.5" }}
              >
                ویژگی‌ها
              </a>
              <Link
                href="/pricing"
                className="block text-slate-400 hover:text-white font-medium text-sm transition-colors"
                style={{ lineHeight: "1.5" }}
              >
                قیمت‌گذاری
              </Link>
              <a
                href="#"
                className="block text-slate-400 hover:text-white font-medium text-sm transition-colors"
                style={{ lineHeight: "1.5" }}
              >
                مستندات
              </a>
              <a
                href="#"
                className="block text-slate-400 hover:text-white font-medium text-sm transition-colors"
                style={{ lineHeight: "1.5" }}
              >
                API
              </a>
            </div>
          </div>

          <div>
            <h6
              className="font-black mb-6 text-base"
              style={{ lineHeight: "1.2" }}
            >
              شرکت
            </h6>
            <div className="space-y-3">
              <Link
                href="/about"
                className="block text-slate-400 hover:text-white font-medium text-sm transition-colors"
                style={{ lineHeight: "1.5" }}
              >
                درباره ما
              </Link>
              <a
                href="#"
                className="block text-slate-400 hover:text-white font-medium text-sm transition-colors"
                style={{ lineHeight: "1.5" }}
              >
                بلاگ
              </a>
              <Link
                href="/contact"
                className="block text-slate-400 hover:text-white font-medium text-sm transition-colors"
                style={{ lineHeight: "1.5" }}
              >
                تماس با ما
              </Link>
              <Link
                href="/faq"
                className="block text-slate-400 hover:text-white font-medium text-sm transition-colors"
                style={{ lineHeight: "1.5" }}
              >
                سوالات متداول
              </Link>
            </div>
          </div>

          <div>
            <h6
              className="font-black mb-6 text-base"
              style={{ lineHeight: "1.2" }}
            >
              قانونی
            </h6>
            <div className="space-y-3">
              <Link
                href="/privacy"
                className="block text-slate-400 hover:text-white font-medium text-sm transition-colors"
                style={{ lineHeight: "1.5" }}
              >
                حریم خصوصی
              </Link>
              <Link
                href="/terms"
                className="block text-slate-400 hover:text-white font-medium text-sm transition-colors"
                style={{ lineHeight: "1.5" }}
              >
                شرایط استفاده
              </Link>
              <a
                href="#"
                className="block text-slate-400 hover:text-white font-medium text-sm transition-colors"
                style={{ lineHeight: "1.5" }}
              >
                امنیت
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 text-center">
          <p
            className="text-slate-400 font-medium text-sm"
            style={{ lineHeight: "1.5" }}
          >
            © ۱۴۰۵ مشتریار. تمامی حقوق محفوظ است.
          </p>
        </div>
      </div>
    </footer>
  );
}
