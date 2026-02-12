import { useState, useEffect, useLayoutEffect } from 'react';
import type { ReactNode } from 'react';
import { AdminSidebar } from './AdminSidebar';
import { AdminTopBar } from './AdminTopBar';

interface AdminLayoutProps {
  children: ReactNode;
  activePage?: string;
  onPageChange?: (page: string) => void;
}

const SIDEBAR_WIDTH = 280;
const STORAGE_KEY = 'admin-panel-dark';

export function AdminLayout({ children, activePage, onPageChange }: AdminLayoutProps) {
  // Prefer DOM (set by index.html script) so theme applies before first paint; fallback to localStorage
  const [darkMode, setDarkMode] = useState(() => {
    try {
      if (typeof document === 'undefined') return false;
      const hasDarkClass = document.documentElement.classList.contains('dark');
      if (document.documentElement.hasAttribute('data-theme')) {
        return document.documentElement.getAttribute('data-theme') === 'dark';
      }
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored === 'true' || hasDarkClass;
    } catch {
      return false;
    }
  });
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Single source of truth: keep <html> in sync so Tailwind dark: and theme.css (html.dark) apply app-wide
  useLayoutEffect(() => {
    const html = document.documentElement;
    if (darkMode) {
      html.classList.add('dark');
      html.setAttribute('data-theme', 'dark');
      html.style.colorScheme = 'dark';
    } else {
      html.classList.remove('dark');
      html.setAttribute('data-theme', 'light');
      html.style.colorScheme = 'light';
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(darkMode));
    } catch {
      /* ignore */
    }
  }, [darkMode]);

  const layoutBg = 'bg-white dark:bg-slate-800';

  return (
    <div
      data-admin-root
      className={`min-h-screen w-full ${darkMode ? 'dark' : ''} ${layoutBg} transition-colors duration-300`}
      dir="rtl"
    >
      {/* Mobile overlay: tap outside to close sidebar */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* 1. Sidebar – same on every page, same bg as layout */}
      <AdminSidebar
        collapsed={sidebarCollapsed}
        mobileOpen={mobileSidebarOpen}
        setMobileOpen={setMobileSidebarOpen}
        activePage={activePage}
        onPageChange={onPageChange}
      />

      {/* 2. Header – same on every page, attached to content below */}
      <header className="fixed top-0 inset-x-0 z-10 h-16 bg-white dark:bg-slate-800 shadow-md border-b-2 border-slate-200 dark:border-slate-600 transition-colors duration-300">
        <AdminTopBar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          sidebarCollapsed={sidebarCollapsed}
          setSidebarCollapsed={setSidebarCollapsed}
          mobileSidebarOpen={mobileSidebarOpen}
          setMobileSidebarOpen={setMobileSidebarOpen}
          onPageChange={onPageChange}
        />
      </header>

      {/* 3. Content – only part that changes per page; same bg so no visible “margin” frame */}
      <div className={`flex min-h-screen w-full pt-16 ${layoutBg}`}>
        <div
          className={`hidden lg:block flex-shrink-0 transition-[width] duration-300 order-first ${
            sidebarCollapsed ? 'w-[60px] xl:w-20' : ''
          }`}
          style={sidebarCollapsed ? undefined : { width: SIDEBAR_WIDTH }}
          aria-hidden="true"
        />
        <main className={`flex-1 min-w-0 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 box-border order-last border-s border-slate-200 dark:border-slate-600 ${layoutBg}`}>
          <div className="w-full min-w-0">{children}</div>
        </main>
      </div>
    </div>
  );
}
