import type { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  hover?: boolean;
  /** Elevation: default = md (shadow-md). Use 'sm' for subtle, 'lg' for raised. */
  elevation?: 'sm' | 'md' | 'lg';
}

export function Card({ 
  children, 
  className = '', 
  padding = 'md',
  hover = false,
  elevation = 'md'
}: CardProps) {
  const paddingStyles = {
    none: '',
    sm: 'p-4',
    md: 'p-4 sm:p-5 lg:p-6',
    lg: 'p-6 sm:p-7 lg:p-8'
  };

  const elevationStyles = {
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg'
  };

  const hoverShadow = hover ? 'hover:shadow-lg transition-all duration-200' : '';

  return (
    <div 
      className={`
        min-w-0
        bg-white dark:bg-slate-800 
        rounded-xl 
        ${elevationStyles[elevation]}
        ${hoverShadow}
        ${paddingStyles[padding]}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  children: ReactNode;
  className?: string;
  action?: ReactNode;
}

export function CardHeader({ children, className = '', action }: CardHeaderProps) {
  return (
    <div className={`flex items-center justify-between gap-2 mb-4 min-w-0 ${className}`}>
      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-50 truncate min-w-0">
        {children}
      </h3>
      {action && <div className="flex-shrink-0">{action}</div>}
    </div>
  );
}

interface CardContentProps {
  children: ReactNode;
  className?: string;
}

export function CardContent({ children, className = '' }: CardContentProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}

interface CardFooterProps {
  children: ReactNode;
  className?: string;
}

export function CardFooter({ children, className = '' }: CardFooterProps) {
  return (
    <div className={`mt-4 pt-4 shadow-[inset_0_1px_0_0_rgba(0,0,0,0.06)] dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] ${className}`}>
      {children}
    </div>
  );
}
