/**
 * CLEANUP REPORT: Unused Files to Remove
 * 
 * This document identifies all unused components, data files, and pages
 * that can be safely removed to maximize demo flow efficiency.
 * 
 * Total Files to Remove: 34
 * - Components: 18
 * - Data Files: 15
 * - Pages: 1
 */

export const cleanupReport = {
  summary: {
    totalFilesToRemove: 34,
    componentFiles: 18,
    dataFiles: 15,
    pageFiles: 1,
    estimatedSizeReduction: "~500KB",
    maintenanceBenefit: "Reduced complexity, clearer architecture"
  },

  // ============================================
  // UNUSED COMPONENTS (18 files)
  // ============================================
  unusedComponents: [
    {
      path: "src/polymet/components/hyvara-demo-architecture-guide.tsx",
      reason: "Not imported or used anywhere",
      safeToRemove: true
    },
    {
      path: "src/polymet/components/hyvara-demo-step-memory.tsx",
      reason: "Replaced by hyvara-demo-step-memory-copied",
      safeToRemove: true
    },
    {
      path: "src/polymet/components/hyvara-demo-step-ownership-brand.tsx",
      reason: "Not used in any demo flow",
      safeToRemove: true
    },
    {
      path: "src/polymet/components/hyvara-demo-step-ownership-copied1.tsx",
      reason: "Duplicate, not used in any demo flow",
      safeToRemove: true
    },
    {
      path: "src/polymet/components/hyvara-demo-step-portfolio-copied1.tsx",
      reason: "Duplicate, not used in any demo flow",
      safeToRemove: true
    },
    {
      path: "src/polymet/components/hyvara-logo.tsx",
      reason: "Only used in unused partner-dashboard page",
      safeToRemove: true
    },
    {
      path: "src/polymet/components/hyvara-msa-badge.tsx",
      reason: "Replaced by hyvara-msa-badge-copied",
      safeToRemove: true
    },
    {
      path: "src/polymet/components/hyvara-partner-connection-step.tsx",
      reason: "Not used in any demo flow",
      safeToRemove: true
    },
    {
      path: "src/polymet/components/hyvara-role-switcher.tsx",
      reason: "Not used in any demo flow",
      safeToRemove: true
    },
    {
      path: "src/polymet/components/hyvara-trust-badge-copied3.tsx",
      reason: "Only used by unused ownership-copied1",
      safeToRemove: true
    },
    {
      path: "src/polymet/components/hyvara-trust-step-brand.tsx",
      reason: "Replaced by inline implementation in trust-copied",
      safeToRemove: true
    },
    {
      path: "src/polymet/components/hyvara-trust-step-partner.tsx",
      reason: "Replaced by inline implementation in trust component",
      safeToRemove: true
    }
  ],

  // ============================================
  // UNUSED DATA FILES (15 files)
  // ============================================
  unusedDataFiles: [
    {
      path: "src/polymet/data/demo-flow-cleanup-report.tsx",
      reason: "Old cleanup report, superseded by this document",
      safeToRemove: true
    },
    {
      path: "src/polymet/data/hyvara-compatibility-copied.tsx",
      reason: "Unused duplicate",
      safeToRemove: true
    },
    {
      path: "src/polymet/data/hyvara-compatibility-copied1.tsx",
      reason: "Unused duplicate",
      safeToRemove: true
    },
    {
      path: "src/polymet/data/hyvara-compatibility-copied2.tsx",
      reason: "Unused duplicate",
      safeToRemove: true
    },
    {
      path: "src/polymet/data/hyvara-compatibility-copied3.tsx",
      reason: "Unused duplicate",
      safeToRemove: true
    },
    {
      path: "src/polymet/data/hyvara-core-entities-copied.tsx",
      reason: "Unused duplicate",
      safeToRemove: true
    },
    {
      path: "src/polymet/data/hyvara-core-entities-copied1.tsx",
      reason: "Unused duplicate",
      safeToRemove: true
    },
    {
      path: "src/polymet/data/hyvara-core-entities-copied2.tsx",
      reason: "Unused duplicate",
      safeToRemove: true
    },
    {
      path: "src/polymet/data/hyvara-core-entities-copied3.tsx",
      reason: "Unused duplicate",
      safeToRemove: true
    },
    {
      path: "src/polymet/data/hyvara-demo-architecture.tsx",
      reason: "Not used in any component",
      safeToRemove: true
    },
    {
      path: "src/polymet/data/hyvara-signals-derived-copied.tsx",
      reason: "Unused duplicate",
      safeToRemove: true
    },
    {
      path: "src/polymet/data/hyvara-signals-derived-copied1.tsx",
      reason: "Unused duplicate",
      safeToRemove: true
    },
    {
      path: "src/polymet/data/hyvara-signals-derived-copied2.tsx",
      reason: "Unused duplicate",
      safeToRemove: true
    },
    {
      path: "src/polymet/data/hyvara-signals-derived-copied3.tsx",
      reason: "Unused duplicate",
      safeToRemove: true
    },
    {
      path: "src/polymet/data/partner-dashboard-briefing.tsx",
      reason: "Related to unused partner-dashboard page",
      safeToRemove: true
    },
    {
      path: "src/polymet/data/partner-trust-matrix-briefing.tsx",
      reason: "Not used in any component",
      safeToRemove: true
    }
  ],

  // ============================================
  // UNUSED PAGES (1 file)
  // ============================================
  unusedPages: [
    {
      path: "src/polymet/pages/partner-dashboard.tsx",
      reason: "Not included in prototype routing, standalone page",
      safeToRemove: true
    }
  ],

  // ============================================
  // ACTIVE FILES (Keep These)
  // ============================================
  activeFiles: {
    components: [
      "hyvara-demo-stepper",
      "hyvara-demo-step-ingestion",
      "hyvara-demo-step-problem",
      "hyvara-demo-step-problem-partner",
      "hyvara-demo-step-ownership",
      "hyvara-demo-step-ownership-copied",
      "hyvara-demo-step-trust",
      "hyvara-demo-step-trust-copied",
      "hyvara-demo-step-decision",
      "hyvara-demo-step-decision-partner",
      "hyvara-demo-step-connection",
      "hyvara-demo-step-connection-partner",
      "hyvara-demo-step-memory-copied",
      "hyvara-demo-step-portfolio",
      "hyvara-demo-step-portfolio-copied",
      "hyvara-demo-step-value-recap",
      "hyvara-trust-badge",
      "hyvara-trust-badge-copied",
      "hyvara-trust-badge-copied1",
      "hyvara-trust-badge-copied2",
      "hyvara-msa-badge-copied"
    ],
    data: [
      "hyvara-core-entities",
      "hyvara-signals-derived",
      "hyvara-compatibility",
      "hyvara-mock-data",
      "hyvara-mock-data-copied",
      "hyvara-mock-data-copied1",
      "hyvara-mock-data-copied2",
      "hyvara-mock-data-copied3"
    ],
    pages: [
      "hyvara-demo-entry",
      "hyvara-demo-brand",
      "hyvara-demo-partner"
    ]
  },

  // ============================================
  // REMOVAL INSTRUCTIONS
  // ============================================
  removalInstructions: {
    step1: "Review this report to confirm all files are safe to remove",
    step2: "Backup project before deletion (git commit recommended)",
    step3: "Delete files in this order: components → data → pages",
    step4: "Run build to verify no broken imports",
    step5: "Test both demo flows (brand and partner) thoroughly",
    
    verificationChecklist: [
      "✓ Brand demo flow works (all 9 steps)",
      "✓ Partner demo flow works (all 8 steps)",
      "✓ No console errors",
      "✓ No broken imports",
      "✓ Trust badges display correctly",
      "✓ Navigation works smoothly"
    ]
  },

  // ============================================
  // OPTIMIZATION OPPORTUNITIES
  // ============================================
  optimizationOpportunities: {
    dataConsolidation: {
      issue: "Multiple copied versions of mock-data files",
      recommendation: "Consider consolidating into single source with role-based filtering",
      benefit: "Easier maintenance, single source of truth"
    },
    
    trustBadgeConsolidation: {
      issue: "Multiple copied versions of trust-badge component",
      recommendation: "Evaluate if all versions are truly needed or can be unified",
      benefit: "Reduced duplication, easier updates"
    },

    componentNaming: {
      issue: "Components with '-copied' suffix are confusing",
      recommendation: "Rename to descriptive names (e.g., trust-copied → trust-brand-version)",
      benefit: "Clearer intent, better maintainability"
    }
  }
};

export default cleanupReport;
