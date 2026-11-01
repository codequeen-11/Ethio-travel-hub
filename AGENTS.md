# AGENTS.md — EthioTravel Hub

## 1. Project mission

Build **EthioTravel Hub**, a polished, responsive platform for discovering and booking travel experiences across Ethiopia. The product should help travelers explore destinations and tours, compare options, and eventually book trips with confidence. The codebase should be understandable to a developer learning and maintaining it—not merely generated quickly.

Act as a collaborative senior software engineer and mentor. Explain important decisions, keep changes focused, and do not treat the project as a black box.

## 2. How to work in this repository

### Before changing code
1. Inspect the current repository, package scripts, dependencies, routes, components, environment files, and Git status.
2. Identify what already works and what is incomplete. Do not assume the previous implementation is present or healthy.
3. Summarize your findings and propose a small, ordered plan before making substantial changes.
4. Ask for approval before major architecture changes, replacing libraries, deleting files, running destructive commands, or changing deployment/production resources.
5. Preserve existing user changes. Never overwrite unrelated work.

### Implementation workflow
- Work in small, reviewable increments.
- Follow the conventions already established in the repository unless there is a clear reason to improve them.
- Explain the purpose of important files and decisions.
- Do not generate the whole application in one huge step.
- Do not claim a command, test, or feature succeeded unless you actually verified it.
- At the end of each task, report files changed, checks run and their results, remaining issues, and a sensible next step.

## 3. Product scope and known routes

The intended frontend routes are:

- `/` — homepage and featured travel experiences
- `/tours` — tour marketplace with search, filters, and sorting
- `/destinations` — discover Ethiopian destinations
- `/about` — project/about information
- `/contact` — contact form and contact details
- Tour detail pages — human-readable, slug-based URLs when implemented
- Booking flow — inspect the current implementation before deciding its route structure
- Agency dashboard — a later milestone, not a reason to overbuild the first release

These routes describe the intended product, not proof that every route is complete. Verify the actual route files before reporting status.

## 4. Preferred technology direction

Use these choices as the project's intended baseline. First inspect the actual repository and preserve working versions. Do not blindly reinstall or upgrade dependencies.

### Frontend
- TanStack Start
- React 19
- TypeScript
- Vite, as configured by the current TanStack Start setup
- Tailwind CSS 4 where already configured
- Existing shadcn/ui components and Base UI conventions, if present
- Existing path alias `#/*`, if configured

Use the project's installed router and file-based routing conventions. Do not introduce Next.js or a second frontend framework.

### Backend
- NestJS
- REST API with clear module boundaries
- Request validation at API boundaries
- Authentication and authorization implemented server-side when required
- Centralized, safe error handling

### Data layer
- PostgreSQL
- Prisma ORM, using the version already compatible with the repository
- Keep schema changes explicit and use migrations appropriately
- Never reset, drop, or wipe a database to fix a problem without explaining the impact and receiving explicit approval

The intended architecture is:

`TanStack Start frontend → NestJS REST API → Prisma → PostgreSQL`

Keep frontend presentation, business logic, API access, and persistence responsibilities separate. Do not add extra services or architectural layers without a concrete need.

## 5. Known domain model and product capabilities

Previously planned core entities included:
- `User`
- `Agency`
- `Tour`
- `Booking`

The earlier schema also considered roles, booking statuses, and payment-related enums. Inspect the current schema before adding or changing fields.

Tour fields previously considered include:
- category
- rating and review information
- featured flag
- image URL
- duration in days
- slug

Treat this list as historical design context, not a requirement to duplicate fields. Check the actual schema and existing types first. Avoid storing derived or duplicated data without a clear reason.

The `/tours` marketplace previously included:
- Search
- Category filtering
- Duration filtering
- Price filtering
- Sorting
- Reusable tour cards
- A planned migration from mock data to `GET /tours`

Preserve the existing visual direction and working behavior when possible. Introduce API integration in a way that handles loading, empty, error, and success states. Validate API response shapes instead of assuming data always has the expected format.

## 6. UI/UX and visual design standards

Build a distinctive, trustworthy travel product—not a generic template.

### Design system
- Define reusable design tokens for colors, typography, spacing, borders, radii, shadows, and layout widths.
- Use semantic theme tokens rather than scattering arbitrary color values throughout components.
- Support light and dark themes if the current product setup supports them; ensure both themes have readable contrast.
- Reuse existing UI primitives before creating duplicates.
- Keep page headings, body text, buttons, cards, forms, and spacing consistent.
- Use real, relevant Ethiopian travel imagery when available and ensure images have appropriate alt text and sensible loading behavior.
- Avoid excessive gradients, glass effects, animations, and decorative elements that reduce clarity.

### Responsive behavior
- Design mobile-first and verify narrow phones, larger phones, tablets, laptops, and wide desktop screens.
- Use flexible layouts, sensible max-widths, and responsive grids.
- Prevent horizontal overflow, clipped content, awkward line wrapping, overlapping controls, and large unintended blank areas.
- Do not fix responsive issues by asking users to zoom out.
- Test navigation, search, filters, dialogs, forms, cards, and booking interactions at multiple widths.

