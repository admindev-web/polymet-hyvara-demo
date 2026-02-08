// ============================================
// HYVARA SIGNALS & DERIVED DATA
// ============================================
// This file contains signals (inputs to trust calculation), derived concepts,
// and UX-only presentations. NONE of these are stored entities.

import type {
  Person,
  Organization,
  OrganizationProfile,
  PersonProfile,
  Account,
  TrustSnapshot,
  Match,
  AccountAssignment,
  VerificationArtifact,
  TrustTier,
  PartnerTier,
} from "@/polymet/data/hyvara-core-entities-copied1";

// ============================================
// SIGNALS (Input to Trust Calculation)
// ============================================

// These are NOT stored - they are computed from core entities and profiles

export interface PartnerSignals {
  partnerId: string;

  // From OrganizationProfile
  yearsAsPartner: number;
  partnerTier: PartnerTier;
  certificationCount: number;
  publicUseCaseCount: number;
  verticalExperience: string[];
  dealHistoryRange: string;
  averageDealSize: string;
  msaCoverage: string[]; // Account IDs with MSA

  // From Interactions
  responsivenessRate: number; // 0-1
  presalesAcceptanceRate: number; // 0-1

  // From AccountAssignments
  priorCollaborations: number;
  activeAccounts: number;
}

export interface AccountSignals {
  accountId: string;

  // From Account
  industry: string;
  region: string;
  type: "customer" | "prospect";

  // Computed from Matches
  sharedWithPartners: number;

  // Computed from AccountAssignments
  activePartners: number;
}

// ============================================
// DERIVED CONCEPTS (Computed, Not Stored)
// ============================================

// Match Intelligence (derived from Match + TrustSnapshot + Profiles)
export interface MatchIntelligence {
  matchId: string;

  // Derived from TrustSnapshot
  trustTier: TrustTier;
  trustScore: number;
  topDrivers: string[]; // Top 3 from explanation

  // Derived from Profiles
  productAlignment: string[];
  industryAlignment: string[];
  regionAlignment: string[];

  // Derived from OrganizationProfile
  differentiators: string[];
  bestFitReason?: string;

  // Derived from AccountAssignments
  hasDealIntent: boolean;
  dealIntentStatus?: "intent" | "submitted" | "approved";
}

// Partner Comparison Data (UX-only, not stored)
export interface PartnerComparisonData {
  partnerId: string;
  partnerName: string;
  partnerCompany: string;
  partnerAvatar: string;
  partnerTier: PartnerTier;
  trustTier: TrustTier;

  // Trust highlights (not raw scores)
  trustHighlights: {
    accountStrength: string;
    partnerReputation: string;
    engagementDepth: string;
    verificationConfidence: string;
  };

  // Profile differentiation
  yearsAsPartner: number;
  certificationCount: number;
  publicUseCases: number;
  verticalExperience: string[];
  averageDealSize: string;

  // MSA status (from VerificationArtifacts)
  msaStatus?: "active" | "in-progress" | "none";
  msaVerification?: "artifact-backed" | "self-asserted";

  // Engagement signals
  priorInteractions: number;
  responsivenessRate: number;

  // Verification level
  verificationLevel: "high" | "medium" | "low";

  // Risk indicators
  coverageLimitations?: string[];
}

// Trust Explanation (derived from TrustSnapshot + Profiles + Artifacts)
export interface TrustExplanation {
  accountId: string;
  accountName: string;
  partnerId: string;
  partnerName: string;
  partnerCompany: string;

  // Summary (one sentence)
  summaryStatement: string;

  // Trust drivers (top 3 from snapshot)
  trustDrivers: Array<{
    dimension: string;
    dimensionLabel: string;
    explanation: string;
    strength: "primary" | "secondary" | "tertiary";
  }>;

  // Profile differentiators (computed from profile)
  profileDifferentiators: Array<{
    category:
      | "expertise"
      | "experience"
      | "scale"
      | "specialization"
      | "coverage";
    statement: string;
    verificationState: string;
  }>;

  // Verification details (from artifacts)
  verificationDetails: Array<{
    category: string;
    verified: string[];
    systemDerived: string[];
    selfAsserted: string[];
  }>;

