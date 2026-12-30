# Mesa web code standards

Short rules that keep the code small, flat and easy to read. The same standard as the Mesa mobile app (`../mesa`), converted to Next.js.

Visual rules live in [DESIGN_GUIDE.md](./DESIGN_GUIDE.md). This page covers structure and code.

## Where code lives

| Layer        | Location                              | Job                                                          |
| ------------ | ------------------------------------- | ------------------------------------------------------------ |
| Pages        | `app/`                                | App Router routes. Compose components, call hooks, navigate. |
| API calls    | `api/<domain>/<feature>-api.ts`       | One request each, returning `ApiResult<T>`. Nothing else.    |
| API plumbing | `lib/api/`                            | `request()` (axios), session state, cookie names.            |
| Server       | `lib/server/`, `app/api/`             | Forwards requests to the backend and owns the token cookies. |
| Hooks        | `hooks/use-<feature>.ts`              | TanStack Query wiring and any post-processing of a result.   |
| Schemas      | `lib/schemas/<feature>.schema.ts`     | One zod schema per form.                                     |
| Options      | `lib/options/<feature>.options.ts`    | Label and value lists.                                       |
| Types        | `types/<feature>-types.ts`            | Shared types and component props.                            |
| Components   | `components/<domain>/<Component>.tsx` | Thin. Render, call hooks, hold local UI state.               |
| Primitives   | `components/ui/`                      | shadcn/ui building blocks, lowercase file names.             |
| Theme        | `theme/tokens.css`                    | Every color, radius and type size.                           |

Component files are `PascalCase.tsx`. Route, hook, lib and api files stay lowercase. `components/ui/` keeps its shadcn names and may keep prop types beside the primitive.

## 1. API functions only make the request

One function, one call to `request()`, returns `{ success, data }` or `{ success, error }`. No formatting, toasts, navigation or caching. That belongs in the hook.

```ts
// api/recipes/recipe-api.ts
export function getRecipe(id: string) {
  return request<RecipeDetail>(`/recipes/${id}`);
}

// hooks/use-recipes.ts
export const useRecipe = (id: string) =>
  useApiQuery(['recipes', 'detail', id], () => getRecipe(id));
```

Only `lib/api/client.ts` (and `media.ts` for Cloudinary) uses axios. Components never call `api/` directly; they use a hook. Server data lives in TanStack Query. Do not copy it into `useState`.

## 2. No intermediary layers

Make the plain call. Search, filtering and pagination are the backend's job. No mappers that only rename fields, no single-use helpers.

The one deliberate layer is `app/api/[...path]`: it keeps tokens out of page scripts and reaches the backend over its own connection. It forwards; it does not reshape data or hold business rules.

## 3. Show the real error, no error maps

Show `error` from the hook as it is. No `*_ERRORS` maps, per-status wording or generic fallback strings. If a message is unfit to show, fix it in the backend.

## 4. One state object per form

Related fields share one object through `useFormFields`. Flags that are not form data stay separate `useState` calls.

### URL state

State that a link should restore (search text, tab, step, week) uses `useQueryState` from nuqs with a parser from `lib/search-params.ts`, not `useState`. The component that reads it sits inside `<Suspense>`.

## 5. Validate with a zod schema

Each form has a schema in `lib/schemas/`, checked with `useValidator({ store: form, schema })`. Show `errors.<field>` under the input. Submit order: `preventDefault`, validate, guard with `isPending`, submit.

## 6. One dialog per file

Each dialog, sheet or drawer gets its own file named for its job.

## 7. Option lists go in options files

`{ label, value }` lists live in `lib/options/<feature>.options.ts`, named `xxxOptions`, typed `as const satisfies readonly Option[]`.

## 8. Say it once

An expression used twice becomes a variable or helper. Search before writing a component, hook or schema. The same logic in two files becomes one shared piece.

## 9. Use what exists

Check `components/ui/` and `components/layout/` first.

- Buttons are `Button` with a variant (`default`, `container`, `action`, `accent`, `highlight`, `tonal`, `secondary`, `outline`, `inverse`, `ghost`, `destructive`, `link`); `className` only adjusts layout and spacing. Navigation is a `Link`, or `<Button asChild>` around one. A bare `<button>` is for icon toggles inside inputs, rows and cards.
- Typography goes through `Text` (`variant`, and `as` for the element). Plain elements are for layout.
- Loading, error and empty states are `QueryState`.
- Icons go through `Symbol` (Material Symbols). No other icon set.
- Colors come from `theme/tokens.css` as Tailwind classes. No hex values in components. The exceptions are brand marks and translucent overlays on photos.
- `bunx shadcn add <name>` adds a primitive. Restyle it with theme tokens, use `Symbol` for its icons and import `cn` from `@/lib/utils`.

## 10. Small and flat

One component per file, about 200 lines at most. Early returns over nesting. No dead code. Plain names. Comments say why, not what.

## 11. Lists

Cursor lists are read with `useApiList`; show "Load more" only while `hasMore`. Give every item a stable `key`.

## 12. Submits run through a mutation

Writes go through `useApiMutation` (`submit`, `isPending`, `error`, `onDone`). No hand-rolled `isSubmitting` state.

## 13. Types live in `types/`

Every named `type` or `interface`, including component props, goes in `types/<feature>-types.ts` and is imported with `import type`. Exceptions: `z.infer` types stay beside their schema, a one-off inline annotation may stay inline, and `components/ui/`.

## 14. Pages, client components and navigation

Add `'use client'` only where a file needs state, effects, event handlers or browser hooks, as low in the tree as practical. Pages with the app shell live under `app/(main)/`, auth forms under `app/(auth)/`. Public paths are listed once, in `lib/routes.ts`. Layouts work from a phone width up; the nav is a bottom bar below `md` and a left sidebar above it. Animations follow the Motion section of the design guide.

## 15. The client is untrusted

The backend authenticates and authorizes every request. `proxy.ts` only redirects pages.

- Never send a `userId` or role to say who the caller is.
- Tokens live in httpOnly cookies set by `lib/server/backend.ts`. Never return them to the browser, put them in `localStorage` or log them.
- A new route that returns or consumes tokens is added to the lists in `lib/server/backend.ts`.
- `NEXT_PUBLIC_*` ships to the browser. No secrets there; `API_URL` is server-only.

## Backend contract

The API is Mesa's REST API; its OpenAPI spec at `<server>/docs` is the source of truth. Set `API_URL` to the base URL including `/api/v1`.

- Success returns the body itself (or 204). Errors return `{ "error": { "code", "message", "fields" } }`.
- Field names are `snake_case` and types in `types/` mirror them.
- Lists are cursor paged (`{ items, next_cursor }`).
- A refresh token works once, so the client runs a single refresh at a time, across tabs too.
- The backend sees the web server's IP, not the visitor's; keep that in mind for per-IP rate limits.
- Photos are signed with `POST /media/sign` and sent straight to Cloudinary by `lib/api/media.ts`, the one other place that uses axios.

## Before finishing

Run `bun run lint`, `bun run typecheck` and `bun run build`, and check the pages you changed at phone and desktop widths, light and dark.

## Recording corrections

When review corrects a pattern, add it here and mirror it in `.agents/skills/mesa-code-standards/SKILL.md`.
