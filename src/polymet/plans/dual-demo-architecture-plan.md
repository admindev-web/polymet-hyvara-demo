# Dual Demo Architecture Plan

## User Request
Restructure the demo into two separate, parallel flows:
1. Brand Account Executive Demo (freeze existing)
2. Partner Account Executive Demo (new, independent)

Each flow must have its own pages, components, and copy. Only low-level UI primitives should be shared.

## Related Files
- @/polymet/pages/hyvara-demo (to rename to brand-specific)
- @/polymet/pages/hyvara-demo-brand (to create - Brand AE flow)
- @/polymet/pages/hyvara-demo-partner (to create - Partner AE flow)
- @/polymet/pages/hyvara-demo-entry (to create - role selection)
- @/polymet/components/hyvara-demo-step-* (to duplicate for partner flow)
- @/polymet/prototypes/hyvara-demo-prototype (to create - routing)

## TODO List
- [x] Create role selection entry page
- [x] Rename existing demo page to brand-specific
- [x] Create Brand AE step pages (9 steps)
- [x] Create Partner AE step pages (9 steps)
- [x] Create prototype with routing for both flows
- [x] Update shared components to remain role-agnostic
- [x] Test navigation between flows

## Important Notes
- Freeze existing Brand AE demo - no more role conditionals
- Partner AE demo must be fully independent
- Share only: badges, buttons, cards, logo, stepper UI
- Each flow has its own narrative, copy, and layout
- Role switcher becomes role selector at entry point

  
## Plan Information
*This plan is created when the project is at iteration 1, and date 2026-02-06T20:10:59.855Z*