  // Risks & gaps (honest assessment)
  risksGaps?: Array<{
    category: string;
    statement: string;
    severity: "low" | "medium" | "high";
    mitigation?: string;
  }>;
}

// ============================================
// UX PRESENTATIONS (Not Stored)
// ============================================

// Partner Selection Card Data (for Stage 11)
export interface PartnerSelectionCardData {
  partnerId: string;
  partnerName: string;
  partnerCompany: string;
  partnerAvatar: string;
  partnerTier: PartnerTier;
  trustTier: TrustTier;

  // Trust explanation (top 3 drivers)
  trustExplanation: string[];

  // Vertical fit
  verticalFit: string[];

  // MSA status
  msaStatus?: "active" | "in-progress" | "none";
  msaVerification?: "artifact-backed" | "self-asserted";

  // Verification confidence
  verificationConfidence: "high" | "medium" | "low";

  // Rank (1-7, hard cap)
  rank: number;
}

// Match Card Display Data
export interface MatchCardDisplayData {
  matchId: string;
  partnerId: string;
  partnerName: string;
  partnerCompany: string;
  partnerAvatar: string;
  partnerRole: "partner";

  // Trust display
  trustTier: TrustTier;
  trustScore: number;

  // Match intelligence
  sharedAccountsCount: number;
  matchReason: string[];
  productAlignment: string[];
  industryAlignment: string[];

  // Differentiation
  differentiators: string[];
  bestFitReason?: string;

  // Signals
  hasDealRegIntent?: boolean;
}

// ============================================
// HELPER FUNCTIONS (Derive Data from Core Entities)
// ============================================

/**
 * Derive MatchIntelligence from core entities
 */
export function deriveMatchIntelligence(
  match: Match,
  trustSnapshot: TrustSnapshot,
  partnerProfile: OrganizationProfile,
  brandProfile: PersonProfile,
  accountAssignments: AccountAssignment[]
): MatchIntelligence {
  // Product alignment
  const productAlignment = partnerProfile.adobeProductFocus.value.filter((p) =>
    brandProfile.products.includes(p)
  );

  // Industry alignment
  const industryAlignment =
    partnerProfile.verticalExperience.primary.value.filter((i) =>
      brandProfile.industries.includes(i)
    );

  // Region alignment
  const regionAlignment = partnerProfile.geographicCoverage.value.filter((r) =>
    brandProfile.regions?.includes(r)
  );

  // Differentiators (computed from profile)
  const differentiators = generateDifferentiators(partnerProfile);

  // Deal intent (from account assignments)
  const assignmentsForMatch = accountAssignments.filter(
    (a) => a.matchId === match.id
  );
  const hasDealIntent = assignmentsForMatch.some(
    (a) =>
      a.notes.toLowerCase().includes("deal intent") ||
      a.notes.toLowerCase().includes("submitted") ||
      a.notes.toLowerCase().includes("approved")
  );

  return {
    matchId: match.id,
    trustTier: trustSnapshot.tier,
    trustScore: trustSnapshot.total,
    topDrivers: trustSnapshot.explanation,
    productAlignment,
    industryAlignment,
    regionAlignment,
    differentiators,
    bestFitReason: generateBestFitReason(
      partnerProfile,
      brandProfile.industries[0]
    ),
    hasDealIntent,
    dealIntentStatus: hasDealIntent
      ? extractDealIntentStatus(assignmentsForMatch)
      : undefined,
  };
}

/**
 * Derive TrustExplanation from TrustSnapshot
 */
