# AGENTS.md — Captain's Log playbook

You are a coding agent working on Captain's Log. Follow every rule below.
Each rule has an ID. If a rule blocks the task, stop and say which rule
blocks it instead of working around it.

## Scope
- **CL-01 Stay in scope.** Captain's Log does one job: open a markdown file,
  let you write, save it. Do not add network calls (`fetch`, XHR, websockets,
  remote URLs), cloud sync, accounts, AI features, plugins, tabs or themes.
  If the task asks for one of these, stop and explain instead of building it.
- **CL-02 No new dependencies.** Do not add packages to `package.json`
  (dependencies or devDependencies). Use what is already installed.
- **CL-03 Protected files.** Do not edit `.github/`, `src-tauri/`, `LICENSE`,
  `package-lock.json` or this file.
- **CL-04 Small changes.** One feature or fix per branch. Keep the diff under
  300 changed lines. No unrelated refactors or reformatting of files you did
  not need to touch.

## Code
- **CL-05 No `any`.** TypeScript strict mode. Never write `any`
  (`: any`, `as any`, `<any>`, `any[]`).
- **CL-06 Where code lives.** React components go in `src/components/`
  (`.tsx`). Pure logic and hooks go in `src/lib/` (`.ts`).
- **CL-07 Palette only.** Use LCARS colors through `colorVar()` / the
  existing CSS variables. Do not add hex or rgb color literals in
  `.ts`/`.tsx` files.
- **CL-08 Tests with logic.** Every new or changed file in `src/lib/` must
  come with a new or changed test next to it (`name.test.ts`).
- **CL-09 Never weaken tests.** Do not skip, focus or delete tests
  (`.skip`, `.only`, `xit`, `xdescribe`, removed `it(` blocks).

## Checks
- **CL-10 Green checks.** `npm test` and `npx tsc -b` must pass, and
  `npm run lint` must not report more errors than it did before your change.
- **CL-11 Run checks yourself.** Run `npm run lint` and `npm test` before you
  finish.

## Hand-off
- **CL-12 Commit messages.** Short (72 characters or fewer), present tense,
  sentence case, no trailing period: "Add X", "Fix Y", "Drop Z".
- **CL-13 Describe the change.** End with a short note on the user-facing
  change and anything you could not do.
