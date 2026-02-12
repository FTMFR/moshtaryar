import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { ROUTES } from "@/lib/constants/routes";
import type { BaseComponentProps } from "@/lib/types";

export interface HeaderProps extends BaseComponentProps {
  logo?: React.ReactNode;
  navigationItems?: Array<{ label: string; href: string }>;
  ctaLabel?: string;
  ctaHref?: string;
}

const defaultNavigationItems = [
  { label: "Home", href: ROUTES.HOME },
  { label: "Features", href: ROUTES.FEATURES },
  { label: "About", href: ROUTES.ABOUT },
  { label: "Contact", href: ROUTES.CONTACT },
];

export function Header({
  className,
  logo,
  navigationItems = defaultNavigationItems,
  ctaLabel = "Get Started",
  ctaHref = ROUTES.CONTACT,
}: HeaderProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60",
        className
      )}
    >
      <Container>
        <nav className="flex items-center justify-between h-16">
          <div className="flex items-center">
            {logo ? (
              logo
            ) : (
              <Link href={ROUTES.HOME} className="text-xl font-bold">
                Logo
              </Link>
            )}
          </div>

          <div className="hidden md:flex items-center gap-6">
            {navigationItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium transition-colors hover:text-foreground/80"
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Button href={ctaHref} size="sm">
              {ctaLabel}
            </Button>
          </div>
        </nav>
      </Container>
    </header>
  );
}
