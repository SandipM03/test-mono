import { defineConfig } from 'tsup';

export default defineConfig([
  // Web build
  {
    entry: ['src/web/index.ts'],
    format: ['cjs', 'esm'],
    dts: false,
    sourcemap: true,
    clean: true,
    outDir: 'dist/web',
    external: ['react', 'react-dom', '@radix-ui/*'],
    esbuildOptions(options: { banner?: { js?: string } }) {
      options.banner = {
        js: '"use client"',
      };
    },
  },
  // Native build
  {
    entry: ['src/native/index.ts'],
    format: ['cjs', 'esm'],
    dts: false,
    sourcemap: true,
    outDir: 'dist/native',
    external: ['react', 'react-native', 'react-native-svg'],
  },
  // Main entry (auto-detects platform)
  {
    entry: ['src/index.ts'],
    format: ['cjs', 'esm'],
    dts: false,
    sourcemap: true,
    outDir: 'dist',
    external: ['react', 'react-dom', 'react-native'],
  },
]);
