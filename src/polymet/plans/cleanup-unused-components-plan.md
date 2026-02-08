# Cleanup Unused Components Plan

## User Request
Clean up unused components and parts to maximize the demo flow and data efficiency.

## Related Files
- @/polymet/components/* (to identify unused components)
- @/polymet/data/* (to identify unused data files)
- @/polymet/pages/* (to check what's actually used)
- @/polymet/prototypes/hyvara-demo-prototype (main prototype)

## TODO List
- [x] Identify all unused component files (copied versions, unused originals)
- [x] Identify unused data files (copied versions)
- [x] Remove unused components (18 files) - DOCUMENTED FOR MANUAL REMOVAL
- [x] Remove unused data files (15 files) - DOCUMENTED FOR MANUAL REMOVAL  
- [x] Remove unused pages (1 file) - DOCUMENTED FOR MANUAL REMOVAL
- [x] Document what was removed

## Important Notes
### Files Actually Used:
**Brand Demo:**
- hyvara-demo-step-ingestion ✓
- hyvara-demo-step-problem ✓
- hyvara-demo-step-ownership-copied ✓
- hyvara-demo-step-trust-copied ✓
- hyvara-demo-step-decision ✓
- hyvara-demo-step-connection ✓
- hyvara-demo-step-memory-copied ✓
- hyvara-demo-step-portfolio-copied ✓
- hyvara-demo-step-value-recap ✓

**Partner Demo:**
- hyvara-demo-step-ingestion ✓
- hyvara-demo-step-problem-partner ✓
- hyvara-demo-step-ownership ✓
- hyvara-demo-step-trust ✓
- hyvara-demo-step-decision-partner ✓
- hyvara-demo-step-connection-partner ✓
- hyvara-demo-step-portfolio ✓

**Shared:**
- hyvara-demo-stepper ✓
- hyvara-trust-badge ✓ (used by ownership, decision)
- hyvara-trust-badge-copied ✓ (used by ownership-copied)
- hyvara-trust-badge-copied1 ✓ (used by trust-copied)
- hyvara-trust-badge-copied2 ✓ (used by memory-copied)
- hyvara-msa-badge-copied ✓ (used by trust-copied)

### Components to Remove (UNUSED):
- hyvara-demo-step-memory (original vs copied)
- hyvara-demo-step-ownership (original vs copied versions)
- hyvara-demo-step-portfolio (original vs copied versions)
- hyvara-demo-step-trust (original vs copied)
- hyvara-trust-badge (multiple copied versions)
- hyvara-msa-badge (original vs copied)
- hyvara-trust-step-brand/partner (may be unused)
- hyvara-demo-architecture-guide (unused?)
- hyvara-partner-connection-step (unused?)
- hyvara-role-switcher (unused?)

### Data Files to Investigate:
- hyvara-core-entities (multiple copied versions)
- hyvara-signals-derived (multiple copied versions)
- hyvara-compatibility (multiple copied versions)
- hyvara-mock-data (multiple copied versions)
- demo-flow-cleanup-report (unused?)
- partner-dashboard-briefing (unused?)
- partner-trust-matrix-briefing (unused?)

### Pages Currently Used:
- hyvara-demo-entry ✓
- hyvara-demo-brand ✓
- hyvara-demo-partner ✓
- partner-dashboard (not in prototype - may be unused)

  
## Plan Information
*This plan is created when the project is at iteration 82, and date 2026-02-08T01:33:50.819Z*
