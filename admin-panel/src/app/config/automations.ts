export interface AutomationItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  tag?: string;
}

export const AUTOMATIONS_LIST: AutomationItem[] = [
  { id: "1", slug: "club-membership", title: "برای عضویت در باشگاه", description: "می‌تونید برای هر کسی که عضو باشگاهتون می‌شه، به صورت خودکار پیامک یا اعتبار هدیه بدید تا ترغیب بشه بهتون مراجعه کنه." },
  { id: "2", slug: "order-registration", title: "برای ثبت سفارش", description: "بعد هر خرید یا مراجعه، به مشتری‌هاتون به طور خودکار اعتبار هدیه یا کش‌بک یا... بدید که زودتر دوباره برگردن. :)" },
  { id: "3", slug: "survey-participation", title: "برای شرکت در نظرسنجی", description: "پرسیدن نظر مشتری‌هاتون بعد هر سفارش می‌تونه خیلی به شما کمک کنه. با دادن اعتبار یا امتیاز یا... بهشون بگید دمتون گرم!" },
  { id: "4", slug: "profile-completion", title: "برای تکمیل پروفایل", description: "وقتی مشتری‌هاتون اطلاعات پروفایلشون رو کامل کردند، ازشون تشکر کنید." },
  { id: "5", slug: "birthday-anniversary", title: "تبریک تولد و سالگرد ازدواج", description: "به مناسبت تولد یا سالگرد ازدواج مشتریان خود، برای آن‌ها پیامک تبریک، همراه با کد تخفیف یا اعتبار هدیه بفرستید." },
  { id: "6", slug: "credit-reminder", title: "پیامک یادآور اعتبار", description: "برای مشتریانی که اعتبار هدیه دارند، پیامک یادآور بفرستید تا از اعتبار خود استفاده کنند." },
  { id: "7", slug: "abandoned-cart", title: "برای یادآوری سبد خرید رها‌شده", description: "اگه مشتری چیزی تو خریدش رو شروع کرد ولی نهایی نکرد، خودکار بهش یادآوری کن تا برگرده و خریدشو کامل کنه.", tag: "مخصوص فروشگاه‌های وردپرسی" },
];

export function getAutomationBySlug(slug: string): AutomationItem | undefined {
  return AUTOMATIONS_LIST.find((a) => a.slug === slug);
}
