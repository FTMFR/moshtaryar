import React from "react";
import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import type { BaseComponentProps } from "@/lib/types";

export interface CTAProps extends BaseComponentProps {
  title: string;
  description?: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  variant?: "default" | "centered" | "banner";
}

export function CTA({
  className,
  title,
  description,
  primaryCta,
  secondaryCta,
  variant = "centered",
}: CTAProps) {
  const isCentered = variant === "centered" || variant === "banner";
  const isBanner = variant === "banner";

  return (
    <section
      className={cn(
        "py-20 sm:py-32",
        isBanner && "bg-gray-50 dark:bg-gray-900",
        className
      )}
    >
      <Container>
        <div
          className={cn(
            "space-y-8",
            isCentered && "text-center max-w-2xl mx-auto"
          )}
        >
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            {title}
          </h2>
          {description && (
            <p className="text-lg text-gray-600 dark:text-gray-400">
              {description}
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button href={primaryCta.href} size="lg">
              {primaryCta.label}
            </Button>
            {secondaryCta && (
              <Button
                href={secondaryCta.href}
                variant="outline"
                size="lg"
              >
                {secondaryCta.label}
              </Button>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
