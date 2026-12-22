# @ciabosoftwaresolutions/capacitor-live-activities — context for Claude sessions

Read this first instead of searching the repo; the workspace map is the
top-level `CLAUDE.md`. Keep this file accurate — update it in the same change
when structure, ports, endpoints or conventions change. Open tasks: `TODO.md`.

## What it is
Open-source Capacitor 9 plugin for **iOS Live Activities** (Dynamic Island + Lock
Screen) and **Android Live Updates** (Android 16 status-bar chip / pinned card,
sticky-notification fallback on older versions). Published to npm (v1.x;
CHANGELOG has the 0.x → 1.x upgrade notes).

## Layout & commands
`src/`, `ios/`, `android/`, `example/`, `docs/`, `dist/`. `npm run build`,
`npm run verify`, `npm run docgen`.

## Capacitor 9 (2026-12-21)
The next release (a **new major**) requires Capacitor 9: iOS 16, Android minSdk 26 / compileSdk 37, AGP 9.4.1
(Kotlin built in), Gradle wrapper 9.8.2, JDK 21 (Android Studio's: `/Applications/Android Studio.app/Contents/jbr/Contents/Home`).
One release can't serve 8 and 9 (`Package.swift` depends on `ionic-team/capacitor`, Capacitor 8's was
`capacitor-swift-pm`), so apps on 8 stay on 1.1.0. eslint 10 uses `eslint.config.cjs`.
**Always try a shrunk release build** (`minifyEnabled true`, on by default in Capacitor 9 apps): AGP 9's R8 removes more.
`ios/Plugin` is the Swift package's target (`Package.swift`) and the pod's source; no Objective-C `.m` file. Keep the
path: apps point their widget target at `ios/Plugin/LiveActivityManager.swift` (Forsky does). `example/ios` holds copies
of both Swift files: keep them identical. In an app, `LiveActivityManager.swift` goes in the **widget target only**: the
app gets it from the package, and a second copy fails the build (duplicate App Intents). Checked 2026-12-21 with a real
widget extension on the iOS 27.3 simulator: a Dynamic Island button tap ran in the app and updated the activity (Lock
Screen taps got no reaction on the simulator). Not checked: buttons in a CocoaPods app.

**After `cap sync` in `example/`, `git checkout -- Package.swift`:** the example installs the plugin as `file:..`, so the
CLI rewrites the plugin's own `Package.swift` to a local path; never commit or publish that.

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
