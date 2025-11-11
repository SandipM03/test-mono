# Monorepo Setup Complete! 🎉

## What Has Been Created

### 📂 Project Structure

```
test-mono/
├── packages/
│   └── ui/                          # UI Component Library
│       ├── src/
│       │   ├── web/                # Radix UI web components
│       │   │   ├── button.tsx
│       │   │   ├── input.tsx
│       │   │   ├── checkbox.tsx
│       │   │   ├── select.tsx
│       │   │   └── utils.ts
│       │   ├── native/             # React Native components
│       │   │   ├── button.tsx
│       │   │   ├── input.tsx
│       │   │   ├── checkbox.tsx
│       │   │   └── select.tsx
│       │   └── theme/              # Shared design tokens
│       │       └── tokens.ts
│       ├── package.json
│       ├── tsconfig.json
│       └── tsup.config.ts
│
├── apps/
│   ├── web-demo/                   # Next.js Demo App
│   │   ├── src/
│   │   │   └── app/
│   │   │       ├── layout.tsx
│   │   │       ├── page.tsx
│   │   │       └── globals.css
│   │   ├── package.json
│   │   ├── next.config.mjs
│   │   ├── tailwind.config.ts
│   │   └── tsconfig.json
│   │
│   └── expo-demo/                  # Expo Demo App
│       ├── app/
│       │   ├── _layout.tsx
│       │   └── index.tsx
│       ├── package.json
│       ├── app.json
│       ├── babel.config.js
│       ├── tailwind.config.js
│       └── tsconfig.json
│
├── package.json                    # Root workspace config
├── turbo.json                      # Turborepo configuration
├── tsconfig.base.json             # Base TypeScript config
└── README.md                       # Documentation
```

## 🚀 Next Steps

### 1. Install Dependencies

Run from the root directory:

```powershell
npm install
```

This will install all dependencies for all packages and apps in the monorepo.

### 2. Build the UI Library

Before running the demo apps, build the UI library:

```powershell
npm run build:ui
```

### 3. Run Demo Applications

**Web Demo (Next.js):**
```powershell
npm run dev:web
```
Then open http://localhost:3000

**Expo Demo (React Native):**
```powershell
npm run dev:expo
```
Then:
- Press `i` for iOS simulator
- Press `a` for Android emulator
- Scan QR code with Expo Go app on your phone

**Run all apps simultaneously:**
```powershell
npm run dev
```

## 📦 Using the UI Library

### In Web Projects (Next.js, React)

```typescript
import { Button, Input, Checkbox, Select } from '@test-erp/ui/web';

function MyComponent() {
  return (
    <div>
      <Button variant="default">Click me</Button>
      <Input placeholder="Enter text" />
      <Checkbox />
      <Select>...</Select>
    </div>
  );
}
```

### In React Native / Expo Projects

```typescript
import { Button, Input, Checkbox, Select } from '@test-erp/ui/native';

function MyComponent() {
  return (
    <View>
      <Button variant="default">Click me</Button>
      <Input placeholder="Enter text" />
      <Checkbox />
      <Select options={[...]} />
    </View>
  );
}
```

## 🛠️ Development Workflow

### Watch Mode (UI Library)
```powershell
npm run dev:ui
```
This rebuilds the library whenever you make changes.

### Adding New Components

1. Create component in `packages/ui/src/web/` or `packages/ui/src/native/`
2. Export from respective `index.ts`
3. The component is now available in demo apps
4. Test in demo apps with watch mode running

### Building for Production
```powershell
npm run build
```

## 🎨 Customization

### Theme Tokens
Edit `packages/ui/src/theme/tokens.ts` to customize:
- Colors
- Spacing
- Border radius
- Typography

### Tailwind Configuration
- Web: `apps/web-demo/tailwind.config.ts`
- Native: `apps/expo-demo/tailwind.config.js`
- UI Library: `packages/ui/tailwind.config.ts`

## 📚 Tech Stack

- **Monorepo**: Turborepo + npm workspaces
- **UI Framework (Web)**: Radix UI
- **UI Framework (Native)**: React Native
- **Styling**: Tailwind CSS + NativeWind
- **Build Tool**: tsup
- **Web Framework**: Next.js 15
- **Mobile Framework**: Expo
- **Language**: TypeScript

## 🔧 Troubleshooting

### If dependencies don't install correctly:
```powershell
Remove-Item -Recurse -Force node_modules
Remove-Item package-lock.json
npm install
```

### If Next.js can't find the UI package:
```powershell
npm run build:ui
```

### If Expo has issues:
```powershell
cd apps/expo-demo
npx expo start --clear
```

## 📝 Available Scripts

From root:
- `npm run dev` - Run all apps in development
- `npm run build` - Build all packages
- `npm run lint` - Lint all packages
- `npm run clean` - Clean all build artifacts
- `npm run format` - Format code with Prettier
- `npm run dev:web` - Run web demo only
- `npm run dev:expo` - Run expo demo only
- `npm run dev:ui` - Watch UI library
- `npm run build:ui` - Build UI library

## 🚢 Publishing

To publish the UI library to npm:

1. Update version in `packages/ui/package.json`
2. Build the library: `npm run build:ui`
3. Publish: `cd packages/ui && npm publish`

## ✅ What's Included

### Web Components (Radix UI based)
- ✅ Button (with variants: default, outline, ghost, destructive, secondary)
- ✅ Input
- ✅ Checkbox
- ✅ Select

### Native Components (React Native)
- ✅ Button (with variants: default, outline, ghost, destructive)
- ✅ Input
- ✅ Checkbox
- ✅ Select (with modal picker)

### Features
- ✅ TypeScript support
- ✅ Tailwind CSS integration
- ✅ Shared design tokens
- ✅ Tree-shakeable exports
- ✅ Development watch mode
- ✅ Working demo apps
- ✅ Cross-platform component API

---

Happy coding! 🎉
