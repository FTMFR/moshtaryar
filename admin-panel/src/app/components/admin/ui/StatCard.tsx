import type { LucideIcon } from 'lucide-react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from './Card';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  iconColor?: string;
  iconBg?: string;
  change?: number;
  changeLabel?: string;
}

export function StatCard({ 
  title, 
  value, 
  icon: Icon, 
  iconColor = 'text-slate-600 dark:text-slate-400',
  iconBg = 'bg-blue-100 dark:bg-blue-900/30',
  change,
  changeLabel = 'از ماه گذشته'
}: StatCardProps) {
  const isPositive = change !== undefined && change >= 0;

  return (
    <Card hover padding="md" className="min-w-0 w-full max-w-full">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300 mb-1 truncate">
            {title}
          </p>
          <p className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-50 mb-2 truncate">
            {value}
          </p>
          {change !== undefined && (
            <div className="flex items-center gap-1">
              {isPositive ? (
                <TrendingUp className="w-4 h-4 text-green-600" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-600" />
              )}
              <span className={`text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
                {isPositive ? '+' : ''}{change}%
              </span>
              <span className="text-xs text-slate-600 dark:text-slate-400">
                {changeLabel}
              </span>
            </div>
          )}
        </div>
        <div className={`w-12 h-12 rounded-lg ${iconBg} flex items-center justify-center flex-shrink-0`}>
          <Icon className={`w-6 h-6 ${iconColor}`} />
        </div>
      </div>
    </Card>
  );
}
