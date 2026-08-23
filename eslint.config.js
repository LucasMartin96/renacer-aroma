import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import tseslint from 'typescript-eslint'
import prettierConfig from 'eslint-config-prettier'

export default tseslint.config(
  { ignores: ['dist'] },
  {
    extends: [
      js.configs.recommended,
      ...tseslint.configs.recommended,
      jsxA11y.flatConfigs.recommended,
    ],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2022,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      '@typescript-eslint/no-explicit-any': 'error',
    },
  },
  {
    // D6: Radix is only ever allowed inside the one wrapper component that
    // owns the entire Radix Dialog integration boundary — everywhere else,
    // importing it is an ESLint error, making the design's "scope creep"
    // risk mechanically unreachable (audit = one file).
    files: ['**/*.{ts,tsx}'],
    ignores: ['src/components/ui/Drawer.tsx'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@radix-ui/react-dialog',
              message: 'Import Radix Dialog only inside src/components/ui/Drawer.tsx (design D6).',
            },
          ],
        },
      ],
    },
  },
  {
    // Design: "Desync elimination" — useCatalogParams.ts is the ONLY write
    // path to the catalog query string. Every other file must go through
    // its `params`/`update`/`reset` instead of calling useSearchParams
    // directly, which is what keeps page/filter state from ever desyncing.
    files: ['**/*.{ts,tsx}'],
    ignores: ['src/features/catalog/useCatalogParams.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: 'react-router-dom',
              importNames: ['useSearchParams'],
              message:
                'Only call useSearchParams inside src/features/catalog/useCatalogParams.ts (design: Desync elimination).',
            },
          ],
        },
      ],
    },
  },
  prettierConfig,
)
