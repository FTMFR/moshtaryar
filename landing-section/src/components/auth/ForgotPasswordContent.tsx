"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Mail, ArrowRight, CheckCircle2 } from "lucide-react";

type ForgotPasswordFormData = {
  email: string;
};

export function ForgotPasswordContent() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [darkMode] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>();

  const onSubmit = (data: ForgotPasswordFormData) => {
    console.log("Reset password for:", data.email);
    setSubmittedEmail(data.email);
    setIsSubmitted(true);
  };

  return (
    <div className={darkMode ? "dark" : ""}>
      <div
        className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-[#0F172A] dark:via-[#1E293B] dark:to-[#0F172A] flex items-center justify-center py-12 px-4"
        dir="rtl"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#1E3A8A]/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#F97316]/10 rounded-full blur-3xl" />
        </div>

        <div className="relative w-full max-w-md">
          <Link
            href="/"
            className="flex items-center justify-center gap-3 mb-8"
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-white text-lg"
              style={{
                background:
                  "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)",
                boxShadow: "var(--elevation-2)",
              }}
            >
              م
            </div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white">
              مشتریار
            </h1>
          </Link>

          <div className="bg-white dark:bg-[#1E293B] rounded-2xl shadow-2xl p-8 border-2 border-slate-200 dark:border-slate-700">
            {!isSubmitted ? (
              <>
                <div className="text-center mb-8">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{
                      background:
                        "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)",
                      boxShadow: "var(--elevation-2)",
                    }}
                  >
                    <Mail className="w-8 h-8 text-white" />
                  </div>
                  <h2
                    className="text-[1.75rem] font-black text-slate-900 dark:text-white mb-2"
                    style={{ lineHeight: "1.2" }}
                  >
                    فراموشی رمز عبور
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
                    ایمیل خود را وارد کنید تا لینک بازیابی رمز عبور برای شما
                    ارسال شود
                  </p>
                </div>

                <form
                  onSubmit={handleSubmit(onSubmit)}
                  className="space-y-6"
                >
                  <div>
                    <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                      ایمیل
                    </label>
                    <input
                      type="email"
                      {...register("email", {
                        required: "ایمیل الزامی است",
                      })}
                      placeholder="email@example.com"
                      className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white focus:border-[#1E3A8A] dark:focus:border-[#3B82F6] focus:outline-none transition-all font-medium"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <Button
                    type="submit"
                    className="w-full font-bold text-white shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
                    style={{
                      background:
                        "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)",
                    }}
                  >
                    ارسال لینک بازیابی
                  </Button>
                </form>

                <div className="mt-6 text-center">
                  <Link
                    href="/login"
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#1E3A8A] dark:text-[#3B82F6] hover:underline"
                  >
                    <ArrowRight className="w-4 h-4" />
                    بازگشت به صفحه ورود
                  </Link>
                </div>
              </>
            ) : (
              <>
                <div className="text-center">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                    style={{
                      background:
                        "linear-gradient(135deg, #10B981 0%, #059669 100%)",
                      boxShadow:
                        "0 10px 30px rgba(16, 185, 129, 0.3)",
                    }}
                  >
                    <CheckCircle2 className="w-8 h-8 text-white" />
                  </div>
                  <h2
                    className="text-[1.75rem] font-black text-slate-900 dark:text-white mb-3"
                    style={{ lineHeight: "1.2" }}
                  >
                    ایمیل ارسال شد!
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-6">
                    لینک بازیابی رمز عبور به ایمیل{" "}
                    <span className="font-bold text-[#1E3A8A] dark:text-[#3B82F6]">
                      {submittedEmail}
                    </span>{" "}
                    ارسال شد. لطفاً صندوق ورودی خود را بررسی کنید.
                  </p>

                  <div className="p-4 bg-[#F97316]/10 border-2 border-[#F97316]/30 rounded-xl mb-6">
                    <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                      ℹ️ اگر ایمیلی دریافت نکردید، پوشه اسپم خود را بررسی کنید
                      یا مجدداً تلاش کنید.
                    </p>
                  </div>

                  <Link href="/login">
                    <Button
                      className="w-full font-bold text-white shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
                      style={{
                        background:
                          "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)",
                      }}
                    >
                      بازگشت به صفحه ورود
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </div>

          {!isSubmitted && (
            <div className="mt-6 text-center">
              <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">
                حساب کاربری ندارید؟{" "}
                <Link
                  href="/signup"
                  className="font-bold text-[#1E3A8A] dark:text-[#3B82F6] hover:underline"
                >
                  ثبت‌نام کنید
                </Link>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
