/**
 * PARTNER DASHBOARD - CHATGPT BRIEFING DOCUMENT
 * 
 * This document provides a complete overview of the Partner AE Dashboard
 * implementation for the Hyvara demo application.
 */

export const partnerDashboardBriefing = {
  // ============================================================================
  // OVERVIEW
  // ============================================================================
  overview: {
    title: "Partner AE Dashboard - Command Center",
    purpose: "Multi-brand account management surface for Partner Account Executives",
    keyInsight: "Partners own customer relationships across MULTIPLE brands simultaneously - this is their unfair advantage",
    userPersona: "Partner Account Executive (Partner AE) at a systems integrator/consulting firm",
    route: "/partner/dashboard",
    demoContext: "Post-demo destination - where Partner AEs land after completing the demo flow"
  },

  // ============================================================================
  // CORE CONCEPT: THE PARTNER ADVANTAGE
  // ============================================================================
  coreValue: {
    uniquePosition: "Partners have a relationship with the customer that spans multiple technology brands",
    hiddenLeverage: "Each brand represents a PARALLEL, NON-COMPETING sales motion the partner can activate simultaneously",
    revenueMultiplier: "One customer relationship = multiple concurrent revenue streams",
    example: "FinanceHub Solutions has Adobe, ServiceNow, AND Microsoft opportunities - 3 parallel plays, $720K total pipeline"
  },

  // ============================================================================
  // DATA MODEL
  // ============================================================================
  dataModel: {
    accountLevel: {
      description: "Partner-owned customer or prospect",
      attributes: [
        "Account Name (e.g., 'GlobalRetail Corp')",
        "Relationship Type: 'Customer' or 'Prospect'",
        "Industry (e.g., 'Retail', 'Financial Services')",
        "Region (e.g., 'North America')",
        "Employee Count (e.g., '5,000+', '1,000-5,000')",
        "Partner Capabilities: delivery, presales, expansion (boolean flags)",
        "Total Revenue Opportunity (sum of all brand mappings)",
        "Last Activity timestamp"
      ],
      note: "This is the PARTNER'S account - they own the customer relationship"
    },
    brandMappingLevel: {
      description: "Individual brand opportunities within a partner account",
      attributes: [
        "Brand Name (e.g., 'Adobe', 'Microsoft', 'ServiceNow')",
        "Brand AE Name (e.g., 'Sarah Mitchell')",
        "Brand AE Initials (for avatar, e.g., 'SM')",
        "Trust Score (0-100, computed by Hyvara)",
        "Trust Tier ('high', 'medium', 'low')",
        "Deal Stage (optional: 'Discovery', 'Qualification', 'Proposal', 'Expansion')",
        "Individual opportunity value (part of account total)"
      ],
      note: "Each brand mapping represents a SEPARATE sales motion with a different Brand AE"
    },
    parallelOpportunities: {
      description: "When an account has 2+ brand mappings, it's flagged as 'parallel opportunities'",
      significance: "This is the CORE VALUE PROP - multiple non-competing deals in one account",
      visualization: "Orange alert badge showing '2 parallel opportunities' or '3 parallel opportunities'"
    }
  },

  // ============================================================================
  // UI STRUCTURE
  // ============================================================================
  uiStructure: {
    header: {
      left: [
        "Hyvara logo (full variant, large size, dark theme)",
        "Vertical divider",
        "Title: 'Partner Dashboard'",
        "Subtitle: 'Command Center'"
      ],
      right: [
        "'Back to Demo' button (links to /demo/partner)",
        "'Filters' button (outline style)",
        "User avatar (orange gradient circle with initials 'RC')"
      ]
    },
    statsOverview: {
      description: "4-card grid showing key metrics",
      cards: [
        {
          label: "Total Accounts",
          value: "5",
          icon: "BuildingIcon",
          style: "Standard card"
        },
        {
          label: "Customers",
          value: "3",
          icon: "UsersIcon",
          style: "Standard card"
        },
        {
          label: "Prospects",
          value: "2",
          icon: "TrendingUpIcon",
          style: "Standard card"
        },
        {
          label: "Pipeline Value",
          value: "$1.95M",
          icon: "ZapIcon",
          style: "Highlighted with orange gradient background and border"
        }
      ]
    },
    searchAndFilters: {
      searchBar: {
        placeholder: "Search accounts...",
        icon: "SearchIcon",
        functionality: "Filters accounts by name (case-insensitive)"
      },
      typeFilter: {
        options: ["All Accounts", "Customers", "Prospects"],
        functionality: "Filters by relationship type"
      }
    },
    accountsTable: {
      columns: [
        {
          name: "Account",
          span: "3/12",
          content: [
            "Account name (bold, hover effect)",
            "Industry • Region",
            "Employee count"
          ]
        },
        {
          name: "Type",
          span: "1/12",
          content: "Badge: 'Customer' (orange) or 'Prospect' (outline)"
        },
        {
          name: "Brand Mappings",
          span: "4/12",
          content: [
            "List of brand opportunities (2-3 per account)",
            "Each mapping shows: Brand AE avatar, name, brand, deal stage, trust badge",
            "Alert badge for parallel opportunities (2+ brands)"
          ]
        },
        {
          name: "Capabilities",
          span: "2/12",
          content: "Badges: Delivery, Presales, Expansion (orange outline)"
        },
        {
          name: "Opportunity",
          span: "2/12",
          content: [
            "Total revenue value (bold, large)",
            "Last activity timestamp"
          ]
        }
      ],
      interactivity: [
        "Hover effect on rows (background highlight)",
        "External link icon appears on account name hover",
        "Brand mapping cards have hover border effect"
      ]
    },
    insightBanner: {
      description: "Orange gradient banner at bottom highlighting the core value",
      icon: "ZapIcon in orange circle",
      title: "Hidden Leverage Discovered",
      message: "You have 3 accounts with multiple brand overlaps. Each brand represents a parallel, non-competing sales motion you can activate simultaneously. This is your unfair advantage."
    }
  },

  // ============================================================================
  // SAMPLE DATA
  // ============================================================================
  sampleData: {
    accounts: [
      {
        name: "GlobalRetail Corp",
        type: "Customer",
        industry: "Retail",
        region: "North America",
        employees: "5,000+",
        brands: [
          { name: "Adobe", ae: "Sarah Mitchell", stage: "Discovery", trust: 87, tier: "high" },
          { name: "Microsoft", ae: "James Wilson", stage: "Qualification", trust: 72, tier: "medium" }
        ],
        capabilities: ["Delivery", "Presales", "Expansion"],
        opportunity: "$450K",
        lastActivity: "2 days ago",
        parallelOpportunities: 2
      },
      {
        name: "TechVentures Inc",
        type: "Prospect",
        industry: "Technology",
        region: "North America",
        employees: "1,000-5,000",
        brands: [
          { name: "ServiceNow", ae: "Emily Rodriguez", stage: "Proposal", trust: 91, tier: "high" }
        ],
        capabilities: ["Delivery", "Presales"],
        opportunity: "$280K",
        lastActivity: "5 hours ago",
        parallelOpportunities: 0
      },
      {
        name: "FinanceHub Solutions",
        type: "Customer",
        industry: "Financial Services",
        region: "North America",
        employees: "10,000+",
        brands: [
          { name: "Adobe", ae: "Michael Chen", stage: "Expansion", trust: 78, tier: "medium" },
          { name: "ServiceNow", ae: "Lisa Park", stage: "Discovery", trust: 85, tier: "high" },
          { name: "Microsoft", ae: "David Kumar", stage: null, trust: 68, tier: "medium" }
        ],
        capabilities: ["Delivery", "Presales", "Expansion"],
        opportunity: "$720K",
        lastActivity: "1 day ago",
        parallelOpportunities: 3
      },
      {
        name: "HealthCare Dynamics",
        type: "Prospect",
        industry: "Healthcare",
        region: "North America",
        employees: "5,000+",
        brands: [
          { name: "Microsoft", ae: "Rachel Green", stage: "Discovery", trust: 82, tier: "high" }
        ],
        capabilities: ["Delivery"],
        opportunity: "$320K",
        lastActivity: "3 days ago",
        parallelOpportunities: 0
      },
      {
        name: "Manufacturing Pro Ltd",
        type: "Customer",
        industry: "Manufacturing",
        region: "North America",
        employees: "1,000-5,000",
        brands: [
          { name: "Adobe", ae: "Tom Anderson", stage: null, trust: 75, tier: "medium" }
        ],
        capabilities: ["Delivery", "Presales", "Expansion"],
        opportunity: "$180K",
        lastActivity: "1 week ago",
        parallelOpportunities: 0
      }
    ],
    summary: {
      totalAccounts: 5,
      customers: 3,
      prospects: 2,
      accountsWithParallelOpportunities: 2,
      totalPipeline: "$1.95M",
      averageOpportunityValue: "$390K"
    }
  },

  // ============================================================================
  // BUSINESS LOGIC
  // ============================================================================
  businessLogic: {
    trustScores: {
      description: "Computed by Hyvara based on 4 dimensions",
      dimensions: [
        "Expertise & Capability (certifications, vertical experience)",
        "Track Record (deal history, project success)",
        "Verification & Confidence (MSA, NDA, artifacts)",
        "Engagement & Responsiveness (activity, communication)"
      ],
      tiers: {
        high: "85-100 (green badge)",
        medium: "65-84 (blue badge)",
        low: "0-64 (yellow badge)"
      },
      note: "Trust scores are PER BRAND MAPPING - same partner can have different trust with different brands"
    },
    partnerCapabilities: {
      delivery: "Can deliver implementation projects",
      presales: "Can provide pre-sales technical support",
      expansion: "Can drive expansion/upsell opportunities"
    },
    relationshipTypes: {
      customer: "Existing customer with active relationship",
      prospect: "Prospective customer, no active projects yet"
    },
    parallelOpportunitiesLogic: {
      trigger: "Account has 2 or more brand mappings",
      visualization: "Orange alert badge with count",
      message: "'{count} parallel opportunities'",
      significance: "Core value prop - multiple non-competing revenue streams"
    }
  },

  // ============================================================================
  // USER WORKFLOWS
  // ============================================================================
  userWorkflows: {
    viewAllAccounts: {
      goal: "See all partner-owned accounts at a glance",
      steps: [
        "Land on dashboard",
        "Scan stats overview (5 accounts, $1.95M pipeline)",
        "Review accounts table"
      ],
      result: "Understand portfolio health and opportunity distribution"
    },
    identifyParallelOpportunities: {
      goal: "Find accounts with multiple brand opportunities",
      steps: [
        "Scan 'Brand Mappings' column",
        "Look for orange alert badges",
        "Identify accounts with 2+ brands"
      ],
      result: "Discover hidden leverage - GlobalRetail (2 brands), FinanceHub (3 brands)"
    },
    searchForAccount: {
      goal: "Find specific account quickly",
      steps: [
        "Type account name in search bar",
        "Table filters in real-time"
      ],
      result: "Quickly access account details"
    },
    filterByType: {
      goal: "Focus on customers or prospects",
      steps: [
        "Click type filter dropdown",
        "Select 'Customers' or 'Prospects'"
      ],
      result: "View filtered subset of accounts"
    },
    assessBrandRelationships: {
      goal: "Understand trust levels with different brands",
      steps: [
        "Review brand mappings for an account",
        "Check trust badges (color-coded)",
        "Note deal stages"
      ],
      result: "Prioritize which brand relationships to activate first"
    }
  },

  // ============================================================================
  // DESIGN SYSTEM
  // ============================================================================
  designSystem: {
    colorPalette: {
      primary: "Orange (#f97316 and gradients) - Hyvara brand color",
      background: "Dark slate (#0f172a, #1e293b)",
      text: {
        primary: "White/foreground",
        secondary: "Slate-400 (muted)",
        accent: "Orange-400"
      },
      borders: "Slate-800 (subtle)",
      highlights: "Orange gradients for emphasis"
    },
    typography: {
      headings: "Bold, white text",
      body: "Regular, muted text",
      labels: "Uppercase, tracking-wider, muted",
      values: "Large, bold for metrics"
    },
    components: {
      cards: "Rounded-xl, border, dark background",
      badges: {
        customer: "Orange background, orange text",
        prospect: "Outline, muted text",
        capabilities: "Orange outline, orange text",
        trust: "Color-coded by tier (green/blue/yellow)"
      },
      avatars: "Orange gradient circles with white initials",
      buttons: "Outline style with border-border",
      inputs: "Dark background, border-border"
    },
    spacing: {
      container: "max-w-[1600px] mx-auto px-8",
      sections: "space-y-8",
      cards: "p-6",
      table: "px-6 py-5"
    }
  },

  // ============================================================================
  // NARRATIVE CONTEXT
  // ============================================================================
  narrativeContext: {
    demoJourneyPosition: "Final destination after Partner AE demo flow",
    previousStep: "The Partner Advantage (demo step 7)",
    keyMessage: "This is your command center - where you manage your unfair advantage",
    userEmotion: "Empowered, strategic, in control",
    businessValue: "Visibility into multi-brand leverage, prioritization of parallel opportunities",
    nextActions: [
      "Explore accounts with parallel opportunities",
      "Coordinate with Brand AEs",
      "Activate multiple sales motions simultaneously"
    ]
  },

  // ============================================================================
  // TECHNICAL IMPLEMENTATION
  // ============================================================================
  technicalDetails: {
    filePath: "@/polymet/pages/partner-dashboard",
    route: "/partner/dashboard",
    dependencies: [
      "@/components/ui/input",
      "@/components/ui/button",
      "@/components/ui/badge",
      "@/components/ui/select",
      "@/polymet/components/hyvara-trust-badge",
      "@/polymet/components/hyvara-logo"
    ],
    stateManagement: {
      searchQuery: "useState<string> - filters accounts by name",
      filterType: "useState<string> - filters by relationship type ('all', 'customer', 'prospect')"
    },
    dataStructure: {
      mockAccounts: "PartnerAccount[] - array of 5 sample accounts",
      stats: "Computed from mockAccounts (totals, counts, pipeline value)"
    },
    styling: "Tailwind CSS with dark theme, semantic color classes",
    icons: "lucide-react"
  },

  // ============================================================================
  // KEY DESIGN DECISIONS
  // ============================================================================
  designDecisions: {
    accountCentricView: {
      decision: "Group by partner account, not by brand",
      rationale: "Partners think in terms of customer relationships, not brand silos",
      implementation: "Each row = one account, with nested brand mappings"
    },
    parallelOpportunitiesHighlight: {
      decision: "Visually flag accounts with 2+ brands",
      rationale: "This is the core value prop - must be immediately visible",
      implementation: "Orange alert badge with count below brand mappings"
    },
    trustBadgePerBrand: {
      decision: "Show trust score for each brand mapping",
      rationale: "Partner's trust varies by brand - not a single score",
      implementation: "Small trust badge next to each brand AE"
    },
    capabilitiesAsFilters: {
      decision: "Show partner capabilities as badges",
      rationale: "Helps partners understand what they can offer each account",
      implementation: "Orange outline badges: Delivery, Presales, Expansion"
    },
    insightBanner: {
      decision: "Add educational banner at bottom",
      rationale: "Reinforce the 'parallel opportunities' value prop",
      implementation: "Orange gradient banner with ZapIcon and explanatory text"
    }
  },

  // ============================================================================
  // FUTURE ENHANCEMENTS
  // ============================================================================
  futureEnhancements: [
    "Click-through to account detail pages",
    "Inline editing of deal stages",
    "Filtering by capabilities, industry, region",
    "Sorting by opportunity value, trust score, last activity",
    "Bulk actions (assign, tag, export)",
    "Activity timeline per account",
    "Integration with CRM systems",
    "Real-time notifications for Brand AE requests",
    "Revenue forecasting based on deal stages",
    "Partner performance analytics"
  ]
};

export default partnerDashboardBriefing;