# Architecture

The application follows a layered architecture: static typed data in `src/data`, repository-style access in `src/services`, lean domain contracts in `src/types`, reusable presentation in `src/components`, and Next.js route composition in `src/app`.

## SOLID and DRY
- Single responsibility: data, services, primitives, feature components, and routes remain separate.
- Open/closed: badges and content block renderers are configuration/union-driven.
- Interface segregation: components receive only the entities or callbacks they render.
- Dependency inversion: pages and features consume service functions rather than importing arrays directly.
- Shared categories, profile constants, formatters, validators, badges, and containers avoid duplication.

## Server versus client
Layouts, home/about/contact shells, metadata, and article pages are Server Components by default. `PostFilterBar`, `ContactForm`, `CodeBlock`, `Navbar`, and `ReadingProgress` are the only interactive client boundaries.
