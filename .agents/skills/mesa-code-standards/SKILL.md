---
name: mesa-code-standards
description: Mesa code standard for writing and reviewing code in the Mesa Next.js web app. Use whenever writing, editing or reviewing pages, components, hooks, API calls, route handlers, forms, schemas, options or types, or when asked to review, rate or fix changes against the standard.
---

Source of truth: `docs/CODE_STANDARDS.md`. Visual rules: `docs/DESIGN_GUIDE.md`. Read the document when a rule is unclear.

## Where code lives

`app/` pages · `api/<domain>/<feature>-api.ts` requests · `lib/api/` plumbing · `lib/server/` backend forwarding · `hooks/use-<feature>.ts` · `lib/schemas/` · `lib/options/` · `types/<feature>-types.ts` · `components/<domain>/PascalCase.tsx` · `components/ui/` primitives · `theme/tokens.css`

## Checklist

1. API functions make one `request()` and return `ApiResult`. Only `lib/api/client.ts` (and `media.ts` for Cloudinary) uses axios; components use TanStack Query hooks.
2. No intermediary layers beyond `app/api/[...path]`, which only forwards. The backend filters and paginates.
3. Show the real error. No error maps or generic fallbacks.
4. One state object per form (`useFormFields`). Restorable state uses nuqs `useQueryState` with `lib/search-params.ts`, inside `<Suspense>`.
5. A zod schema per form, checked with `useValidator`; `preventDefault`, validate, guard `isPending`, submit.
6. One dialog, sheet or drawer per file.
7. Option lists in `lib/options/` as `xxxOptions`.
8. Say it once. Search before writing; extract what two files share.
9. Use existing components: `Button` variants, `Text` for typography, `QueryState` for loading, error and empty, `Symbol` for icons. No hex colors outside brand marks and photo overlays.
10. One component per file, about 200 lines, no dead code, comments say why.
11. Cursor lists use `useApiList`; "Load more" only while `hasMore`.
12. Writes go through `useApiMutation`.
13. Named types and props in `types/`.
14. `'use client'` only where needed; public paths in `lib/routes.ts`; check phone and desktop widths.
15. Client is untrusted: no `userId`/role sent, tokens only in httpOnly cookies, no secrets in `NEXT_PUBLIC_*`.

Contract: the server's OpenAPI `/docs`; `snake_case` types; errors `{ error: { code, message } }`.

## Writing

Apply the checklist while writing.

## Reviewing

1. List changed and untracked files (read-only git; never commit or push unless asked).
2. Check each file against the checklist and the design guide. Hunt `fetch` or axios outside `lib/`, `api/` imports in components, per-field `useState` in forms, inline option lists, hex colors, exported types outside `types/`, tokens reaching the browser.
3. Report `file:line`, rule number and fix.
4. When asked to fix, fix every hit and review again. Run `bun run lint`, `bun run typecheck` and `bun run build`.

## When corrected

Add the rule to `docs/CODE_STANDARDS.md` and mirror it here.
