# @ciabosoftwaresolutions/capacitor-live-activities — context for Claude sessions

Read this first instead of searching the repo; the workspace map is the
top-level `CLAUDE.md`. Keep this file accurate — update it in the same change
when structure, ports, endpoints or conventions change. Open tasks: `TODO.md`.

## What it is
Open-source Capacitor 8 plugin for **iOS Live Activities** (Dynamic Island + Lock
Screen) and **Android Live Updates** (Android 16 status-bar chip / pinned card,
sticky-notification fallback on older versions). Published to npm (v1.x;
CHANGELOG has the 0.x → 1.x upgrade notes).

## Layout & commands
`src/`, `ios/`, `android/`, `example/`, `docs/`, `dist/`. `npm run build`,
`npm run verify`, `npm run docgen`.

## GitHub protection (set 2026-12-06)
Personal-account repo, **no collaborators**: only the owner can push; others fork and open a PR,
which only the owner can merge. Ruleset "Protect master" (default branch): no deletion, no force
push — normal pushes still work, so the release workflow can push its "chore: release" commit.
A rule requiring PRs would block that push (GitHub Actions can't bypass rulesets on personal
repos). Actions → fork PR workflows: approval required for all external contributors.

## Links to the website
`package.json` `homepage` is https://software.ciabo.co/open-source/ (npm shows it as Homepage; the
GitHub link is `repository`), and the README Support/License sections link software.ciabo.co
(added 2026-12-07 so the site has links from other pages for Google). npm shows the README of
the latest published version, so these appear on npm with the next release.
