"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/Button";
import { Send } from "lucide-react";

export type ContactFormData = {
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
};

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>();

  const onSubmit = (data: ContactFormData) => {
    console.log("Contact form data:", data);
    setIsSubmitted(true);
    reset();
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="bg-white dark:bg-[#1E293B] rounded-2xl p-8 border-2 border-slate-200 dark:border-slate-700 shadow-xl">
      <h2
        className="text-[2rem] font-black text-slate-900 dark:text-white mb-6"
        style={{ lineHeight: "1.2" }}
      >
        پیام خود را ارسال کنید
      </h2>

      <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
              نام و نام خانوادگی
            </label>
            <input
              type="text"
              placeholder="نام کامل خود را وارد کنید"
              className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white focus:border-[#1E3A8A] dark:focus:border-[#3B82F6] focus:outline-none transition-all font-medium"
              {...register("fullName", {
                required: "نام و نام خانوادگی الزامی است",
              })}
            />
            {errors.fullName && (
              <p className="text-red-500 text-sm mt-1">
                {errors.fullName.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
              ایمیل
            </label>
            <input
              type="email"
              placeholder="email@example.com"
              className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white focus:border-[#1E3A8A] dark:focus:border-[#3B82F6] focus:outline-none transition-all font-medium"
              {...register("email", {
                required: "ایمیل الزامی است",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "ایمیل معتبر نیست",
                },
              })}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
            شماره تماس
          </label>
          <input
            type="tel"
            placeholder="09123456789"
            className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white focus:border-[#1E3A8A] dark:focus:border-[#3B82F6] focus:outline-none transition-all font-medium"
            {...register("phone", { required: "شماره تماس الزامی است" })}
          />
          {errors.phone && (
            <p className="text-red-500 text-sm mt-1">
              {errors.phone.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
            موضوع
          </label>
          <select
            className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white focus:border-[#1E3A8A] dark:focus:border-[#3B82F6] focus:outline-none transition-all font-medium"
            {...register("subject", { required: "موضوع الزامی است" })}
          >
            <option>پشتیبانی فنی</option>
            <option>سوال درباره قیمت‌گذاری</option>
            <option>همکاری و فروش</option>
            <option>پیشنهاد و انتقاد</option>
            <option>سایر موارد</option>
          </select>
          {errors.subject && (
            <p className="text-red-500 text-sm mt-1">
              {errors.subject.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
            پیام شما
          </label>
          <textarea
            rows={6}
            placeholder="پیام خود را اینجا بنویسید..."
            className="w-full px-4 py-3 rounded-lg border-2 border-slate-200 dark:border-slate-600 bg-white dark:bg-[#0F172A] text-slate-900 dark:text-white focus:border-[#1E3A8A] dark:focus:border-[#3B82F6] focus:outline-none transition-all font-medium resize-none"
            {...register("message", { required: "پیام الزامی است" })}
          />
          {errors.message && (
            <p className="text-red-500 text-sm mt-1">
              {errors.message.message}
            </p>
          )}
        </div>

        <Button
          type="submit"
          className="w-full h-12 text-base font-bold text-white shadow-lg hover:shadow-xl transition-all hover:scale-[1.02]"
          style={{
            background:
              "linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)",
          }}
        >
          ارسال پیام
          <Send className="w-5 h-5 mr-2" />
        </Button>

        {isSubmitted && (
          <div className="mt-4 p-4 bg-[#10B981]/10 border-2 border-[#10B981]/30 rounded-xl">
            <p className="text-sm font-bold text-[#10B981] text-center">
              ✓ پیام شما با موفقیت ارسال شد! به زودی با شما تماس خواهیم گرفت.
            </p>
          </div>
        )}
      </form>
    </div>
  );
}
