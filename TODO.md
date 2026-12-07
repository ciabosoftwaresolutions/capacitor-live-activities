# TODO — @ciabosoftwaresolutions/capacitor-live-activities

<!--
One section per task: Goal / Done / Missing, kept current while working so the
next session can continue where this one stopped. Delete a task's section once
it is completely finished (move lasting facts into CLAUDE.md first).
Workspace-wide and cross-repo tasks: the top-level TODO.md.
-->

_No open tasks._

## Platform upgrade 2026-27 (Spring Boot 4.2, Angular 22, Capacitor 9)
- Goal: this repo's part of the workspace upgrade (full plan, order and shared checklist in the root `TODO.md`, same title). Java stays 21. Rhythm: patches monthly, majors within ~6 months.
- Done: plan written 2026-12-07; nothing upgraded yet.
- Missing:
  - **Capacitor 8 → 9** (step 3): peer `@capacitor/core ^9`, `@capacitor/ios`/`android` ^9 devDeps, remove plugin-side deprecated APIs (Android `@NativePlugin`, old permission/activity-result APIs, Swift/ObjC removals), iOS deployment target 13.0 (podspec) → 16.0, rebuild the example app, publish a new major. **Podspec only → add `Package.swift` (SPM)**; Forsky (SPM app) uses it.
