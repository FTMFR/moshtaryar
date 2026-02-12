import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Loader2 } from "lucide-react";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "warning"
  | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  icon,
  children,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:translate-y-0 text-body";

  const variantStyles = {
    primary:
      "bg-slate-600 hover:bg-slate-700 active:bg-slate-600 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0",
    secondary:
      "bg-slate-200 hover:bg-slate-300 active:bg-slate-200 text-slate-700 dark:bg-slate-600 dark:hover:bg-slate-500 dark:text-white shadow-md hover:shadow-lg hover:-translate-y-0.5",
    success:
      "bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-500 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5",
    danger:
      "bg-red-500 hover:bg-red-600 active:bg-red-500 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5",
    warning:
      "bg-amber-500 hover:bg-amber-600 active:bg-amber-500 text-white shadow-md hover:shadow-lg hover:-translate-y-0.5",
    ghost:
      "bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 shadow-none",
  };

  const sizeStyles = {
    sm: "h-8 px-3 text-small",
    md: "h-10 px-4 text-body",
    lg: "h-11 px-5 text-body",
  };

  const mobileSizeStyles = {
    sm: "sm:h-8 max-sm:h-9",
    md: "sm:h-10 max-sm:h-11",
    lg: "sm:h-11 max-sm:h-12",
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${mobileSizeStyles[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          {children}
        </>
      ) : (
        <>
          {icon && icon}
          {children}
        </>
      )}
    </button>
  );
}
