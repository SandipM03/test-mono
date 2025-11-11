# test ERP UI Monorepo

A comprehensive monorepo for a cross-platform UI library built on Radix UI for web and React Native components for Expo, with TypeScript and Tailwind CSS.

## 📦 Structure

```
.
├── packages/
│   └── ui/                 # Shared UI component library
│       ├── src/
│       │   ├── web/       # Web components (Radix UI based)
│       │   ├── native/    # Native components (React Native)
│       │   └── theme/     # Shared theme configuration
│       └── package.json
├── apps/
│   ├── web-demo/          # Next.js demo app
│   └── expo-demo/         # Expo demo app
└── package.json           # Root workspace config
```

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

```bash
npm install
```

### Development

Run all apps in development mode:
```bash
npm run dev
```

Run specific apps:
```bash
# Web demo
npm run dev:web

# Expo demo
npm run dev:expo

# UI library in watch mode
npm run dev:ui
```

### Building

Build all packages:
```bash
npm run build
```

Build UI library only:
```bash
npm run build:ui
```

## 📚 Packages

### @test-erp/ui

The core UI component library that provides:
- **Web components**: Built on Radix UI primitives
- **Native components**: React Native components for Expo
- **Shared theme**: Tailwind-based design tokens

**Usage:**

```tsx
// Web components
import { Button } from '@test-erp/ui/web';

// Native components
import { Button } from '@test-erp/ui/native';
```

## 🛠️ Tech Stack

- **Monorepo**: Turborepo
- **UI Library**: Radix UI (Web) + React Native (Mobile)
- **Styling**: Tailwind CSS + NativeWind
- **Language**: TypeScript
- **Package Manager**: npm workspaces
- **Build Tool**: tsup

## 📝 Scripts

- `npm run dev` - Start all apps in development mode
- `npm run build` - Build all packages and apps
- `npm run lint` - Lint all packages
- `npm run clean` - Clean all build artifacts
- `npm run format` - Format code with Prettier

## 🔧 Development

### Adding New Components

1. Create component in `packages/ui/src/web/` or `packages/ui/src/native/`
2. Export from respective index files
3. Test in demo apps

### Publishing

```bash
npm run build
cd packages/ui
npm publish
```

## 📄 License

MIT