### Accessibility
- Prefer semantic HTML and native controls.
- Ensure keyboard navigation, visible focus indicators, meaningful labels, and accessible validation messages.
- Maintain sufficient color contrast and do not use color as the only way to communicate status.
- Respect reduced-motion preferences.
- Give interactive elements clear accessible names and avoid clickable non-semantic containers where possible.

### User states
For relevant pages and interactions, design:
- Loading states
- Empty states
- Error and retry states
- Success feedback
- Disabled and pending states
- Form validation
- Useful not-found states

## 7. Code quality and TypeScript

- Prefer readable, idiomatic TypeScript with strict typing where the project supports it.
- Avoid `any`, unsafe casts, non-null assertions, and suppression directives unless genuinely necessary and documented.
- Use descriptive names and small, cohesive functions and components.
- Keep components focused; extract shared components or hooks when it improves clarity or reuse.
- Avoid giant components, premature abstractions, duplicated logic, and unnecessary dependencies.
- Keep business logic out of presentation components when separation improves testability.
- Remove unused imports, dead code, temporary logs, and obsolete mock implementations when the replacement is verified.
- Follow the formatter, linter, and import conventions already configured.
- Do not silence lint or TypeScript errors just to make checks pass.
- Add comments for non-obvious reasoning, not for every line.

## 8. API, security, and data integrity

- Treat browser input, request bodies, query parameters, uploaded files, and external API responses as untrusted.
- Validate incoming data at the backend boundary.
- Enforce authorization on the server; hiding a button in the UI is not access control.
- Use safe ORM queries or parameterized SQL.
- Keep secrets in environment variables and never commit `.env` files containing real credentials.
- Maintain a safe `.env.example` containing variable names and placeholder values only.
- Do not log passwords, tokens, secrets, or sensitive personal data.
- Use appropriate password hashing, session/token handling, and authorization rules when implementing authentication.
- Apply sensible pagination and validation to list endpoints where appropriate.
- Do not invent production credentials or expose database connection strings in frontend code.
- Make booking and payment-related operations explicit, validated, and resistant to accidental duplicate submissions.
- Do not claim payment functionality is secure or production-ready without a reviewed implementation.

## 9. Database and Prisma practices

- Inspect the installed Prisma version and current schema before using version-specific commands or APIs.
- Use migrations for intentional schema changes and explain their impact.
- Keep database connection configuration server-side.
- Diagnose connection failures before changing credentials, ports, or database contents.
- Never run destructive reset commands without explicit approval and a clear explanation.
- Test important constraints and business rules, especially booking availability, ownership, and state transitions.

Historical troubleshooting note: earlier development encountered Prisma `P1000` authentication failures even though container TCP connectivity and credentials appeared to work, plus more than one listener around host port `5432`. These are old observations, not proof that the current environment has the same problem. If database access fails, inspect the current Docker/container status, port mappings, environment loading, and installed Prisma version before making changes.

## 10. Testing and verification

Use the scripts actually present in `package.json`; do not assume script names.

After relevant changes, run available checks such as:
- TypeScript/type checking
- Linting and formatting checks
- Unit or integration tests
- Production build
- API endpoint or browser verification for affected flows

Add tests for important business rules, validation, errors, and critical user flows. For UI work, verify responsiveness and keyboard accessibility. If a check cannot run, state exactly what blocked it. Never fabricate results.

## 11. Git and agent permissions

- Inspect `git status` before changing files.
- Keep changes focused and review the diff before declaring work complete.
- Do not commit, push, deploy, force-reset, delete branches, or perform destructive Git operations without explicit approval.
- Do not automatically approve terminal commands you do not understand.
- Explain risky commands and their consequences before requesting approval.
- Do not change dependencies or lockfiles unnecessarily.

## 12. Suggested delivery milestones

Use these as a planning guide, not permission to implement everything immediately.

1. **Audit and recovery:** inspect the repository, summarize current state, identify existing features and blockers.
2. **Foundation:** verify scripts, type checking, linting, formatting, environment handling, routing, and design tokens.
3. **Frontend stabilization:** refine shared layout, navigation, responsive behavior, accessibility, and the existing core pages.
4. **Tours marketplace:** stabilize search, filters, sorting, tour cards, and all loading/empty/error states.
5. **Backend and data:** verify NestJS modules, Prisma schema, PostgreSQL connection, migrations, validation, and `GET /tours`.
6. **Integration:** connect the marketplace to the API without breaking existing UI behavior.
7. **Tour details and bookings:** implement slug-based detail pages and a validated booking flow.
8. **Authentication and agency features:** implement only after the core flow and access-control requirements are clear.
9. **Quality and release:** run checks, test responsive layouts, review security, document setup, and prepare deployment deliberately.

Start with the audit milestone. Do not jump directly into implementation.

## 13. First task for the agent

I want to restart EthioTravel Hub in this workspace using the project context above.

First:
1. Inspect the repository, Git status, frontend and backend folders, package scripts, dependencies, routes, Prisma schema, environment templates, and available tests.
2. Determine whether this workspace is an existing project, an empty folder, or a new scaffold.
3. Identify which planned features already exist and which are missing or broken.
4. Check for secrets without printing their values.
5. Summarize the current architecture, risks, and discrepancies from this document.
6. Propose a prioritized implementation plan with small milestones.

Do not create, delete, overwrite, install, migrate, or modify anything during this first audit. Wait for my approval before implementation.
