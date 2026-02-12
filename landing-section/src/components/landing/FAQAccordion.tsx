"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

export type FAQItem = {
  question: string;
  answer: string;
};

export function FAQAccordion({ faqs }: { faqs: FAQItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="bg-white dark:bg-[#1E293B] rounded-xl border-2 border-slate-200 dark:border-slate-700 overflow-hidden transition-all hover:shadow-lg"
        >
          <button
            type="button"
            onClick={() =>
              setOpenIndex(openIndex === index ? null : index)
            }
            className="w-full px-6 py-5 flex items-center justify-between text-right hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
          >
            <h3 className="text-lg font-black text-slate-900 dark:text-white pr-2">
              {faq.question}
            </h3>
            <ChevronDown
              className={`w-6 h-6 text-[#1E3A8A] dark:text-[#3B82F6] transition-transform flex-shrink-0 ${
                openIndex === index ? "rotate-180" : ""
              }`}
            />
          </button>
          {openIndex === index && (
            <div className="px-6 pb-5">
              <p className="text-base text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                {faq.answer}
              </p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
