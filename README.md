# CAP / SAPUI5 TypeScript Template

This is a CAP / SAPUI5 project written in TypeScript, which can be used as a starting point for quick app development.

## Why did I create this template?

I wanted a **quick to setup**, **modern**, **easy to use** CAP template with a SAPUI5 frontend. Both should support **TypeScript**, and both should be **started with a single command**. In addition, it must contain **unit tests** for both CAP SAPUI5, **enforced coding styles and formatters** using **Git pre-commit hooks**, all in a template which is usable **within 1-2 minutes**.

## How to use

1. Global-rename the namespace `my.namespace` to your own namespace, for instance `com.initech.reports`.
2. Global-rename the path `my/namespace` to your own namespace, for instance `com/initech/reports`.
3. Global-rename the project name `cap_ts_template` to your own project name, for instance `tps_reports`.
4. Open a new terminal and run `cds watch-ui5`
5. Start coding!

## Project Structure

This template contains these folders and files, following the recommended project layout:

| File or Folder | Purpose                                                                  |
| -------------- | ------------------------------------------------------------------------ |
| `app/`         | SAPUI5 frontend application (TypeScript) with Fiori elements annotations |
| `db/`          | Domain models (CDS schema) and sample data                               |
| `srv/`         | Service definitions (CDS) and implementation (TypeScript)                |
| `package.json` | Project metadata and configuration                                       |
| `readme.md`    | This getting started guide                                               |

### What's Included

- **Database Layer** (`db/`): Sample entity `SomeEntity` with managed aspects (created/modified fields)
- **Service Layer** (`srv/`): CAP service with CRUD operations and a custom `sayHello` function
- **UI Layer** (`app/ui5/`): SAPUI5 application written in TypeScript with:
    - Component-based architecture
    - Controllers and views
    - Fiori annotations for UI generation
    - Unit and (WIP) E2E test setup
- **Logging**: Custom logger implementation with formatters
- **Testing**: Jest configuration for backend tests, UI5 test setup for frontend

## NPM Scripts

The following scripts are available in the root `package.json`:

| Script         | Command                | Description                                           |
| -------------- | ---------------------- | ----------------------------------------------------- |
| `start`        | `npm start`            | Start the CAP server                                  |
| `watch-ui5`    | `npm run watch-ui5`    | Start CDS watch with UI5 app and live reload disabled |
| `test`         | `npm test`             | Run Jest tests with coverage                          |
| `lint`         | `npm run lint`         | Run ESLint to check for code issues                   |
| `lint:fix`     | `npm run lint:fix`     | Run ESLint and auto-fix issues                        |
| `lint:ui5`     | `npm run lint:ui5`     | Run UI5 linter on the frontend application            |
| `lint:cds`     | `npm run lint:cds`     | Run CDS linter on CAP models and services             |
| `prettier`     | `npm run prettier`     | Check code formatting with Prettier                   |
| `prettier:fix` | `npm run prettier:fix` | Auto-format code with Prettier                        |

## Code Quality with pre-commit hooks

This project uses [Husky](https://typicode.github.io/husky/) to enforce code quality through Git pre-commit hooks. Before each commit, the following checks are automatically executed:

1. **Unit Tests**: All Jest tests must pass before committing
2. **Lint-Staged Checks**: Staged files are validated based on file type:
    - **UI5 files** (`.ts`, `.xml`, `.json`, `.yaml` in `app/ui5/`): UI5 linting
    - **TypeScript/JavaScript** (`.ts`, `.mjs`): ESLint with auto-fix
    - **All supported files** (`.ts`, `.js`, `.mjs`, `.xml`, `.json`, `.css`, `.md`, `.yaml`): Prettier formatting

This ensures that only properly tested, linted, and formatted code is committed to the repository.

## GitHub Copilot Agents

This project includes custom GitHub Copilot agents located in `.github/agents/` to assist with the development workflow. These agents follow an agile-style workflow:

### Available Agents

| Agent             | Description                                                                                  |
| ----------------- | -------------------------------------------------------------------------------------------- |
| **Product Owner** | Takes high-level feature requests and creates detailed Product Requirements Documents (PRDs) |
| **Architect**     | Transforms PRDs into detailed Technical Design specifications                                |
| **Developer**     | Implements features using Test-Driven Development (TDD) based on PRDs and specifications     |

### How to Use

1. Open GitHub Copilot Chat in VS Code
2. Click on the agent selector (dropdown) at the top of the Chat panel
3. Select the desired agent (e.g., `Product Owner`)
4. Provide your request or context

**Recommended Workflow:**

1. Start with `Product Owner` to create a PRD for your feature idea
2. Use the handoff button to pass the PRD to `Architect` for technical specifications
3. Use `Developer` to implement the feature following TDD practices

The agents are designed to work together, with handoff capabilities to pass context between stages of development.

## Next Steps

- Open a new terminal and run `cds watch-ui5`
- (in VS Code simply choose _**Terminal** > Run Task > cds watch-ui5_)
- Start adding content, for example, a [db/schema.cds](db/schema.cds).
