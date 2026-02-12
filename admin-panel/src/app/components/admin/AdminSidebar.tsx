import React from 'react';
import { 
  LayoutDashboard, 
  Megaphone, 
  Users, 
  Workflow, 
  BarChart3, 
  Settings,
  HelpCircle,
  LogOut,
  ShoppingBag,
  ShoppingCart,
  Wallet,
  Gift,
  Package,
  Warehouse,
  DollarSign,
  FileText,
  UserCog,
  MessageSquare
} from 'lucide-react';

interface AdminSidebarProps {
  collapsed: boolean;
  mobileOpen: boolean;
  setMobileOpen: (value: boolean) => void;
  activePage?: string;
  onPageChange?: (page: string) => void;
}

export function AdminSidebar({ 
  collapsed, 
  mobileOpen, 
  setMobileOpen,
  activePage = 'dashboard',
  onPageChange 
}: AdminSidebarProps) {
  const mainNavItems = [
    { icon: LayoutDashboard, label: 'داشبورد', path: 'dashboard' },
    { icon: Megaphone, label: 'کمپین‌ها', path: 'campaigns' },
    { icon: Users, label: 'مشتریان', path: 'customers' },
    { icon: ShoppingBag, label: 'سفارشات', path: 'orders' },
    { icon: ShoppingCart, label: 'سبدهای رها شده', path: 'abandoned-carts' },
    { icon: Package, label: 'محصولات', path: 'products' },
    { icon: Warehouse, label: 'انبار', path: 'inventory' },
    { icon: Wallet, label: 'کیف پول‌ها', path: 'wallets' },
    { icon: Gift, label: 'لید مگنت‌ها', path: 'lead-magnets' },
    { icon: Workflow, label: 'اتوماسیون', path: 'automations' },
    { icon: BarChart3, label: 'آنالیتیکس', path: 'analytics' },
    { icon: DollarSign, label: 'مالی', path: 'finance' },
    { icon: FileText, label: 'گزارش‌ها', path: 'reports' },
    { icon: UserCog, label: 'کاربران', path: 'users' },
    { icon: MessageSquare, label: 'پشتیبانی', path: 'support' },
  ];

  const secondaryNavItems = [
    { icon: Settings, label: 'تنظیمات', path: 'settings' },
    { icon: HelpCircle, label: 'راهنما', path: 'help' },
    { icon: LogOut, label: 'خروج', path: 'logout', isLogout: true },
  ];

  const isActive = (path: string) => activePage === path;

  const handleLinkClick = (path: string) => {
    if (onPageChange) {
      onPageChange(path);
    }
    setMobileOpen(false);
  };

  return (
    <React.Fragment>
      {/* Desktop Sidebar: fixed on the right, starts below header */}
      <aside
        className={`hidden lg:block fixed top-16 start-0 h-[calc(100vh-4rem)] bg-white dark:bg-slate-800 shadow-lg transition-[width] duration-300 z-30 border-e-2 border-t-2 border-slate-200 dark:border-slate-600 ${
          collapsed ? 'w-[60px] xl:w-20' : 'w-[280px]'
        }`}
      >
        {/* Main Navigation – refined radius, spacing, no heavy borders */}
        <nav className="py-4 px-3 overflow-y-auto h-full min-w-0">
          <div className="space-y-1">
            {mainNavItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <button
                  key={item.path}
                  onClick={() => handleLinkClick(item.path)}
                  className={`
                    relative w-full flex items-center gap-2.5 overflow-hidden rounded-lg px-3 py-2.5
                    transition-all duration-200 ease-out font-medium
                    ${collapsed ? 'justify-center px-2' : ''}
                    ${active
                      ? 'bg-slate-600 dark:bg-slate-500 text-white shadow-sm'
                      : 'bg-transparent dark:bg-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-slate-100 active:scale-[0.99]'
                    }
                  `}
                >
                  {active && (
                    <span className="absolute inset-y-0 start-0 w-0.5 rounded-e-full bg-white/50" aria-hidden />
                  )}
                  <Icon className={`w-5 h-5 flex-shrink-0 ${active ? 'opacity-100' : 'opacity-70'}`} />
                  {!collapsed && <span className="text-sm">{item.label}</span>}
                </button>
              );
            })}
          </div>

          {/* Divider */}
          <div className="my-4 border-t border-slate-200/80 dark:border-slate-600/80" aria-hidden="true" />

          {/* Secondary Navigation */}
          <div className="space-y-1">
            {secondaryNavItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              const isLogout = 'isLogout' in item && item.isLogout;
              return (
                <button
                  key={item.path}
                  onClick={() => handleLinkClick(item.path)}
                  className={`
                    relative w-full flex items-center gap-2.5 overflow-hidden rounded-lg px-3 py-2.5
                    transition-all duration-200 ease-out font-medium
                    ${collapsed ? 'justify-center px-2' : ''}
                    ${isLogout
                      ? 'bg-transparent text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 active:scale-[0.99]'
                      : active
                      ? 'bg-slate-600 dark:bg-slate-500 text-white shadow-sm'
                      : 'bg-transparent dark:bg-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-slate-100 active:scale-[0.99]'
                    }
                  `}
                >
                  {active && !isLogout && (
                    <span className="absolute inset-y-0 start-0 w-0.5 rounded-e-full bg-white/50" aria-hidden />
                  )}
                  <Icon className={`w-5 h-5 flex-shrink-0 ${active && !isLogout ? 'opacity-100' : 'opacity-70'}`} />
                  {!collapsed && <span className="text-sm">{item.label}</span>}
                </button>
              );
            })}
          </div>
        </nav>
      </aside>

      {/* Mobile Sidebar: overlay from the right, open/close via hamburger */}
      <aside
        className={`lg:hidden fixed inset-y-0 start-0 w-[280px] max-w-[85vw] bg-white dark:bg-slate-800 shadow-2xl transition-transform duration-300 z-30 ${
          mobileOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="flex flex-col h-full pt-20">
          {/* Main Navigation – same refined style as desktop */}
          <nav className="flex-1 overflow-y-auto py-4 px-3">
            <div className="space-y-1">
              {mainNavItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                return (
                  <button
                    key={item.path}
                    onClick={() => handleLinkClick(item.path)}
                    className={`
                      relative w-full flex items-center gap-2.5 overflow-hidden rounded-lg px-3 py-2.5
                      transition-all duration-200 ease-out font-medium
                      ${active
                        ? 'bg-slate-600 dark:bg-slate-500 text-white shadow-sm'
                        : 'bg-transparent dark:bg-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-slate-100 active:scale-[0.99]'
                      }
                    `}
                  >
                    {active && (
                      <span className="absolute inset-y-0 start-0 w-0.5 rounded-e-full bg-white/50" aria-hidden />
                    )}
                    <Icon className={`w-5 h-5 flex-shrink-0 ${active ? 'opacity-100' : 'opacity-70'}`} />
                    <span className="text-sm">{item.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Divider */}
            <div className="my-4 border-t border-slate-200/80 dark:border-slate-600/80" aria-hidden="true" />

            {/* Secondary Navigation */}
            <div className="space-y-1">
              {secondaryNavItems.map((item) => {
                const Icon = item.icon;
                const active = isActive(item.path);
                const isLogout = 'isLogout' in item && item.isLogout;
                return (
                  <button
                    key={item.path}
                    onClick={() => handleLinkClick(item.path)}
                    className={`
                      relative w-full flex items-center gap-2.5 overflow-hidden rounded-lg px-3 py-2.5
                      transition-all duration-200 ease-out font-medium
                      ${isLogout
                        ? 'bg-transparent text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 active:scale-[0.99]'
                        : active
                        ? 'bg-slate-600 dark:bg-slate-500 text-white shadow-sm'
                        : 'bg-transparent dark:bg-transparent text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-slate-100 active:scale-[0.99]'
                      }
                    `}
                  >
                    {active && !isLogout && (
                      <span className="absolute inset-y-0 start-0 w-0.5 rounded-e-full bg-white/50" aria-hidden />
                    )}
                    <Icon className={`w-5 h-5 flex-shrink-0 ${active && !isLogout ? 'opacity-100' : 'opacity-70'}`} />
                    <span className="text-sm">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </nav>
        </div>
      </aside>
    </React.Fragment>
  );
}
