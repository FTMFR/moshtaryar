/**
 * Common TypeScript types and interfaces
 */

export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export type Size = "sm" | "md" | "lg" | "xl";

export type Variant = "primary" | "secondary" | "outline" | "ghost" | "destructive";

export interface LinkProps {
  href: string;
  target?: "_blank" | "_self" | "_parent" | "_top";
  rel?: string;
}