export function deriveTrustExplanation(
  trustSnapshot: TrustSnapshot,
  account: Account,
  partner: Person,
  partnerOrg: Organization,
  partnerProfile: OrganizationProfile,
  artifacts: VerificationArtifact[]
): TrustExplanation {
  // Summary statement
  const summaryStatement = generateSummaryStatement(
    account,
    partner,
    partnerOrg,
    partnerProfile,
    trustSnapshot
  );

  // Trust drivers (from snapshot explanation)
  const trustDrivers = trustSnapshot.explanation
    .slice(0, 3)
    .map((exp, idx) => ({
      dimension: extractDimension(exp),
      dimensionLabel: formatDimensionLabel(extractDimension(exp)),
      explanation: exp,
      strength: (idx === 0
        ? "primary"
        : idx === 1
          ? "secondary"
          : "tertiary") as "primary" | "secondary" | "tertiary",
    }));

  // Profile differentiators
  const profileDifferentiators = generateProfileDifferentiators(partnerProfile);

  // Verification details
  const verificationDetails = generateVerificationDetails(
    partnerProfile,
    artifacts
  );

  // Risks & gaps
  const risksGaps = generateRisksGaps(partnerProfile, account);

  return {
    accountId: account.id,
    accountName: account.name,
    partnerId: partner.id,
    partnerName: partner.name,
    partnerCompany: partnerOrg.name,
    summaryStatement,
    trustDrivers,
    profileDifferentiators,
    verificationDetails,
    risksGaps: risksGaps.length > 0 ? risksGaps : undefined,
  };
}

/**
 * Generate differentiators from organization profile
 */
function generateDifferentiators(profile: OrganizationProfile): string[] {
  const differentiators: string[] = [];

  // Partner tier and tenure
  if (
    profile.partnerTier.value === "platinum" &&
    profile.yearsAsPartner.value >= 5
  ) {
    differentiators.push(
      `${profile.partnerTier.value.charAt(0).toUpperCase() + profile.partnerTier.value.slice(1)} tier with ${profile.yearsAsPartner.value} years as Adobe partner`
    );
  }

  // Deal engagement
  if (profile.dealEngagement.totalDealsRange.value === "100+") {
    differentiators.push(
      `${profile.dealEngagement.totalDealsRange.value} delivered deals with verified success`
    );
  }

  // Certifications
  const topCertProduct = Object.entries(profile.certifications.byProduct).sort(
    ([, a], [, b]) => b.value - a.value
  )[0];
  if (topCertProduct && topCertProduct[1].value > 30) {
    differentiators.push(
      `${topCertProduct[1].value} certified ${topCertProduct[0].split(" ").pop()} practitioners`
    );
  }

  // Deal size
  if (profile.averageDealSizeBand.value === "1M+") {
    differentiators.push(
      `Enterprise-scale deal experience (${profile.averageDealSizeBand.value} average deal size)`
    );
  }

  return differentiators;
}

/**
 * Generate best fit reason
 */
function generateBestFitReason(
  profile: OrganizationProfile,
  contextIndustry?: string
): string {
  const verticals = profile.verticalExperience.primary.value;

  if (contextIndustry && verticals.includes(contextIndustry)) {
    return `Deep ${contextIndustry} vertical expertise with ${profile.yearsAsPartner.value} years of Adobe partnership`;
  }

  return `Longest Adobe tenure and highest verified delivery success in ${verticals[0]} sector`;
}

/**
 * Extract deal intent status from account assignments
 */
function extractDealIntentStatus(
  assignments: AccountAssignment[]
): "intent" | "submitted" | "approved" {
  const notes = assignments.map((a) => a.notes.toLowerCase()).join(" ");

  if (notes.includes("approved")) return "approved";
  if (notes.includes("submitted")) return "submitted";
  return "intent";
}

/**
 * Generate summary statement
 */
function generateSummaryStatement(
  account: Account,
  partner: Person,
  partnerOrg: Organization,
  profile: OrganizationProfile,
  snapshot: TrustSnapshot
): string {
  const topVertical = profile.verticalExperience.primary.value[0];
  const topProduct = profile.adobeProductFocus.value[0];

  return `${partnerOrg.name} was recommended for ${account.name} due to verified ${topProduct} delivery experience in ${topVertical}, strong engagement depth, and ${snapshot.tier} trust score.`;
}

/**
 * Extract dimension from explanation string
 */
function extractDimension(explanation: string): string {
  if (explanation.includes("Account Strength")) return "accountStrength";
  if (explanation.includes("Partner Reputation")) return "partnerReputation";
  if (explanation.includes("Engagement Depth")) return "engagementDepth";
  if (explanation.includes("Verification")) return "verificationConfidence";
  return "unknown";
}

/**
 * Format dimension label
 */
