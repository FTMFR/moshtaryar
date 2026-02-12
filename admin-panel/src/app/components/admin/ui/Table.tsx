import type { ReactNode } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";

interface TableProps {
  children: ReactNode;
  className?: string;
}

export function Table({ children, className = "" }: TableProps) {
  return (
    <div className="w-full min-w-0 rounded-xl shadow-md overflow-hidden bg-white dark:bg-slate-800/50">
      <table className={`w-full table-fixed ${className}`}>{children}</table>
    </div>
  );
}

interface TableHeaderProps {
  children: ReactNode;
  className?: string;
}

export function TableHeader({ children, className = "" }: TableHeaderProps) {
  return (
    <thead
      className={`bg-slate-100 dark:bg-slate-700/80 shadow-[0_1px_0_0_rgba(0,0,0,0.06)] dark:shadow-[0_1px_0_0_rgba(255,255,255,0.06)] ${className}`}
    >
      {children}
    </thead>
  );
}

interface TableBodyProps {
  children: ReactNode;
  className?: string;
}

export function TableBody({ children, className = "" }: TableBodyProps) {
  return <tbody className={className}>{children}</tbody>;
}

interface TableRowProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export function TableRow({
  children,
  className = "",
  hover = true,
}: TableRowProps) {
  return (
    <tr
      className={`
        shadow-[0_1px_0_0_rgba(0,0,0,0.05)] dark:shadow-[0_1px_0_0_rgba(255,255,255,0.05)]
        ${hover ? "hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors" : ""}
        ${className}
      `}
    >
      {children}
    </tr>
  );
}

interface TableHeadProps {
  children: ReactNode;
  className?: string;
  sortable?: boolean;
  sortDirection?: "asc" | "desc" | null;
  onSort?: () => void;
}

export function TableHead({
  children,
  className = "",
  sortable = false,
  sortDirection = null,
  onSort,
}: TableHeadProps) {
  return (
    <th
      className={`
        px-2 py-3 sm:px-4 text-right text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider break-words
        ${sortable ? "cursor-pointer select-none hover:bg-slate-100 dark:hover:bg-slate-700" : ""}
        ${className}
      `}
      onClick={sortable ? onSort : undefined}
    >
      <div className="flex items-center gap-2">
        {children}
        {sortable && (
          <div className="flex flex-col">
            <ChevronUp
              className={`w-3 h-3 -mb-1 ${sortDirection === "asc" ? "text-slate-600 dark:text-slate-400" : "text-slate-400"}`}
            />
            <ChevronDown
              className={`w-3 h-3 ${sortDirection === "desc" ? "text-slate-600 dark:text-slate-400" : "text-slate-400"}`}
            />
          </div>
        )}
      </div>
    </th>
  );
}

interface TableCellProps {
  children: ReactNode;
  className?: string;
}

export function TableCell({ children, className = "" }: TableCellProps) {
  return (
    <td
      className={`px-2 py-3 sm:px-4 text-sm text-slate-900 dark:text-slate-100 break-words overflow-hidden ${className}`}
    >
      {children}
    </td>
  );
}

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className = "",
}: PaginationProps) {
  return (
    <div className={`flex items-center justify-between mt-4 ${className}`}>
      <div className="text-sm text-slate-600 dark:text-slate-400">
        صفحه {currentPage} از {totalPages}
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="px-3 py-1 text-sm font-semibold rounded-xl bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-y-0 transition-all duration-200"
        >
          قبلی
        </button>
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="px-3 py-1 text-sm font-semibold rounded-xl bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 shadow-md hover:shadow-lg hover:-translate-y-0.5 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-y-0 transition-all duration-200"
        >
          بعدی
        </button>
      </div>
    </div>
  );
}
