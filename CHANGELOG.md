# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2026-02-10

### Added

- ESLint integration with TypeScript support (`typescript-eslint`, `eslint-config-prettier`, `eslint-plugin-jest`)
- Husky pre-commit hooks for automated code quality checks
- Lint-staged configuration for running linters on staged files only
- New NPM scripts: `lint`, `lint:fix`, `lint:ui5`, `lint:cds`, `prettier`, `prettier:fix`
- Prettier XML plugin for formatting XML files
- GitHub Copilot agents for development workflow

### Changed

- Improved code formatting in service layer files
- Bumped versions:
    - `@cap-js/cds-types`: ^0.15.0 → ^0.16.0
    - `@sapui5/types`: ^1.144.0 → ^1.144.1
    - `@types/node`: ^25.1.0 → ^25.2.2
    - `cds-swagger-ui-express`: ^0.10.0 → ^0.11.0

### Removed

- Removed unused `express` dependency

### Fixed

- Added ESLint disable comments for intentional `any` types in logger formatter
- Fixed trailing comma issues in test files
- Removed unused `cds` import in formatter tests

## [1.0.0] - 2026-02-01

### Added

- Initial release of CAP / SAPUI5 TypeScript template
