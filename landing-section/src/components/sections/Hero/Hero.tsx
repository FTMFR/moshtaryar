import React from "react";
import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import type { BaseComponentProps } from "@/lib/types";

export interface HeroProps extends BaseComponentProps {
  title: string;
  description: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  image?: React.ReactNode;
}

export function Hero({
  className,
  title,
  description,
  primaryCta,
  secondaryCta,
  image,
}: HeroProps) {
  return (
    <section
      className={cn(
        "py-20 sm:py-32",
        className
      )}
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              {title}
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 max-w-2xl">
              {description}
            </p>
            {(primaryCta || secondaryCta) && (
              <div className="flex flex-col sm:flex-row gap-4">
                {primaryCta && (
                  <Button href={primaryCta.href} size="lg">
                    {primaryCta.label}
                  </Button>
                )}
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
            )}
          </div>
          {image && (
            <div className="flex justify-center lg:justify-end">
              {image}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
