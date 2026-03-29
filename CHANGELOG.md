# Changelog

## 0.1.0 — Initial release

- Full-stack MERN monorepo scaffolding (Express 5, React 19, MongoDB, Turborepo)
- TypeScript across backend and frontend
- Modular architecture: core → shared → modules
- Single-source schema pattern with Zod (types, validation, and OpenAPI spec derived from one schema)
- Generated frontend API client and React Query hooks via @hey-api/openapi-ts
- Simplified error handling using Express 5 async throw pattern
- React Error Boundary for graceful crash handling
- Sample weather module as reference implementation
- Docker Compose for MongoDB
- i18n support with i18next
- styled-components theming with CSS custom properties
- Shared ESLint + Prettier configuration
