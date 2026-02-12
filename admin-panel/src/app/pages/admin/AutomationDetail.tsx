import { useParams, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { getAutomationBySlug } from "../../config/automations";

export default function AutomationDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const automation = slug ? getAutomationBySlug(slug) : undefined;

  if (!automation) {
    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => navigate("/admin/automations")}
          className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 font-medium transition-colors"
        >
          <ArrowRight className="w-5 h-5" />
          بازگشت به روندهای خودکار
        </button>
        <div className="bg-white dark:bg-slate-600 border-2 border-slate-200 dark:border-slate-500 rounded-xl p-8 text-center">
          <p className="text-slate-600 dark:text-slate-300">روند یافت نشد.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={() => navigate("/admin/automations")}
        className="flex items-center gap-2 text-slate-600 dark:text-slate-400 hover:text-violet-600 dark:hover:text-violet-400 font-medium transition-colors"
      >
        <ArrowRight className="w-5 h-5" />
        بازگشت به روندهای خودکار
      </button>

      <div className="mb-8">
        {automation.tag && (
          <span className="inline-block px-3 py-1 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-300 rounded-full text-xs font-bold mb-3">
            {automation.tag}
          </span>
        )}
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-slate-50 mb-2">
          {automation.title}
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base max-w-2xl">
          {automation.description}
        </p>
      </div>

      <div className="bg-white dark:bg-slate-600 border-2 border-slate-200 dark:border-slate-500 rounded-xl shadow-sm p-6 sm:p-8">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-50 mb-4">
          تنظیمات روند خودکار
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">
          این بخش به زودی برای پیکربندی «{automation.title}» تکمیل می‌شود.
        </p>
        <div className="p-6 bg-slate-50 dark:bg-slate-700/50 rounded-lg border border-slate-200 dark:border-slate-600">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            امکان فعال/غیرفعال کردن، تعیین امتیاز، اعتبار هدیه، متن پیامک و زمان ارسال در اینجا قرار خواهد گرفت.
          </p>
        </div>
      </div>
    </div>
  );
}
