import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils/cn";
import { Container } from "@/components/layout/Container";
import { ROUTES } from "@/lib/constants/routes";
import { APP_CONFIG } from "@/lib/constants/config";
import type { BaseComponentProps } from "@/lib/types";

export interface FooterProps extends BaseComponentProps {
  links?: Array<{
    title: string;
    items: Array<{ label: string; href: string }>;
  }>;
}

const defaultLinks = [
  {
    title: "Product",
    items: [
      { label: "Features", href: ROUTES.FEATURES },
      { label: "Pricing", href: ROUTES.PRICING },
    ],
  },
  {
    title: "Company",
    items: [
      { label: "About", href: ROUTES.ABOUT },
      { label: "Contact", href: ROUTES.CONTACT },
    ],
  },
];

export function Footer({
  className,
  links = defaultLinks,
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className={cn(
        "border-t border-gray-200 dark:border-gray-800 bg-background",
        className
      )}
    >
      <Container>
        <div className="py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-lg font-bold mb-4">{APP_CONFIG.NAME}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {APP_CONFIG.DESCRIPTION}
            </p>
          </div>

          {links.map((section) => (
            <div key={section.title}>
              <h4 className="text-sm font-semibold mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-gray-600 dark:text-gray-400 hover:text-foreground transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="py-6 border-t border-gray-200 dark:border-gray-800">
          <p className="text-sm text-center text-gray-600 dark:text-gray-400">
            © {currentYear} {APP_CONFIG.NAME}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
