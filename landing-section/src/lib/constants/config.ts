/**
 * Application configuration constants
 */

export const APP_CONFIG = {
  NAME: "Landing Section",
  DESCRIPTION: "A modern landing page built with Next.js",
  VERSION: "0.1.0",
  API_BASE_URL: process.env.NEXT_PUBLIC_API_BASE_URL || "",
} as const;

export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  "2XL": 1536,
} as const;
