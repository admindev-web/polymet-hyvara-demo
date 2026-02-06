/**
 * Hyvara Demo Architecture
 * 
 * This file documents the dual-flow demo architecture that separates
 * Brand AE and Partner AE experiences into independent, parallel flows.
 */

export interface DemoArchitecture {
  overview: string;
  flows: DemoFlow[];
  sharedComponents: string[];
  routingStructure: RoutingStructure;
  designPrinciples: string[];
}

export interface DemoFlow {
  name: string;
  role: "brand" | "partner";
  entryPoint: string;
  pages: string[];
  narrative: string;
  keyFeatures: string[];
}

export interface RoutingStructure {
  entry: string;
  brandFlow: string;
  partnerFlow: string;
  exitPoints: string[];
}

/**
 * Demo Architecture Overview
 */
export const demoArchitecture: DemoArchitecture = {
  overview: `
    The Hyvara demo is structured as two separate, parallel flows:
    1. Brand Account Executive Demo
    2. Partner Account Executive Demo
    
    Each flow has its own pages, narrative, and user journey.
    Only low-level UI primitives (badges, buttons, cards) are shared.
    This architecture allows each demo to evolve independently while
    serving as a true product blueprint, not just a visual demo.
  `,

  flows: [
    {
      name: "Brand Account Executive Demo",
      role: "brand",
      entryPoint: "/demo/brand",
      pages: [
        "@/polymet/pages/hyvara-demo-brand",
      ],
      narrative: `
        Brand AE perspective: You're an Adobe Account Executive managing
        enterprise accounts. You need to find trusted partners who can help
        you close deals faster. The demo shows how Hyvara surfaces partner
        matches, scores their influence, and enables warm introductions.
      `,
      keyFeatures: [
        "Upload target account list",
        "Find partners with influence at your accounts",
        "View Hyvara Trust Score™ for each partner",
        "Request warm intros and presales support",
        "Track partner engagement and deal progress",
      ],
    },
    {
      name: "Partner Account Executive Demo",
      role: "partner",
      entryPoint: "/demo/partner",
      pages: [
        "@/polymet/pages/hyvara-demo-partner",
      ],
      narrative: `
        Partner AE perspective: You're a partner seeking brand collaboration.
        You need to identify which brand AEs own accounts where you have
        influence. The demo shows how Hyvara matches you with brand AEs,
        reveals ownership, and enables co-selling opportunities.
      `,
      keyFeatures: [
        "Upload your target account list and CRM",
        "Match with brand AEs at your target accounts",
        "See who owns accounts on the brand side",
        "Offer presales support and build relationships",
        "Track co-selling opportunities and engagement",
      ],
    },
  ],

  sharedComponents: [
    "@/polymet/components/hyvara-demo-stepper",
    "@/polymet/components/hyvara-demo-step-ingestion",
    "@/polymet/components/hyvara-demo-step-problem",
    "@/polymet/components/hyvara-demo-step-ownership",
    "@/polymet/components/hyvara-demo-step-trust",
    "@/polymet/components/hyvara-demo-step-decision",
    "@/polymet/components/hyvara-demo-step-connection",
    "@/polymet/components/hyvara-demo-step-memory",
    "@/polymet/components/hyvara-demo-step-portfolio",
    "@/polymet/components/hyvara-demo-step-value-recap",
    "@/polymet/components/hyvara-trust-badge",
    "@/polymet/components/hyvara-msa-badge",
    "@/polymet/components/hyvara-logo",
  ],

  routingStructure: {
    entry: "/demo",
    brandFlow: "/demo/brand",
    partnerFlow: "/demo/partner",
    exitPoints: ["/demo", "/login"],
  },

  designPrinciples: [
    "Separation of Concerns: Each flow is independent and can evolve separately",
    "No Role Conditionals: Pages don't switch behavior based on role toggles",
    "Shared Primitives Only: Only low-level UI components are shared",
    "True Product Blueprint: Demo structure mirrors actual product architecture",
    "Independent Evolution: Changes to one flow don't affect the other",
    "Clear Entry Points: Users explicitly choose their demo path",
    "Consistent Navigation: Both flows use the same stepper and navigation patterns",
    "Role-Specific Narrative: Each flow has its own copy, examples, and use cases",
  ],
};

/**
 * Migration Notes
 * 
 * The original demo page (@/polymet/pages/hyvara-demo) used role-based
 * conditionals and a role switcher. This has been replaced with:
 * 
 * 1. Entry page (@/polymet/pages/hyvara-demo-entry) - Role selection
 * 2. Brand demo page (@/polymet/pages/hyvara-demo-brand) - Brand AE flow
 * 3. Partner demo page (@/polymet/pages/hyvara-demo-partner) - Partner AE flow
 * 
 * The role switcher component is no longer used in the demo flows.
 * Each flow is now a separate, independent experience.
 */

/**
 * Step Components
 * 
 * Step components accept a `userRole` prop to customize content:
 * - HyvaraDemoStepProblem: Shows role-specific problem statements
 * - Other steps: Currently role-agnostic, can be customized as needed
 * 
 * This allows step components to be shared while still providing
 * role-specific narratives when necessary.
 */

/**
 * Routing Structure
 * 
 * /demo                  -> Entry page (role selection)
 * /demo/brand           -> Brand AE demo flow
 * /demo/partner         -> Partner AE demo flow
 * 
 * Navigation:
 * - Entry page has links to both flows
 * - Each flow has "Exit Demo" button that returns to entry
 * - Flows are independent - no switching between them mid-demo
 */

/**
 * Future Enhancements
 * 
 * 1. Create partner-specific step components for steps that need
 *    significantly different content (not just copy changes)
 * 
 * 2. Add role-specific data mocks for each flow to show different
 *    accounts, partners, and scenarios
 * 
 * 3. Consider adding a "Compare Flows" view for internal teams to
 *    see both perspectives side-by-side
 * 
 * 4. Add analytics tracking to understand which demo path is more
 *    effective for different user segments
 */

export default demoArchitecture;
