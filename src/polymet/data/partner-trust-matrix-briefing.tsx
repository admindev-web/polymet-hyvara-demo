/**
 * PARTNER AE TRUST MATRIX - CHATGPT BRIEFING
 * ===========================================
 * 
 * Component: @/polymet/components/hyvara-trust-step-partner
 * Context: Step 5 of Partner AE demo flow
 * Purpose: Multi-brand account matrix with trust scores and deal readiness signals
 */

export const partnerTrustMatrixBriefing = {
  // ============================================================================
  // OVERVIEW
  // ============================================================================
  overview: {
    title: "Partner AE Trust Matrix",
    purpose: "Show Partner AEs which brand reps they can trust across their customer accounts",
    keyInsight: "Overlap shows potential. Trust + readiness signals show who can actually execute.",
    userPersona: "Partner Account Executive managing multi-brand relationships",
    dataStructure: "Customer × Brand matrix with trust scores and deal readiness indicators",
  },

  // ============================================================================
  // DATA MODEL
  // ============================================================================
  dataModel: {
    description: "Each customer account has relationships with multiple brands (Adobe, Microsoft, ServiceNow)",
    
    customerLevel: {
      attributes: [
        "Customer name (e.g., Nike, JPMorgan Chase)",
        "Industry vertical",
        "hasNDA: boolean (Partner-level NDA - covers all brands)",
        "hasMSA: boolean (Partner-level MSA - covers all brands)",
        "projectsDelivered: number (Total projects delivered to this customer)",
      ],
      note: "NDA/MSA are PARTNER-ACCOUNT level agreements, not brand-specific",
    },

    brandCellLevel: {
      attributes: [
        "Brand name (Adobe, Microsoft, ServiceNow)",
        "Brand AE name (e.g., 'Sarah Mitchell') or null if Available",
        "Trust score (0-100) and tier (high/medium/low)",
        "Deal readiness signals: ['Customer Reference', 'Cert Verified', 'Compliance Ready']",
        "previouslyWorkedWith: boolean (YOU have worked with THIS person before)",
        "whyTrust: string (Explanation of trust score)",
      ],
      note: "Each cell represents a specific Brand AE relationship at that customer",
    },

    exampleData: {
      customer: "Nike",
      hasNDA: true,
      hasMSA: false,
      projectsDelivered: 2,
      brands: [
        {
          name: "Adobe",
          ae: "Sarah Mitchell",
          trustScore: 94,
          readiness: ["Customer Reference"],
          previouslyWorkedWith: true,
          whyTrust: "8-year relationship + proven delivery track record",
        },
        {
          name: "Microsoft",
          ae: "James Rivera",
          trustScore: 91,
          readiness: ["Cert Verified"],
          previouslyWorkedWith: false,
          whyTrust: "Certified team ready to engage",
        },
        {
          name: "ServiceNow",
          ae: null, // Available - no owner
          trustScore: null,
          readiness: [],
          previouslyWorkedWith: false,
          whyTrust: null,
        },
      ],
    },
  },

  // ============================================================================
  // UI FEATURES
  // ============================================================================
  uiFeatures: {
    brandScopeControl: {
      description: "Segmented control to focus on specific brands or view all",
      options: ["All Brands", "Adobe", "Microsoft", "ServiceNow"],
      behavior: {
        allBrands: "Shows all 3 brand columns with equal prominence",
        specificBrand: "Highlights selected brand column, dims others to 30% opacity",
        focusMode: "Matrix stays intact - no columns removed, just visual emphasis",
      },
      note: "This is NOT a filter - it's a focus mode that keeps all data visible",
    },

    quickFilters: {
      description: "Signal amplifiers that help Partner AEs find high-value opportunities",
      filters: [
        {
          name: "High Trust",
          level: "Cell-level",
          logic: "trustScore >= 90",
          behavior: "Dims cells that don't meet threshold",
        },
        {
          name: "Has NDA",
          level: "Cell-level (but data is customer-level)",
          logic: "account.hasNDA === true",
          behavior: "Dims cells where customer doesn't have NDA",
        },
        {
          name: "Has MSA",
          level: "Cell-level (but data is customer-level)",
          logic: "account.hasMSA === true",
          behavior: "Dims cells where customer doesn't have MSA",
        },
        {
          name: "Has References",
          level: "Cell-level",
          logic: "readiness includes 'Customer Reference'",
          behavior: "Dims cells without customer reference readiness",
        },
        {
          name: "Previously Delivered",
          level: "CUSTOMER-level",
          logic: "account.projectsDelivered > 0",
          behavior: "HIDES entire customer rows with 0 projects delivered",
        },
      ],
      filterLogic: {
        customerLevel: "Previously Delivered hides entire rows (Nike, JPMorgan, Walmart shown; Boeing, Pfizer hidden)",
        cellLevel: "Other filters dim individual brand cells that don't match",
        combined: "Can combine filters - e.g., 'Previously Delivered' + 'High Trust' shows only proven customers with high-trust reps",
      },
      note: "Filters are signal amplifiers, not hard filters. They mute noise to highlight signal.",
    },

    visualIndicators: {
      customerLevelBadges: [
        {
          badge: "NDA Active",
          color: "green",
          icon: "ShieldCheckIcon",
          meaning: "Partner has NDA with this customer (covers all brands)",
        },
        {
          badge: "MSA Active",
          color: "blue",
          icon: "FileCheckIcon",
          meaning: "Partner has MSA with this customer (covers all brands)",
        },
        {
          badge: "X Projects Delivered",
          color: "orange",
          icon: "AwardIcon",
          meaning: "Number of projects successfully delivered to this customer",
        },
      ],
      cellLevelBadges: [
        {
          badge: "Previously worked with [Name]",
          color: "green",
          meaning: "YOU (Partner AE) have worked with THIS specific Brand AE before",
        },
        {
          badge: "Customer Reference",
          color: "blue",
          meaning: "This Brand AE can provide customer references",
        },
        {
          badge: "Cert Verified",
          color: "blue",
          meaning: "This Brand AE has verified certifications",
        },
        {
          badge: "Compliance Ready",
          color: "blue",
          meaning: "This Brand AE is ready for compliance-heavy deals",
        },
      ],
      multiBrandHighlight: {
        description: "Rows with 2+ active brands get orange gradient background",
        purpose: "Visually highlight multi-brand coordination opportunities",
        styling: "bg-gradient-to-r from-orange-500/15 via-orange-500/8 to-transparent",
      },
    },

    trustBadge: {
      component: "HyvaraTrustBadge",
      display: "Shows trust tier (High/Medium/Low) + numeric score (0-100)",
      tiers: {
        high: "90-100 (green)",
        medium: "70-89 (yellow)",
        low: "0-69 (red)",
      },
    },
  },

  // ============================================================================
  // BUSINESS LOGIC
  // ============================================================================
  businessLogic: {
    trustCalculation: {
      dimensions: [
        "Track Record: Past delivery success",
        "Profile Match: Vertical expertise fit",
        "Engagement: Response rate and activity",
        "Verification: Artifact-backed credentials",
      ],
      note: "Trust score is computed from these 4 dimensions",
    },

    dealReadiness: {
      description: "Signals that indicate a Brand AE is ready to close deals",
      signals: [
        "Customer Reference: Can provide referenceable customers",
        "Cert Verified: Has verified certifications",
        "Compliance Ready: Ready for compliance-heavy deals (healthcare, finance)",
      ],
      purpose: "Separate from trust - shows execution readiness",
    },

    relationshipHistory: {
      customerLevel: "projectsDelivered shows institutional relationship",
      personLevel: "previouslyWorkedWith shows individual relationship",
      example: {
        nike: {
          projectsDelivered: 2,
          meaning: "Partner has delivered 2 projects to Nike (any brand)",
        },
        sarahMitchell: {
          previouslyWorkedWith: true,
          meaning: "YOU have worked with Sarah Mitchell specifically",
        },
      },
    },

    ndaMsaLogic: {
      level: "Partner-Account (not brand-specific)",
      meaning: "If Partner has NDA with Nike, it covers Adobe, Microsoft, ServiceNow reps",
      display: "Shown as customer-level badges, not per-brand",
      impact: "Reduces legal friction for ALL brand engagements at that customer",
    },
  },

  // ============================================================================
  // USER WORKFLOWS
  // ============================================================================
  userWorkflows: {
    scenario1_findHighTrustReps: {
      goal: "Find high-trust brand reps across all customers",
      steps: [
        "Click 'High Trust' filter",
        "Matrix dims cells with trust < 90",
        "Remaining bright cells show high-trust opportunities",
      ],
      result: "Quick visual scan of who to prioritize",
    },

    scenario2_focusOnBrand: {
      goal: "See all relationships with Adobe reps",
      steps: [
        "Click 'Adobe' in Brand Scope control",
        "Adobe column highlighted, others dimmed to 30%",
        "Matrix stays intact - no columns removed",
      ],
      result: "Focus on Adobe relationships while maintaining context",
    },

    scenario3_findProvenCustomers: {
      goal: "See only customers where we've delivered projects",
      steps: [
        "Click 'Previously Delivered' filter",
        "Customers with projectsDelivered = 0 are HIDDEN",
        "Only Nike, JPMorgan, Walmart remain visible",
      ],
      result: "Focus on proven customer relationships",
    },

    scenario4_combinedFilters: {
      goal: "Find high-trust Adobe reps at proven customers",
      steps: [
        "Click 'Previously Delivered' (hides Boeing, Pfizer)",
        "Click 'Adobe' in Brand Scope (focuses on Adobe column)",
        "Click 'High Trust' (dims cells with trust < 90)",
      ],
      result: "Laser-focused view of best Adobe opportunities at proven customers",
    },
  },

  // ============================================================================
  // KEY DESIGN DECISIONS
  // ============================================================================
  designDecisions: {
    decision1_brandScopeNotFilter: {
      decision: "Brand Scope is focus mode, not a filter",
      rationale: "Partner AEs need context - hiding columns loses multi-brand visibility",
      implementation: "Dim non-focused brands to 30% opacity, keep all columns visible",
    },

    decision2_customerLevelFiltering: {
      decision: "'Previously Delivered' hides entire customer rows",
      rationale: "Delivery history is a customer-level relationship, not brand-specific",
      implementation: "Filter checks account.projectsDelivered > 0, hides row if false",
    },

    decision3_cellLevelFiltering: {
      decision: "Other filters dim individual cells, don't hide rows",
      rationale: "Partner AEs need to see full account context, even if some cells don't match",
      implementation: "Apply opacity + grayscale to non-matching cells",
    },

    decision4_ndaMsaPlacement: {
      decision: "NDA/MSA badges at customer level, not per-brand",
      rationale: "These are partner-account agreements, not brand-specific",
      implementation: "Show badges in customer name column, not in brand cells",
    },

    decision5_previouslyWorkedWithBadge: {
      decision: "Show 'Previously worked with [Name]' badge in brand cells",
      rationale: "Personal relationship history is person-specific, not customer-specific",
      implementation: "Badge shows in brand cell, includes Brand AE name",
    },
  },

  // ============================================================================
  // TECHNICAL IMPLEMENTATION
  // ============================================================================
  technicalImplementation: {
    stateManagement: {
      activeFilters: "string[] - tracks which filters are active",
      brandScope: "'All Brands' | 'Adobe' | 'Microsoft' | 'ServiceNow'",
    },

    filterFunctions: {
      customerMatchesFilters: {
        purpose: "Determine if customer row should be visible",
        logic: "Checks 'Previously Delivered' at customer level, other filters at cell level",
        returns: "boolean - true if row should be shown",
      },
      cellMatchesFilters: {
        purpose: "Determine if individual cell should be highlighted or dimmed",
        logic: "Ignores 'Previously Delivered', checks other filters against cell data",
        returns: "boolean - true if cell matches active filters",
      },
    },

    styling: {
      focusedBrand: "opacity-100 + orange border + shadow",
      unfocusedBrand: "opacity-30",
      matchingCell: "opacity-100",
      nonMatchingCell: "opacity-35 + grayscale filter",
      availableCell: "opacity-40 (always muted)",
      multiBrandRow: "orange gradient background",
    },
  },

  // ============================================================================
  // SAMPLE DATA SUMMARY
  // ============================================================================
  sampleData: {
    customers: [
      {
        name: "Nike",
        hasNDA: true,
        hasMSA: false,
        projectsDelivered: 2,
        activeBrands: 2, // Adobe (Sarah Mitchell), Microsoft (James Rivera)
      },
      {
        name: "JPMorgan Chase",
        hasNDA: true,
        hasMSA: true,
        projectsDelivered: 5,
        activeBrands: 3, // All brands active
      },
      {
        name: "Walmart",
        hasNDA: true,
        hasMSA: true,
        projectsDelivered: 3,
        activeBrands: 2, // Adobe (Emily Rodriguez), Microsoft (Chris Thompson)
      },
      {
        name: "Boeing",
        hasNDA: false,
        hasMSA: false,
        projectsDelivered: 0,
        activeBrands: 1, // Adobe (Nina Patel)
      },
      {
        name: "Pfizer",
        hasNDA: false,
        hasMSA: false,
        projectsDelivered: 0,
        activeBrands: 2, // Microsoft (Rachel Green), ServiceNow (Tom Bradley)
      },
    ],
    totalActiveBrands: 12,
    multiBrandCustomers: 2, // JPMorgan (3), Walmart (2)
  },

  // ============================================================================
  // NARRATIVE CONTEXT
  // ============================================================================
  narrativeContext: {
    demoStep: "Step 5: The Trust Moment",
    previousStep: "Step 4: The Foundation (data ingestion)",
    nextStep: "Step 6: The Decision (partner comparison)",
    keyMessage: "Overlap is the start. Trust tells you who to bet on.",
    userEmotion: "Recognition - 'Finally, I can see who I can actually trust'",
    businessValue: "Reduces partner selection risk by surfacing trust + readiness signals",
  },
};

export default partnerTrustMatrixBriefing;