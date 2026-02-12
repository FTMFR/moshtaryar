/**
 * All admin panel pages for header search.
 * Each page has: path (route), label (Persian), and optional keywords for complicated search.
 */

export interface AdminPageItem {
  path: string;
  label: string;
  /** Extra keywords for search (Persian, English, abbreviations) */
  keywords?: string[];
  category: 'main' | 'secondary' | 'feature';
}

export const ADMIN_PAGES: AdminPageItem[] = [
  // Main navigation
  { path: 'dashboard', label: 'داشبورد', keywords: ['داشبورد', 'dashboard', 'آمار', 'خلاصه', 'اصلی'], category: 'main' },
  { path: 'campaigns', label: 'کمپین‌ها', keywords: ['کمپین', 'campaigns', 'تبلیغ', 'مارکتینگ'], category: 'main' },
  { path: 'create-campaign', label: 'ایجاد کمپین', keywords: ['ایجاد کمپین', 'create campaign', 'کمپین جدید', 'ساخت کمپین'], category: 'feature' },
  { path: 'customers', label: 'مشتریان', keywords: ['مشتری', 'customers', 'مشتریان', 'لیست مشتری'], category: 'main' },
  { path: 'orders', label: 'سفارشات', keywords: ['سفارش', 'orders', 'سفارشات', 'خرید'], category: 'main' },
  { path: 'abandoned-carts', label: 'سبدهای رها شده', keywords: ['سبد', 'abandoned', 'رها شده', 'سبد خرید'], category: 'main' },
  { path: 'products', label: 'محصولات', keywords: ['محصول', 'products', 'کالا', 'فهرست محصول'], category: 'main' },
  { path: 'inventory', label: 'انبار', keywords: ['انبار', 'inventory', 'موجودی', 'موجودی انبار'], category: 'main' },
  { path: 'wallets', label: 'کیف پول‌ها', keywords: ['کیف پول', 'wallet', 'اعتبار', 'موجودی کیف'], category: 'main' },
  { path: 'lead-magnets', label: 'لید مگنت‌ها', keywords: ['لید مگنت', 'lead magnet', 'لید', 'جذب مشتری'], category: 'main' },
  { path: 'automations', label: 'اتوماسیون', keywords: ['اتوماسیون', 'automation', 'خودکار', 'workflow'], category: 'main' },
  { path: 'analytics', label: 'آنالیتیکس', keywords: ['آنالیتیکس', 'analytics', 'تحلیل', 'گزارش تحلیلی'], category: 'main' },
  { path: 'finance', label: 'مالی', keywords: ['مالی', 'finance', 'درآمد', 'هزینه', 'سود'], category: 'main' },
  { path: 'reports', label: 'گزارش‌ها', keywords: ['گزارش', 'reports', 'گزارشات', 'دانلود گزارش'], category: 'main' },
  { path: 'users', label: 'کاربران', keywords: ['کاربر', 'users', 'کاربران', 'مدیریت کاربر'], category: 'main' },
  { path: 'support', label: 'پشتیبانی', keywords: ['پشتیبانی', 'support', 'تیکت', 'درخواست'], category: 'main' },
  // Secondary
  { path: 'settings', label: 'تنظیمات', keywords: ['تنظیمات', 'settings', 'تنظیم', 'پیکربندی'], category: 'secondary' },
  { path: 'help', label: 'راهنما', keywords: ['راهنما', 'help', 'کمک', 'راهنمایی'], category: 'secondary' },
];

/** Normalize string for search: trim, lowercase (for English), remove extra spaces */
function normalizeForSearch(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[\u200c\u200e\u200f]/g, ''); // zero-width and RTL marks
}

/**
 * Complicated search: multi-word AND, partial match on label + path + keywords.
 * Each space-separated token in query must match somewhere (label, path, or keywords).
 */
export function searchAdminPages(query: string): AdminPageItem[] {
  const q = normalizeForSearch(query);
  if (!q) return ADMIN_PAGES;

  const tokens = q.split(/\s+/).filter(Boolean);
  return ADMIN_PAGES.filter((page) => {
    const labelNorm = normalizeForSearch(page.label);
    const pathNorm = normalizeForSearch(page.path);
    const keywordsNorm = (page.keywords || []).map(normalizeForSearch).join(' ');
    const searchable = `${labelNorm} ${pathNorm} ${keywordsNorm}`;

    return tokens.every((token) => searchable.includes(token));
  });
}
