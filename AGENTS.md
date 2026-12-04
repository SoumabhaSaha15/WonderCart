<!--VITE PLUS START-->

# Using Vite+, the Unified Toolchain for the Web

This project is using Vite+, a unified toolchain built on top of Vite, Rolldown, Vitest, tsdown, Oxlint, Oxfmt, and Vite Task. Vite+ wraps runtime management, package management, and frontend tooling in a single global CLI called `vp`. Vite+ is distinct from Vite, and it invokes Vite through `vp dev` and `vp build`. Run `vp help` to print a list of commands and `vp <command> --help` for information about a specific command.

Docs are local at `node_modules/vite-plus/docs` or online at https://viteplus.dev/guide/.

## Built-in Commands vs Scripts

`vp <name>` runs a built-in command. `vp run <name>` runs a `package.json` script or a `vite.config.ts` task. Scripts cannot overwrite built-ins, so `vp dev` and `vp run dev` may do different things. Check `package.json` and `vite.config.ts` first, and run `vp run <name>` when the project defines a script or task with that name.

## Running Scripts

Run TypeScript and JavaScript files with `vpx <file>`, for example `vpx ./scripts/seed.ts --dry-run`. It handles enums, decorators, JSX, and tsconfig `paths`, so do not add `tsx` or `ts-node` to run scripts. `vpx --watch <file>` reruns the file when a file it uses changes, in place of `tsx watch`. `vp node <file>` runs plain Node.js.

## Tool Versions

Run `vp toolchain` to show versions and relationships in the active Vite+
release. Add a tool name to select part of the graph. For example, run
`vp toolchain vite`. Use `--global` to ignore the local `vite-plus` package. Use
`vp why <package>` to show the package-manager dependency graph.

## Review Checklist

- [ ] Run `vp install` after pulling remote changes and before getting started.
- [ ] Run `vp check` and `vp test` to format, lint, type check and test changes.
- [ ] Check if there are `vite.config.ts` tasks or `package.json` scripts necessary for validation, run via `vp run <script>`.
- [ ] If setup, runtime, or package-manager behavior looks wrong, run `vp env doctor` and include its output when asking for help.

<!--VITE PLUS END-->

<!--PROJECT START-->

# AGENTS.md

## 1. Purpose

This file defines the development guidelines for AI coding agents working on **WonderCart**.

The default coding agent is **GitHub Copilot**. All agents must follow these instructions when creating, modifying, reviewing, or refactoring code.

The primary goals are:

- Maintain consistency with the existing codebase.
- Follow the established architecture and conventions.
- Write clean, readable, maintainable TypeScript.
- Avoid unnecessary abstractions and dependencies.
- Implement features without breaking existing functionality.
- Prefer simple, well-structured solutions over overengineering.

## 2. Project Architecture

WonderCart is a pnpm-based monorepo containing two primary packages:

```text
WonderCart/
├── packages/
│   ├── client/       # React frontend
│   └── server/       # Express backend
├── package.json
├── skills-lock.json
├── pnpm-workspace.yaml
└── ...
```

### Client

The client is built with:

- React 19
- TypeScript
- Vite
- Tailwind CSS
- TanStack Router
- TanStack Query
- shadcn/ui and existing custom UI components
- GSAP
- React Intersection Observer

### Server

The server is built with:

- Node.js
- Express 5
- TypeScript
- MongoDB
- Mongoose
- Zod
- express-session
- connect-mongo

### General architecture rules

- Keep frontend and backend responsibilities separate.
- Place frontend-specific code inside `packages/client`.
- Place backend-specific code inside `packages/server`.
- Do not introduce unnecessary cross-package dependencies.
- Preserve the existing API communication approach.
- Keep the existing development proxy and production serving configuration intact.
- Follow the existing folder structure when adding new functionality.

## 3. General Coding Conventions

### TypeScript

- Use TypeScript for all application code.
- Prefer explicit and meaningful types.
- Avoid `any`. Use `unknown` when the type is genuinely unknown, then narrow it safely.
- Avoid unnecessary type assertions.
- Prefer `type` or `interface` according to the conventions already used in the surrounding code.
- Use type-only imports when importing types.

### Naming

Use meaningful, descriptive names.

| Element              | Convention                                             |
| -------------------- | ------------------------------------------------------ |
| Components           | PascalCase                                             |
| Variables            | camelCase                                              |
| Functions            | camelCase                                              |
| Types and interfaces | PascalCase                                             |
| Constants            | UPPER_SNAKE_CASE when appropriate                      |
| Files                | Follow the existing naming convention of the directory |

