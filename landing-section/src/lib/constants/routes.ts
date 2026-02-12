/**
 * Application route constants
 */

export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  CONTACT: "/contact",
  PRICING: "/pricing",
  FEATURES: "/features",
} as const;

export type Route = typeof ROUTES[keyof typeof ROUTES];
