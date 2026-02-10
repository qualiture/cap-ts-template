import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import cds from '@sap/cds/eslint.config.mjs';
import pluginJest from 'eslint-plugin-jest';
import eslintConfigPrettier from 'eslint-config-prettier/flat';

export default [
    eslint.configs.recommended,
    ...tseslint.configs.recommendedTypeChecked,
    ...tseslint.configs.stylistic,
    ...cds.recommended,
    {
        files: ['**/*.ts', '**/*.mjs'],
        plugins: {
            jest: pluginJest
        },
        languageOptions: {
            globals: {
                ...pluginJest.environments.globals.globals
            },
            parserOptions: {
                projectService: true
            }
        },
        rules: {
            'no-unused-vars': ['error', { argsIgnorePattern: '^_' }],
            'one-var': ['error', 'never'],
            'no-var': 'error',
            'no-console': ['error', { allow: ['debug', 'table', 'info', 'warn', 'error'] }]
        }
    },
    {
        // Override rules for test files
        files: ['**/*.test.ts', '**/*.spec.ts', '**/*.qunit.ts', '**/integration/**/*.ts'],
        rules: {
            '@typescript-eslint/no-unsafe-argument': 'off',
            '@typescript-eslint/unbound-method': 'off',
            '@typescript-eslint/no-explicit-any': 'off',
            '@typescript-eslint/no-unsafe-return': 'off',
            '@typescript-eslint/no-unsafe-assignment': 'off',
            'no-undef': 'off'
        }
    },
    {
        ignores: ['**/*.js', '**/coverage/**', '**/dist/**', '**/node_modules/**', 'jest.config.ts', 'eslint.config.mjs', '.lintstagedrc.mjs']
    },
    eslintConfigPrettier
];
