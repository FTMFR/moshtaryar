# Project Structure Documentation

This document outlines the scalable project structure implemented following SOLID, DRY, and clean code principles.

## 📁 Directory Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with metadata
│   ├── page.tsx           # Home page (refactored to use new components)
│   └── globals.css        # Global styles
│
├── components/            # Reusable UI components
│   ├── ui/               # Base UI components
│   │   ├── Button/      # Button component with variants
│   │   └── Card/        # Card component
│   ├── layout/          # Layout components
│   │   ├── Header/      # Navigation header
│   │   ├── Footer/      # Footer component
│   │   └── Container/   # Wrapper for consistent spacing
│   └── sections/        # Landing page sections
│       ├── Hero/        # Hero section
│       ├── Features/    # Features showcase
│       └── CTA/         # Call-to-action section
│
├── features/            # Feature-based modules (scalable)
│   └── landing/        # Landing page feature
│       ├── components/ # Feature-specific components
│       ├── hooks/      # Feature-specific hooks
│       ├── utils/      # Feature-specific utilities
│       └── types.ts    # Feature-specific types
│
├── hooks/              # Shared custom hooks
│   ├── useMediaQuery.ts
│   ├── useScrollPosition.ts
│   └── index.ts
│
├── lib/                # Core utilities & configurations
│   ├── utils/          # Pure utility functions
│   │   ├── cn.ts       # className utility (clsx + tailwind-merge)
│   │   ├── format.ts   # Formatting utilities
│   │   └── validation.ts # Validation utilities
│   ├── constants/      # App-wide constants
│   │   ├── routes.ts   # Route definitions
│   │   ├── config.ts   # App configuration
│   │   └── metadata.ts # SEO metadata
│   └── types/          # Shared TypeScript types
│       └── common.ts   # Common interfaces
│
├── styles/             # Additional styles
│   └── components.css
│
└── assets/             # Static assets
    ├── images/
    └── icons/
```

## 🎯 SOLID Principles Applied

### Single Responsibility Principle
- Each component has one clear purpose
- Utilities are focused on specific tasks
- Hooks handle single concerns

### Open/Closed Principle
- Components accept props for extension without modification
- Variant-based styling allows new variants without changing core code

### Liskov Substitution Principle
- Consistent component interfaces
- Components can be swapped with compatible implementations

### Interface Segregation Principle
- Focused, specific prop interfaces
- No component depends on interfaces it doesn't use

### Dependency Inversion Principle
- Components depend on abstractions (props/interfaces)
- No direct dependencies on concrete implementations

## 🔄 DRY Implementation

- **Reusable UI Components**: Base components in `components/ui/`
- **Shared Utilities**: Common functions in `lib/utils/`
- **Centralized Constants**: All constants in `lib/constants/`
- **Custom Hooks**: Reusable logic in `hooks/`
- **Barrel Exports**: Clean imports via index files

## 📦 Key Components

### UI Components
- **Button**: Supports variants (primary, secondary, outline, ghost, destructive) and sizes
- **Card**: Flexible card component with variants and padding options

### Layout Components
- **Header**: Navigation header with logo, menu, and CTA
- **Footer**: Footer with links and copyright
- **Container**: Responsive container with max-width and padding options

### Section Components
- **Hero**: Hero section with title, description, and CTAs
- **Features**: Features showcase with configurable columns
- **CTA**: Call-to-action section with variants

## 🛠️ Utilities

### `cn()` Function
Combines `clsx` and `tailwind-merge` for intelligent className merging:
```typescript
import { cn } from "@/lib/utils/cn";
cn("base-class", condition && "conditional-class", className)
```

### Formatting Utilities
- `formatDate()`: Format dates
- `formatNumber()`: Format numbers with commas
- `formatCurrency()`: Format currency
- `truncateText()`: Truncate text to max length

### Validation Utilities
- `isValidEmail()`: Email validation
- `isValidUrl()`: URL validation
- `isValidPhone()`: Phone validation

## 🎣 Custom Hooks

- **useMediaQuery**: Detect media query matches
- **useScrollPosition**: Track scroll position

## 📝 Type Safety

All components and utilities are fully typed with TypeScript:
- Shared types in `lib/types/`
- Feature-specific types in feature folders
- Proper interfaces for all props

## 🚀 Usage Examples

### Using Components
```typescript
import { Button } from "@/components/ui/Button";
import { Hero } from "@/components/sections/Hero";

<Button variant="primary" size="lg" href="/contact">
  Get Started
</Button>
```

### Using Utilities
```typescript
import { cn } from "@/lib/utils/cn";
import { formatDate } from "@/lib/utils/format";
import { isValidEmail } from "@/lib/utils/validation";
```

### Using Constants
```typescript
import { ROUTES } from "@/lib/constants/routes";
import { APP_CONFIG } from "@/lib/constants/config";
```

## 📋 Naming Conventions

- **Components**: PascalCase (e.g., `HeroSection.tsx`)
- **Utilities**: camelCase (e.g., `formatDate.ts`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `API_BASE_URL`)
- **Hooks**: camelCase with `use` prefix (e.g., `useMediaQuery.ts`)

## 🔗 Import Paths

All imports use TypeScript path aliases configured in `tsconfig.json`:
- `@/components` → `src/components`
- `@/lib` → `src/lib`
- `@/hooks` → `src/hooks`
- `@/features` → `src/features`

## ✨ Next Steps

1. Add more UI components as needed (Input, Badge, etc.)
2. Create additional features in `src/features/`
3. Add more custom hooks for common patterns
4. Extend utilities based on project needs
5. Add tests for components and utilities

## 📚 Best Practices

1. **One component per file**: Keep components focused
2. **Barrel exports**: Use index.ts for clean imports
3. **Type everything**: Full TypeScript coverage
4. **Consistent styling**: Use Tailwind with cn() utility
5. **Feature-based growth**: Add new features in `features/` folder