Do not introduce a new naming convention when an established one already exists.

### General principles

- Keep functions focused on one responsibility.
- Avoid deeply nested conditionals.
- Extract reusable logic only when it genuinely improves maintainability.
- Avoid duplicated logic when a shared solution is appropriate.
- Do not add comments that merely explain obvious code.
- Add comments for non-obvious logic, important decisions, and complex behavior.
- Remove unused imports, variables, and dead code.
- Do not leave debugging statements in production code.

## 4. Frontend Guidelines

All frontend code belongs inside `packages/client`.

### React

- Use functional components and React hooks.
- Follow the existing component structure and composition patterns.
- Keep components focused and reasonably small.
- Extract reusable components when they have a clear purpose.
- Avoid unnecessary state and effects.
- Do not use effects for values that can be derived during rendering.
- Clean up subscriptions, event listeners, and animations when necessary.
- Avoid unnecessary re-renders.

### State management

- Use local React state for component-specific UI state.
- Use TanStack Query for server-state management.
- Avoid duplicating server data in local component state.
- Do not introduce another state-management library without a clear requirement.
- Keep state ownership predictable.

### Routing

- Use TanStack Router for application navigation.
- Follow the existing route-file organization.
- Use the established route generation mechanism.
- Do not manually modify generated route files unless the existing setup explicitly requires it.
- Preserve existing route conventions and error handling.

### Styling and UI

- Use Tailwind CSS for styling.
- Prefer existing UI components and design patterns.
- Reuse existing shadcn/ui components where appropriate.
- Maintain consistent spacing, typography, colors, and responsive behavior.
- Support light and dark themes where the existing design system requires it.
- Ensure interactive elements have appropriate hover, focus, and disabled states.
- Maintain accessibility through semantic HTML, keyboard navigation, and appropriate ARIA attributes.
- Respect the user's reduced-motion preference.

### Animations

- Use GSAP where it is already appropriate.
- Follow the existing animation patterns.
- Clean up GSAP animations and ScrollTriggers when components unmount.
- Avoid animations that interfere with usability or accessibility.
- Do not introduce another animation library without a clear reason.

### Forms and validation

- Use the project's existing validation approach.
- Validate user input on the client for usability.
- Never rely exclusively on client-side validation for security.
- Display useful and understandable validation errors.
- Prevent unnecessary or duplicate form submissions.

## 5. Backend Guidelines

All backend code belongs inside `packages/server`.

### Express

- Follow the existing Express application and router structure.
- Keep route handlers focused on HTTP request and response handling.
- Separate business logic from route handlers when the complexity justifies it.
- Use appropriate HTTP methods and status codes.
- Validate incoming request data before processing it.
- Avoid exposing internal implementation details in API responses.

### API design

- Use consistent request and response structures.
- Keep endpoint naming predictable and resource-oriented.
- Handle missing resources with appropriate status codes.
- Handle invalid input with clear validation responses.
- Do not expose sensitive information in API responses.
- Keep API behavior consistent across endpoints.

### MongoDB and Mongoose

- Use Mongoose for database interactions.
- Follow existing model and schema conventions.
- Keep schemas and their validation rules consistent.
- Use appropriate indexes for frequently queried fields.
- Avoid unnecessary database queries.
- Use pagination for endpoints that return potentially large collections.
- Handle database errors appropriately.
- Do not bypass Mongoose validation without a specific reason.

### Validation

- Use Zod for runtime validation.
- Validate external input at the application boundary.
- Reuse schemas where appropriate.
- Keep validation rules consistent between related operations.
- Do not assume TypeScript types validate runtime input.

### Error handling

- Follow the existing centralized error-handling mechanism.
- Avoid duplicating error-handling logic across route handlers.
- Return meaningful client-facing errors without leaking stack traces or internal details.
- Log unexpected server errors appropriately.
- Never silently swallow errors.

## 6. Authentication and Security

Security-related changes must be handled carefully.

- Follow the existing session-based authentication infrastructure.
- Preserve the existing MongoDB session store.
- Follow the existing CSRF protection mechanism.
- Preserve credential-aware CORS behavior.
- Never store plaintext passwords.
- Never expose passwords, session identifiers, tokens, or secrets in logs or API responses.
- Keep secrets in environment variables.
- Never hardcode credentials or sensitive configuration.
- Validate and sanitize untrusted input appropriately.
- Use secure cookie settings appropriate to the deployment environment.
- Apply authorization checks on the server, not just in the frontend.

