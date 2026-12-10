# Engineering Guidelines

## Project Overview

This project is a production-oriented backend starter built with:

- Fastify 5
- TypeScript
- pnpm
- Biome
- Node.js native test runner

Follow the existing architecture and conventions when implementing new features.

## Architecture

- Use a modular, feature-oriented architecture.
- Keep HTTP concerns inside route handlers.
- Keep business logic inside services.
- Keep persistence logic inside repositories.
- Do not introduce unnecessary abstraction layers.
- Avoid circular dependencies.
- Avoid global mutable state.

## Feature Development

When implementing a new feature:

1. Create a module under `src/modules/<feature>/`.
2. Define request and response schemas.
3. Implement route handlers.
4. Put business rules in services.
5. Introduce repositories only when persistence is needed.
6. Register the module in `src/app.ts`.
7. Add appropriate tests.

## Fastify Conventions

- Use Fastify plugins and register().
- Respect Fastify plugin encapsulation.
- Do not introduce Express middleware.
- Use Fastify decorators only when necessary.
- Use Fastify hooks for lifecycle-related concerns.
- Avoid unnecessary fastify-plugin usage.
- Never access Fastify request/reply objects inside services.

## Validation and Security

- Validate all external input using JSON Schema.
- Define response schemas for API endpoints.
- Never trust client-provided data.
- Never expose internal exceptions or stack traces.
- Never log passwords, tokens, secrets, or credentials.
- Never perform database queries inside schema validation.
- Never introduce permissive CORS configuration without justification.

## TypeScript

- Keep strict TypeScript enabled.
- Avoid any.
- Use unknown for untrusted values.
- Use import type for type-only imports.
- Prefer explicit types for public interfaces.
- Do not duplicate shared types unnecessarily.

## Dependencies

- Prefer Node.js native APIs and existing dependencies.
- Do not install a dependency for functionality already provided by Fastify or Node.js.
- Justify every new runtime dependency.
- Do not introduce unnecessary frameworks or abstractions.

## Error Handling

- Use AppError for expected application errors.
- Let unexpected errors reach the centralized error handler.
- Maintain the existing API error response structure.

## Testing

- Use node:test and node:assert/strict.
- Use Fastify inject() for HTTP tests.
- Close application instances after tests.
- Add tests for new functionality and edge cases.

## Development Quality Gates

Before considering a task complete, run:

- pnpm check
- pnpm typecheck
- pnpm test
- pnpm build

All commands must pass.

## Documentation

- Update README.md when adding new configuration or development workflows.
- Update .env.example when introducing environment variables.
- Document new architectural decisions when necessary.