function formatDimensionLabel(dimension: string): string {
  const labels: Record<string, string> = {
    accountStrength: "Account Strength",
    partnerReputation: "Partner Reputation",
    engagementDepth: "Engagement Depth",
    verificationConfidence: "Verification & Confidence",
  };
  return labels[dimension] || dimension;
}

/**
 * Generate profile differentiators
 */
function generateProfileDifferentiators(profile: OrganizationProfile) {
  const differentiators: Array<{
    category:
      | "expertise"
      | "experience"
      | "scale"
      | "specialization"
      | "coverage";
    statement: string;
    verificationState: string;
  }> = [];

  // Certifications
  const topCert = Object.entries(profile.certifications.byProduct).sort(
    ([, a], [, b]) => b.value - a.value
  )[0];
  if (topCert) {
    differentiators.push({
      category: "expertise",
      statement: `${topCert[1].value} certified ${topCert[0]} practitioners on staff`,
      verificationState: topCert[1].verificationState,
    });
  }

  // Deal history
  if (profile.dealEngagement.totalDealsRange.value) {
    differentiators.push({
      category: "experience",
      statement: `${profile.dealEngagement.totalDealsRange.value} delivered deals with verified success`,
      verificationState:
        profile.dealEngagement.totalDealsRange.verificationState,
    });
  }

  // Deal size
  if (profile.averageDealSizeBand.value) {
    differentiators.push({
      category: "scale",
      statement: `Enterprise-scale deal experience (${profile.averageDealSizeBand.value} average deal size)`,
      verificationState: profile.averageDealSizeBand.verificationState,
    });
  }

  return differentiators;
}

/**
 * Generate verification details
 */
function generateVerificationDetails(
  profile: OrganizationProfile,
  artifacts: VerificationArtifact[]
) {
  const details: Array<{
    category: string;
    verified: string[];
    systemDerived: string[];
    selfAsserted: string[];
  }> = [];

  // Certifications
  const certDetails = {
    category: "certifications",
    verified: [] as string[],
    systemDerived: [] as string[],
    selfAsserted: [] as string[],
  };

  Object.entries(profile.certifications.byProduct).forEach(
    ([product, cert]) => {
      const statement = `${cert.value} ${product} certifications`;
      if (cert.verificationState === "artifact-backed") {
        certDetails.verified.push(statement);
      } else if (cert.verificationState === "system-derived") {
        certDetails.systemDerived.push(statement);
      } else {
        certDetails.selfAsserted.push(statement);
      }
    }
  );

  details.push(certDetails);

  return details;
}

/**
 * Generate risks and gaps
 */
function generateRisksGaps(profile: OrganizationProfile, account: Account) {
  const risks: Array<{
    category: string;
    statement: string;
    severity: "low" | "medium" | "high";
    mitigation?: string;
  }> = [];

  // Geographic coverage
  const hasRegion = profile.geographicCoverage.value.includes(account.region);
  if (!hasRegion) {
    risks.push({
      category: "coverage",
      statement: `Limited ${account.region} coverage`,
      severity: "medium",
      mitigation: "Partner has strong remote delivery capabilities",
    });
  }

  return risks;
}

// ============================================
// MOCK DERIVED DATA
// ============================================

// This would be computed on-demand in a real app, but we provide examples here

export const exampleMatchIntelligence: MatchIntelligence[] = [
  {
    matchId: "match-1",
    trustTier: "high",
    trustScore: 92,
    topDrivers: [
      "Account Strength: 8 shared accounts with verified overlap in Retail and Financial Services",
      "Partner Reputation: Platinum Adobe partner for 8 years with 100+ delivered deals",
      "Engagement Depth: Consistently responsive with 95% presales acceptance rate",
    ],

    productAlignment: ["Adobe Experience Cloud", "Adobe Commerce"],
    industryAlignment: ["Retail", "Financial Services"],
    regionAlignment: ["North America"],
    differentiators: [
      "Platinum tier with 8 years as Adobe partner",
      "100+ delivered deals with verified success",
      "45 certified AEM architects on staff",
      "Enterprise-scale deal experience (1M+ average deal size)",
    ],

    bestFitReason:
      "Longest Adobe tenure and highest verified delivery success in Retail sector",
    hasDealIntent: true,
    dealIntentStatus: "submitted",
  },
];
