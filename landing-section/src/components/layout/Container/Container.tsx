import React from "react";
import { cn } from "@/lib/utils/cn";
import type { BaseComponentProps } from "@/lib/types";

export interface ContainerProps extends BaseComponentProps {
  maxWidth?: "sm" | "md" | "lg" | "xl" | "2xl" | "full";
  padding?: boolean;
}

const maxWidthStyles = {
  sm: "max-w-screen-sm",
  md: "max-w-screen-md",
  lg: "max-w-screen-lg",
  xl: "max-w-screen-xl",
  "2xl": "max-w-screen-2xl",
  full: "max-w-full",
};

export function Container({
  children,
  className,
  maxWidth = "xl",
  padding = true,
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full",
        maxWidthStyles[maxWidth],
        padding && "px-4 sm:px-6 lg:px-8",
        className
      )}
    >
      {children}
    </div>
  );
}
