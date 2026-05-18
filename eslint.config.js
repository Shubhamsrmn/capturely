const expo = require('eslint-config-expo/flat');
const boundaries = require('eslint-plugin-boundaries');
const simpleImportSort = require('eslint-plugin-simple-import-sort');
const unusedImports = require('eslint-plugin-unused-imports');
const tseslint = require('@typescript-eslint/eslint-plugin');
const tsParser = require('@typescript-eslint/parser');

module.exports = [
  ...expo,
  {
    ignores: ['.expo', 'coverage', 'dist', 'node_modules', 'package-lock.json'],
  },
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser: tsParser,
      parserOptions: {
        project: './tsconfig.json',
      },
    },
    plugins: {
      '@typescript-eslint': tseslint,
      boundaries,
      'simple-import-sort': simpleImportSort,
      'unused-imports': unusedImports,
    },
    settings: {
      'boundaries/elements': [
        { mode: 'folder', pattern: 'src/app/*', type: 'app' },
        { mode: 'folder', pattern: 'src/core/*', type: 'core' },
        { mode: 'folder', pattern: 'src/config/*', type: 'config' },
        { mode: 'folder', pattern: 'src/providers/*', type: 'providers' },
        { mode: 'folder', pattern: 'src/shared/*', type: 'shared' },
        { mode: 'folder', pattern: 'src/stores/*', type: 'stores' },
        { mode: 'folder', pattern: 'src/features/*', type: 'feature' },
      ],
      'import/resolver': {
        typescript: {
          project: './tsconfig.json',
        },
      },
    },
    rules: {
      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports' },
      ],
      'boundaries/element-types': [
        'error',
        {
          default: 'disallow',
          rules: [
            {
              allow: [
                'config',
                'core',
                'providers',
                'shared',
                'stores',
                'feature',
              ],
              from: ['app'],
            },
            {
              allow: ['config', 'core'],
              from: ['core'],
            },
            {
              allow: ['config', 'core', 'shared', 'stores'],
              from: ['providers'],
            },
            {
              allow: ['config', 'core', 'shared', 'stores'],
              from: ['stores'],
            },
            {
              allow: ['config', 'core', 'feature', 'shared', 'stores'],
              from: ['feature'],
            },
            {
              allow: ['config', 'shared'],
              from: ['shared'],
            },
          ],
        },
      ],
      'import/no-cycle': ['error', { maxDepth: 1 }],
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@/features/*/*'],
              message:
                'Import features through their public index.ts unless you are inside the same feature.',
            },
          ],
        },
      ],
      'simple-import-sort/exports': 'error',
      'simple-import-sort/imports': 'error',
      'unused-imports/no-unused-imports': 'error',
    },
  },
];
