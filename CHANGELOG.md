# Changelog

All notable changes to this project will be documented in this file.

## [3.0.3] - 2026-12-23

### Fixed
- Fixed centered toast notifications (`top-center` / `bottom-center`) shifting sideways during the `bump-up` auto-hide animation.
- Added responsive mobile layout rules for toast containers (`<= 480px`) and demo page grids (`<= 640px`).

## [3.0.0] - 2026-08-05

### Added
- Glass UI (Glassmorphism) design system for toast notifications and confirm dialogs.
- Zero-config automatic style injection (`injectStyles`) with SSR safety.
- CSS variable theming support (`--h-primary-color`, `--h-glass-blur`, `--h-border-radius`, etc.).
