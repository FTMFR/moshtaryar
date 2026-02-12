import React from "react";
import { cn } from "@/lib/utils/cn";
import type { BaseComponentProps } from "@/lib/types";

export interface CardProps extends BaseComponentProps {
  variant?: "default" | "outlined" | "elevated";
  padding?: "none" | "sm" | "md" | "lg";
}

const variantStyles = {
  default: "bg-white dark:bg-gray-900",
  outlined: "border border-solid border-gray-200 dark:border-gray-800",
  elevated: "shadow-lg bg-white dark:bg-gray-900",
};

const paddingStyles = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

export function Card({
  children,
  className,
  variant = "default",
  padding = "md",
}: CardProps) {
  const baseStyles = "rounded-lg transition-all";
  
  return (
    <div
      className={cn(
        baseStyles,
        variantStyles[variant],
        paddingStyles[padding],
        className
      )}
    >
      {children}
    </div>
  );
}