Do not replace the existing authentication or security architecture without an explicit requirement.

## 7. Environment and Configuration

- Keep environment-specific configuration in the existing configuration layer.
- Use the existing environment validation mechanism.
- Add new environment variables to the validation schema.
- Document required configuration changes in the appropriate project documentation.
- Never commit `.env` files or secrets.
- Provide safe defaults only when they are appropriate.
- Do not silently introduce required configuration that existing environments cannot provide.

## 8. Dependencies and Package Management

- Use **pnpm** as the package manager.
- Respect the existing pnpm workspace structure.
- Install dependencies in the package that actually uses them.
- Prefer existing dependencies over introducing new ones.
- Before adding a dependency, verify that the functionality cannot reasonably be implemented with the existing stack.
- Avoid unnecessary or overlapping libraries.
- Do not update unrelated dependencies as part of a feature implementation.
- Do not manually modify lockfile entries.

## 9. Performance and Reliability

- Avoid unnecessary database queries and repeated computations.
- Use pagination for large datasets.
- Avoid loading unnecessary frontend resources.
- Use lazy loading when it provides a meaningful benefit.
- Avoid premature optimization.
- Handle loading, empty, success, and error states in the UI.
- Consider network failures and unexpected server responses.
- Ensure that asynchronous operations handle errors correctly.

## 10. Testing and Verification

Before considering a task complete:

1. Review the relevant existing implementation.
2. Understand the surrounding architecture and conventions.
3. Implement the smallest appropriate change.
4. Check TypeScript errors.
5. Run the relevant linting and build scripts available in the affected package.
6. Run relevant tests if they exist.
7. Check that existing functionality has not been unintentionally affected.

When adding new functionality:

- Add tests when an appropriate testing setup exists.
- Test important business logic and edge cases.
- Test validation failures and error handling.
- Do not introduce a testing framework solely for a small feature without a clear justification.

Never claim that a build or test passed unless it was actually executed successfully.

## 11. AI Agent Workflow

Every AI agent must follow this workflow:

### Before making changes

- Inspect the relevant files.
- Understand how the existing implementation works.
- Identify the conventions used in nearby code.
- Check whether reusable components, utilities, schemas, or functions already exist.
- Understand the impact of the proposed changes.

### While making changes

- Keep changes scoped to the requested task.
- Preserve existing behavior unless the task requires changing it.
- Follow existing naming, formatting, and architectural conventions.
- Avoid unnecessary refactoring.
- Avoid creating abstractions for hypothetical future requirements.
- Do not modify unrelated files.
- Do not remove existing functionality without a clear reason.

### After making changes

- Review the final diff.
- Remove unused code and imports.
- Check for accidental changes.
- Run relevant verification commands.
- Report what was changed and what was tested.
- Clearly mention anything that could not be verified.

## 12. Things AI Agents Must Avoid

Unless explicitly requested, do not:

- Rewrite existing modules just to apply a personal coding preference.
- Introduce a new architectural pattern without a concrete need.
- Add unnecessary dependencies.
- Replace existing libraries with alternatives.
- Duplicate existing components or utilities.
- Add speculative features.
- Hardcode mock data as a replacement for real backend functionality.
- Implement frontend-only authorization.
- Ignore existing validation and error-handling mechanisms.
- Change project configuration unrelated to the task.
- Modify generated files unnecessarily.
- Claim that an incomplete feature is fully implemented.

## 13. Priority of Instructions

When instructions conflict, follow this order:

1. Explicit requirements from the user.
2. This `AGENTS.md` file.
3. Existing project architecture and established conventions.
4. Official documentation for the technologies used.
5. General programming best practices.

If an existing implementation conflicts with these guidelines, inspect the context before changing it. Do not perform large-scale migrations merely to make the code conform to this document.

## 14. Definition of Done

A task is complete when:

- The requested functionality is implemented.
- Existing project conventions are maintained.
- No unrelated changes have been introduced.
- TypeScript and relevant validation checks pass.
- Relevant tests and builds pass, where available.
- Errors and edge cases are handled appropriately.
- The final changes are reviewed and accurately summarized.

**Final principle:** Understand the existing code before changing it. Prefer consistency, simplicity, and correctness over unnecessary abstraction or architectural complexity.

<!--PROJECT END-->
