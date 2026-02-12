import type { ReactNode } from 'react';

interface AdminLayoutProps {
  activePage: string;
  onPageChange: (page: string) => void;
  children: ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  // TODO: Implement AdminLayout component
  return (
    <div>
      <nav>
        {/* Navigation will be implemented here */}
      </nav>
      <main>
        {children}
      </main>
    </div>
  );
}
