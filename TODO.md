# TODO — @ciabosoftwaresolutions/capacitor-live-activities

<!--
One section per task: Goal / Done / Missing, kept current while working so the
next session can continue where this one stopped. Delete a task's section once
it is completely finished (move lasting facts into CLAUDE.md first).
Workspace-wide and cross-repo tasks: the top-level TODO.md.
-->

## Platform upgrade 2026-27 (Spring Boot 4.2, Angular 22, Capacitor 9)
- Goal: this repo's part of the workspace upgrade (full plan in the root `TODO.md`, same title).
- Done (2026-12-21, staged): upgraded to Capacitor 9 with the official migration tool plus hand fixes; web, lint, iOS and
  Android builds pass; tried in a throwaway Capacitor 9 app (Swift package and CocoaPods; shrunk Android release).
  Added `Package.swift`; podspec renamed to what the CLI expects.
- Released: **2.0.0** on npm (2026-12-22, by the workflow).
- Missing: when Forsky moves to it, take
  `LiveActivitiesPlugin.swift` and `LiveActivityManager.swift` out of its app target (keep the latter in the widget target).
  Try the action buttons on a real iPhone, on the Lock Screen too.

## iOS push tokens and stale date (found 2026-12-21, not changed)
- Goal: make two documented options work on iOS.
- Done: nothing; found while building for Capacitor 9.
- Missing: `start()` requests the activity with `pushType: nil`, so iOS never issues a per-activity token:
  `getPushToken()` / `pushTokenUpdated` stay empty and per-activity APNs updates can't work (needs `.token`).
  `staleAfterSeconds` is computed but never passed on (`staleDate`); its description in `definitions.ts` also describes
  something else (time visible after `end()`). Test on a real iPhone.
