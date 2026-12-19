# Changelog

All notable changes to **jellyfoo** are documented in this file.

## [2.0.0] - 2026-12-19
- Added 9 new pastel flavors (77 total)
- Exposed `getSampleRate`, `getMeshPosition`, `getMeshRotationY`, `getFlavorNames`, and capability helpers
- Refined mobile typography and counter/label spacing
- Bumped service worker cache to `jellyfoo-v15`

## [1.9.0] - 2026-12-17
- Added 8 new pastel flavors (68 total)
- Exposed `getEmissiveIntensity`, `getClearcoatRoughness`, `getSceneChildCount`, `getActivePresetIndex`, `getDialogCount`, and `isCanvasFocused`
- Added mobile dialog/footer/nav responsive refinements
- Bumped service worker cache to `jellyfoo-v14`

## [1.8.0] - 2026-12-17
- Added 10 new pastel flavors
- Exposed `getPhysicsConfig`, `getPitchRange`, and `JellyApp` state helpers
- Added mobile nav/hero responsive refinements
- Bumped service worker cache to `jellyfoo-v13`

## [1.7.2] - 2026-12-17
- Added 3 new pastel flavors (`Vanilla Bean`, `Plum Sorbet`, `Aqua Mint`)
- Exposed `getGeometrySegments()` in `JellyPhysics`
- Added `overscroll-behavior: contain` on dialogs
- Bumped service worker cache to `jellyfoo-v12`

## [1.7.1] - 2026-12-15
- Capitalized `Hibiscus` and added 3 new flavors (`Rosewater`, `Chambray`, `Buttercup`)
- Added dialog overflow scrolling and focus-visible polish
- Bumped service worker cache to `jellyfoo-v11`

## [1.7.0] - 2026-12-12
- Added 16 new pastel flavors (47 total)
- Added 250k, 500k, and 1M squish milestones
- Added dialog/toast/audio/physics inspection helpers
- Enhanced mobile & forced-colors responsive styling

## [1.6.0] - 2026-12-10
- Added 12 new pastel flavors (31 total)
- Added `masterVolume` and audio inspection helpers
- Added physics & app state inspection helpers
- Improved mobile responsive spacing and forced-colors accessibility

## [1.5.0] - 2026-12-09
- Added 8 new pastel flavors (19 total)
- Added `C` shortcut for random flavor selection
- Added forced-colors and print CSS support
- Exposed physics & audio inspection helpers

## [1.4.0] - 2026-12-08
- Added Cotton Candy and Ocean Breeze jelly flavors (11 total)
- Added `Home` / `End` and `Enter` keyboard shortcuts
- Added 5,000 and 10,000 squish milestone celebrations
- Persisted audio mute state in `localStorage`
- Clamped maximum vertex displacement and added double-click bounce

## [1.3.1] - 2026-12-08
- Made play zone keyboard-focusable with `tabindex="0"`
- Added soft lower-pitched chime on jelly reset
- Reset `document.title` when squish counter is reset
- Added active press scale feedback on color swatches

## [1.2.0] - 2026-12-05
- Added Matcha Latte and Honey Lemon jelly flavors
- Added squish milestone toast notifications
- Added `localStorage` persistence for squish count and selected flavor
- Added `prefers-reduced-motion` and `:focus-visible` accessibility support
