/**
 * Landing page feature-specific types
 */

export interface LandingPageData {
  hero: {
    title: string;
    description: string;
    primaryCta: {
      label: string;
      href: string;
    };
    secondaryCta?: {
      label: string;
      href: string;
    };
  };
  features: {
    title: string;
    description: string;
    items: Array<{
      title: string;
      description: string;
    }>;
  };
  cta: {
    title: string;
    description: string;
    primaryCta: {
      label: string;
      href: string;
    };
  };
}
