import { defineConfig, mergeConfig } from 'vitest/config'
import viteConfig from './vite.config.ts'

// D8: separate vitest.config.ts via mergeConfig(viteConfig, ...) — keeps test-only
// config out of the production build graph while sharing plugins/aliases.
export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: ['./src/test/setup.ts'],
      css: false,
      include: ['src/**/*.test.{ts,tsx}'],
    },
  }),
)
