import React from "react";
import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import type { BaseComponentProps } from "@/lib/types";

export interface Feature {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export interface FeaturesProps extends BaseComponentProps {
  title?: string;
  description?: string;
  features: Feature[];
  columns?: 1 | 2 | 3 | 4;
}

const columnStyles = {
  1: "grid-cols-1",
  2: "grid-cols-1 md:grid-cols-2",
  3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
};

export function Features({
  className,
  title = "Features",
  description,
  features,
  columns = 3,
}: FeaturesProps) {
  return (
    <section
      className={cn(
        "py-20 sm:py-32",
        className
      )}
    >
      <Container>
        <div className="space-y-16">
          {(title || description) && (
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              {title && (
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  {title}
                </h2>
              )}
              {description && (
                <p className="text-lg text-gray-600 dark:text-gray-400">
                  {description}
                </p>
              )}
            </div>
          )}

          <div className={cn("grid gap-8", columnStyles[columns])}>
            {features.map((feature, index) => (
              <Card key={index} variant="outlined" padding="lg">
                <div className="space-y-4">
                  {feature.icon && (
                    <div className="text-4xl">{feature.icon}</div>
                  )}
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {feature.description}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
