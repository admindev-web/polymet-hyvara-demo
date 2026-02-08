// ============================================
// HYVARA MOCK DATA - MAIN EXPORT
// ============================================
// This file aggregates normalized core entities and provides backward compatibility.
// For new code, prefer importing from hyvara-core-entities directly.

// Re-export core entities
export * from "@/polymet/data/hyvara-core-entities";

// Re-export signals and derived data
export * from "@/polymet/data/hyvara-signals-derived";

// Re-export compatibility layer
export * from "@/polymet/data/hyvara-compatibility";

// Legacy type aliases for backward compatibility
export type UserRole = "brand" | "partner";
export type TrustTier = "low" | "medium" | "high";
export type AccountType = "customer" | "prospect";
export type RequestStatus =
  | "pending"
  | "accepted"
  | "declined"
  | "in-progress"
  | "completed";
export type RequestType = "discovery" | "technical" | "architecture";
export type SMESpecialty =
  | "aem-architect"
  | "commerce-specialist"
  | "analytics-specialist"
  | "workfront-specialist"
  | "target-specialist"
  | "campaign-specialist"
  | "experience-cloud-architect";
export type InvestmentType =
  | "discovery-calls"
  | "custom-demos"
  | "proof-of-concept"
  | "paid-pilots"
  | "technical-workshops"
  | "architecture-reviews";
export type DealRegIntentStatus = "intent" | "submitted" | "approved";
export type PartnerTier = "silver" | "gold" | "platinum";
export type VerificationState =
  | "self-asserted"
  | "system-derived"
  | "admin-approved"
  | "artifact-backed";
export type DealRole = "co-sell" | "delivery" | "lead";
export type ServiceOffering =
  | "strategy"
  | "implementation"
  | "migration"
  | "managed-services";
export type CommunicationStyle =
  | "responsive"
  | "proactive"
  | "consultative"
  | "technical";
export type MSAStatus = "active" | "in-progress" | "none";
export type MatchStatus = "pending" | "established" | "declined" | "deferred";
export type MessageType = "text" | "meeting-request" | "account-assignment";
export type AccountAssignmentRole = "primary-lead" | "co-sell" | "advisory";
export type AccountCoordinationStatus =
  | "not-started"
  | "active"
  | "paused"
  | "completed";
export type DataSource =
  | "salesforce"
  | "hubspot"
  | "google-sheets"
  | "csv"
  | "manual";
export type TrustDimension =
  | "accountStrength"
  | "partnerReputation"
  | "engagementDepth"
  | "verificationConfidence";
export type UserRoleVisibility = "brand-ae" | "partner-ae" | "partner-manager";
export type DelegationLevel =
  | "partner-primary"
  | "co-work"
  | "standby"
  | "excluded";
export type DelegationProposalStatus =
  | "pending"
  | "accepted"
  | "countered"
  | "declined";
export type AuditEventType =
  | "trust-snapshot-created"
  | "partner-selected"
  | "match-established"
  | "account-delegated"
  | "verification-updated"
  | "match-declined"
  | "match-deferred";
export type GovernanceRole =
  | "brand-leadership"
  | "partner-leadership"
  | "security"
  | "legal"
  | "compliance"
  | "partner-manager";
export type RetentionPolicy =
  | "30-days"
  | "90-days"
  | "1-year"
  | "3-years"
  | "indefinite";
export type SystemStatus = "active" | "read-only" | "paused" | "maintenance";

// ============================================
// MSA COVERAGE (PARTNER SIGNAL)
// ============================================

export interface MSACoverage {
  accountId: string;
  accountName: string;
  status: MSAStatus;
  effectiveDate?: string;
  expirationDate?: string;
  notes?: string;
  verificationState: VerificationState;
}

// ============================================
// MATCH & CONNECTION FLOW
// ============================================

export interface MatchConnection {
  matchId: string;
  status: MatchStatus;
  establishedAt?: string;
  trustScoreSnapshot?: TrustScoreBreakdown; // Frozen at match time
  declinedBy?: string;
  declinedReason?: string;
  deferredUntil?: string;
}

// ============================================
// COMMUNICATION MODEL
// ============================================

export interface Message {
  id: string;
  matchId: string;
  accountId?: string;
  type: MessageType;
  senderId: string;
  senderName: string;
  recipientId: string;
  content: string;
  sentAt: string;
  readAt?: string;
  metadata?: Record<string, any>;
}

export interface MeetingRequest {
  id: string;
  matchId: string;
  accountId?: string;
  requestedBy: string;
  requestedTo: string;
  proposedTimes: string[];
  confirmedTime?: string;
  status: "proposed" | "confirmed" | "completed" | "cancelled";
  meetingOccurred?: boolean;
  notes?: string;
  createdAt: string;
}

// ============================================
// ACCOUNT ASSIGNMENT & COORDINATION
// ============================================

export interface AccountAssignment {
  id: string;
  matchId: string;
  accountId: string;
  accountName: string;
  role: AccountAssignmentRole;
  assignedBy: string;
  assignedTo: string;
  status: "proposed" | "accepted" | "countered" | "declined";
  counterProposal?: AccountAssignmentRole;
  notes?: string;
  createdAt: string;
  respondedAt?: string;
}

export interface AccountCoordination {
  accountId: string;
  matchId: string;
  status: AccountCoordinationStatus;
  lastTouchDate?: string;
  nextCheckInDate?: string;
  notes: string; // Capped at 500 characters
  updatedAt: string;
  updatedBy: string;
}

// ============================================
// DATA INGESTION
// ============================================

export interface DataConnection {
  id: string;
  userId: string;
  source: DataSource;
  status: "connected" | "disconnected" | "error";
  connectedAt?: string;
  lastSyncAt?: string;
  accountsImported?: number;
  contactsImported?: number;
  metadata?: Record<string, any>;
}

// ============================================
// HYVARA TRUST SCORE (LOCKED - 4 DIMENSIONS)
// ============================================

export interface TrustScoreDimensions {
  accountStrength: number; // Max 25 points
  partnerReputation: number; // Max 25 points
  engagementDepth: number; // Max 25 points
  verificationConfidence: number; // Max 25 points
}

export interface TrustScoreBreakdown {
  total: number; // 0-100
  dimensions: TrustScoreDimensions;
  tier: TrustTier;
  explanation: string[];
}

// ============================================
// PROFILE INTELLIGENCE (BUMBLE-STYLE)
// ============================================

export interface VerifiedAttribute<T> {
  value: T;
  verificationState: VerificationState;
  verifiedAt?: string;
  verifiedBy?: string;
}

export interface PartnerOrganizationProfile {
  organizationId: string;
  organizationName: string;

  // Adobe Partnership
  yearsAsPartner: VerifiedAttribute<number>;
  partnerTier: VerifiedAttribute<PartnerTier>;

  // Product Focus
  adobeProductFocus: VerifiedAttribute<string[]>;

  // Certifications
  certifications: {
    byProduct: Record<string, VerifiedAttribute<number>>;
    byRole: Record<string, VerifiedAttribute<number>>;
  };

  // Public Use Cases
  useCases: {
    count: VerifiedAttribute<number>;
    links: VerifiedAttribute<string[]>;
    industryTags: VerifiedAttribute<string[]>;
  };

  // Vertical Experience
  verticalExperience: {
    primary: VerifiedAttribute<string[]>; // Max 3
    secondary: VerifiedAttribute<string[]>; // Max 5
  };

  // Deal Engagement History
  dealEngagement: {
    totalDealsRange: VerifiedAttribute<string>; // "10-25", "25-50", "50-100", "100+"
    rolesPlayed: VerifiedAttribute<DealRole[]>;
  };

  // Services Offered
  servicesOffered: VerifiedAttribute<ServiceOffering[]>;

  // Geographic Coverage
  geographicCoverage: VerifiedAttribute<string[]>;

  // Average Deal Size (ranges only)
  averageDealSizeBand: VerifiedAttribute<string>; // "<100K", "100K-500K", "500K-1M", "1M+"
}

export interface PartnerAEProfile {
  userId: string;
  name: string;

  // Experience
  yearsInAdobeEcosystem: VerifiedAttribute<number>;
  roleBackground: VerifiedAttribute<string[]>; // "sales", "delivery", "hybrid"

  // Expertise
  productStrengths: VerifiedAttribute<string[]>; // Ranked
  verticalFamiliarity: VerifiedAttribute<string[]>;

  // Deal Experience
  dealComplexityHandled: VerifiedAttribute<string>; // "simple", "moderate", "complex", "enterprise"
  coSellExperienceLevel: VerifiedAttribute<string>; // "beginner", "intermediate", "advanced", "expert"

  // Communication
  communicationStyle: VerifiedAttribute<CommunicationStyle[]>;

  // Availability
  availabilitySignal: VerifiedAttribute<boolean>;
}

export interface BrandAEProfile {
  userId: string;
  name: string;

  // Private attributes (never visible to partners)
  accountOwnership: string[]; // Account IDs
  territory: string[];
  preferredPartnerTraits: string[];
  partnerSelectionHistory: Record<string, number>; // partnerId -> selection count
}

export interface SMEResource {
  id: string;
  name: string;
  specialty: SMESpecialty;
  specialtyLabel: string;
  products: string[];
  available: boolean;
  yearsOfExperience?: number;
  certifications?: string[];
}

export interface PartnerCapabilities {
  smeResources: SMEResource[];
  investmentTypes: InvestmentType[];
  specialties: string[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  company: string;
  avatar: string;
  products: string[];
  industries: string[];
  regions: string[];
  collaborationStyle: string[];

  // Trust Score (canonical 4-dimension model)
  trustScore: number;
  trustScoreBreakdown: TrustScoreBreakdown;

  // Profile Intelligence
  organizationProfile?: PartnerOrganizationProfile;
  aeProfile?: PartnerAEProfile;
  brandProfile?: BrandAEProfile;

  // Legacy capabilities (for backward compatibility)
  capabilities?: PartnerCapabilities;
}

export interface DealRegIntent {
  status: DealRegIntentStatus;
  note?: string;
  updatedAt: string;
  updatedBy: string;
}

export interface Account {
  id: string;
  name: string;
  domain: string;
  industry: string;
  region: string;
  type: AccountType;
  userId: string;
  dealRegIntent?: DealRegIntent;
}

export interface Match {
  id: string;
  partnerId: string;
  partnerName: string;
  partnerCompany: string;
  partnerAvatar: string;
  partnerRole: UserRole;
  sharedAccountsCount: number;

  // Trust Score
  trustTier: TrustTier;
  trustScore: number;
  trustScoreBreakdown: TrustScoreBreakdown;

  // Match Intelligence
  matchReason: string[];
  productAlignment: string[];
  industryAlignment: string[];

  // Differentiation (Bumble Effect)
  differentiators: string[]; // Why this partner stands out
  bestFitReason?: string; // Best fit for specific account/context

  hasDealRegIntent?: boolean;
  sharedAccounts?: Account[];
}

export interface PresalesRequest {
  id: string;
  matchId: string;
  accountId: string;
  accountName: string;
  requestType: RequestType;
  requestedSME?: string;
  smeSpecialty?: SMESpecialty;
  investmentType?: InvestmentType;
  status: RequestStatus;
  requestedBy: string;
  requestedTo: string;
  createdAt: string;
  message: string;
  responseMessage?: string;
  respondedAt?: string;
}

export interface DealRegistration {
  id: string;
  matchId: string;
  accountId: string;
  accountName: string;
  partnerId: string;
  partnerName: string;
  createdAt: string;
  readinessLevel: "ready" | "planning" | "exploring";
}

// Current user (Brand AE at Adobe)
export const currentUser: User = {
  id: "user-1",
  name: "Sarah Chen",
  email: "sarah.chen@adobe.com",
  role: "brand",
  company: "Adobe",
  avatar: "https://github.com/kdrnp.png",
  products: ["Adobe Experience Cloud", "Adobe Commerce", "Adobe Analytics"],
  industries: ["Retail", "Financial Services", "Healthcare"],
  regions: ["North America", "EMEA"],
  collaborationStyle: ["presales-heavy", "technical", "consultative"],
  trustScore: 87,
  trustScoreBreakdown: {
    total: 87,
    dimensions: {
      accountStrength: 22,
      partnerReputation: 21,
      engagementDepth: 23,
      verificationConfidence: 21,
    },
    tier: "high",
    explanation: [
      "Strong account portfolio with verified ownership",
      "Consistent engagement with partner ecosystem",
      "High verification confidence from CRM integration",
    ],
  },
  brandProfile: {
    userId: "user-1",
    name: "Sarah Chen",
    accountOwnership: ["acc-1", "acc-2", "acc-3", "acc-4", "acc-5"],
    territory: ["North America", "EMEA"],
    preferredPartnerTraits: ["presales-heavy", "technical", "responsive"],
    partnerSelectionHistory: {
      "user-2": 12,
      "user-3": 8,
      "user-4": 3,
      "user-5": 5,
    },
  },
};

// Mock accounts for current user
export const myAccounts: Account[] = [
  {
    id: "acc-1",
    name: "GlobalRetail Corp",
    domain: "globalretail.com",
    industry: "Retail",
    region: "North America",
    type: "customer",
    userId: "user-1",
    dealRegIntent: {
      status: "submitted",
      note: "Working on Q2 expansion deal - Adobe Commerce upgrade",
      updatedAt: "2024-01-16T11:00:00Z",
      updatedBy: "user-2",
    },
  },
  {
    id: "acc-2",
    name: "FinanceFirst Bank",
    domain: "financefirst.com",
    industry: "Financial Services",
    region: "North America",
    type: "prospect",
    userId: "user-1",
    dealRegIntent: {
      status: "intent",
      note: "Early discussions on Experience Cloud implementation",
      updatedAt: "2024-01-20T14:30:00Z",
      updatedBy: "user-2",
    },
  },
  {
    id: "acc-3",
    name: "HealthTech Solutions",
    domain: "healthtech.com",
    industry: "Healthcare",
    region: "North America",
    type: "customer",
    userId: "user-1",
  },
  {
    id: "acc-4",
    name: "MegaMart International",
    domain: "megamart.com",
    industry: "Retail",
    region: "EMEA",
    type: "prospect",
    userId: "user-1",
  },
  {
    id: "acc-5",
    name: "SecureBank Europe",
    domain: "securebank.eu",
    industry: "Financial Services",
    region: "EMEA",
    type: "customer",
    userId: "user-1",
  },
];

// ============================================
// TRUST EXPLANATION (STAGE 12)
// ============================================

export interface TrustDriver {
  dimension: TrustDimension;
  dimensionLabel: string;
  explanation: string;
  strength: "primary" | "secondary" | "tertiary"; // Top 3 only
}

export interface ProfileDifferentiator {
  category:
    | "expertise"
    | "experience"
    | "scale"
    | "specialization"
    | "coverage";
  statement: string;
  verificationState: VerificationState;
}

export interface VerificationDetail {
  category:
    | "certifications"
    | "use-cases"
    | "deal-history"
    | "msa-coverage"
    | "partner-status";
  verified: string[];
  systemDerived: string[];
  selfAsserted: string[];
}

export interface RiskGap {
  category: "engagement" | "coverage" | "experience" | "verification";
  statement: string;
  severity: "low" | "medium" | "high";
  mitigation?: string;
}

export interface TrustExplanation {
  id: string;
  accountId: string;
  accountName: string;
  partnerId: string;
  partnerName: string;
  partnerCompany: string;
  selectionTimestamp: string;
  trustScoreSnapshot: TrustScoreBreakdown; // Frozen at selection time

  // 1. Summary Statement
  summaryStatement: string;

  // 2. Trust Drivers (Top 3 only)
  trustDrivers: TrustDriver[];

  // 3. Profile Differentiators
  profileDifferentiators: ProfileDifferentiator[];

  // 4. Verification & Confidence
  verificationDetails: VerificationDetail[];

  // 5. Risks & Gaps (optional, honest)
  risksGaps?: RiskGap[];

  // Visibility control
  visibleTo: UserRoleVisibility[];

  // Audit trail
  createdAt: string;
  createdBy: string;
}

// ============================================
// MOCK DATA - TRUST EXPLANATIONS
// ============================================

export const trustExplanations: TrustExplanation[] = [
  {
    id: "explain-1",
    accountId: "acc-1",
    accountName: "GlobalRetail Corp",
    partnerId: "user-2",
    partnerName: "Marcus Rodriguez",
    partnerCompany: "Accenture",
    selectionTimestamp: "2024-01-16T10:00:00Z",
    trustScoreSnapshot: {
      total: 92,
      dimensions: {
        accountStrength: 24,
        partnerReputation: 23,
        engagementDepth: 23,
        verificationConfidence: 22,
      },
      tier: "high",
      explanation: [
        "Account Strength: 8 shared accounts with verified overlap in Retail and Financial Services",
        "Partner Reputation: Platinum Adobe partner for 8 years with 100+ delivered deals",
        "Engagement Depth: Consistently responsive with 95% presales acceptance rate",
        "Verification: Admin-approved certifications and artifact-backed use cases",
      ],
    },
    summaryStatement:
      "Accenture was recommended for GlobalRetail Corp due to verified AEM + Commerce delivery experience in Retail, an existing MSA that reduces legal friction, and strong engagement depth with your team.",
    trustDrivers: [
      {
        dimension: "accountStrength",
        dimensionLabel: "Account Strength",
        explanation:
          "8 shared accounts with verified overlap in Retail and Financial Services sectors. Strong strategic alignment with your portfolio.",
        strength: "primary",
      },
      {
        dimension: "partnerReputation",
        dimensionLabel: "Partner Reputation",
        explanation:
          "Platinum Adobe partner for 8 years with 100+ delivered deals. Highest tier with longest tenure among viable options.",
        strength: "primary",
      },
      {
        dimension: "engagementDepth",
        dimensionLabel: "Engagement Depth",
        explanation:
          "Consistently responsive with 95% presales acceptance rate. Active co-sell history with your team.",
        strength: "primary",
      },
    ],

    profileDifferentiators: [
      {
        category: "expertise",
        statement:
          "45 certified AEM architects on staff - highest among viable partners",
        verificationState: "artifact-backed",
      },
      {
        category: "experience",
        statement:
          "100+ delivered deals with verified success in Retail sector",
        verificationState: "system-derived",
      },
      {
        category: "scale",
        statement: "Enterprise-scale deal experience (1M+ average deal size)",
        verificationState: "system-derived",
      },
      {
        category: "coverage",
        statement:
          "Existing MSA with GlobalRetail Corp reduces legal friction and accelerates deal velocity",
        verificationState: "artifact-backed",
      },
    ],

    verificationDetails: [
      {
        category: "certifications",
        verified: [
          "45 AEM Architect certifications (artifact-backed)",
          "32 Commerce Developer certifications (artifact-backed)",
          "28 Analytics certifications (artifact-backed)",
        ],

        systemDerived: [],
        selfAsserted: [],
      },
      {
        category: "use-cases",
        verified: [
          "24 public use cases with verified links",
          "Retail and Financial Services industry tags verified",
        ],

        systemDerived: [],
        selfAsserted: [],
      },
      {
        category: "deal-history",
        verified: [],
        systemDerived: [
          "100+ delivered deals (system-derived from Adobe records)",
          "Co-sell, delivery, and lead roles verified",
        ],

        selfAsserted: [],
      },
      {
        category: "msa-coverage",
        verified: [
          "Active MSA with GlobalRetail Corp (effective 2023-06-01, expires 2025-06-01)",
        ],

        systemDerived: [],
        selfAsserted: [],
      },
      {
        category: "partner-status",
        verified: [
          "Platinum tier status (admin-approved)",
          "8 years as Adobe partner (admin-approved)",
        ],

        systemDerived: [],
        selfAsserted: [],
      },
    ],

    risksGaps: [
      {
        category: "coverage",
        statement:
          "Limited APAC coverage - primarily North America and EMEA focused",
        severity: "low",
        mitigation:
          "GlobalRetail Corp is North America-based, so geographic coverage aligns well",
      },
    ],

    visibleTo: ["brand-ae", "partner-manager"],
    createdAt: "2024-01-16T10:00:00Z",
    createdBy: "user-1",
  },
  {
    id: "explain-2",
    accountId: "acc-3",
    accountName: "HealthTech Solutions",
    partnerId: "user-3",
    partnerName: "Emily Watson",
    partnerCompany: "Deloitte Digital",
    selectionTimestamp: "2024-01-19T09:00:00Z",
    trustScoreSnapshot: {
      total: 88,
      dimensions: {
        accountStrength: 22,
        partnerReputation: 23,
        engagementDepth: 22,
        verificationConfidence: 21,
      },
      tier: "high",
      explanation: [
        "Account Strength: 5 shared accounts with deep Healthcare vertical alignment",
        "Partner Reputation: Gold Adobe partner for 6 years with Healthcare specialization",
        "Engagement Depth: 95% presales acceptance rate, highly consultative approach",
        "Verification: System-derived metrics with artifact-backed Healthcare use cases",
      ],
    },
    summaryStatement:
      "Deloitte Digital was recommended for HealthTech Solutions due to deep Healthcare vertical expertise with compliance focus, verified patient experience use cases, and highly consultative engagement approach.",
    trustDrivers: [
      {
        dimension: "partnerReputation",
        dimensionLabel: "Partner Reputation",
        explanation:
          "Gold Adobe partner for 6 years with specialized Healthcare focus. 18 verified Healthcare use cases with compliance expertise.",
        strength: "primary",
      },
      {
        dimension: "accountStrength",
        dimensionLabel: "Account Strength",
        explanation:
          "5 shared accounts with deep Healthcare vertical alignment. Strong strategic fit for patient experience optimization.",
        strength: "primary",
      },
      {
        dimension: "engagementDepth",
        dimensionLabel: "Engagement Depth",
        explanation:
          "95% presales acceptance rate with highly consultative approach. Proven track record of collaborative partnerships.",
        strength: "secondary",
      },
    ],

    profileDifferentiators: [
      {
        category: "specialization",
        statement:
          "Healthcare compliance expertise with verified HIPAA and patient data use cases",
        verificationState: "artifact-backed",
      },
      {
        category: "expertise",
        statement:
          "38 certified Analytics practitioners with Healthcare specialization",
        verificationState: "artifact-backed",
      },
      {
        category: "experience",
        statement:
          "Patient experience optimization specialization with 18 verified use cases",
        verificationState: "artifact-backed",
      },
      {
        category: "coverage",
        statement:
          "Strong North America and EMEA coverage aligning with HealthTech's expansion plans",
        verificationState: "artifact-backed",
      },
    ],

    verificationDetails: [
      {
        category: "certifications",
        verified: [
          "38 Analytics certifications (artifact-backed)",
          "24 Target certifications (artifact-backed)",
          "18 Campaign certifications (artifact-backed)",
        ],

        systemDerived: [],
        selfAsserted: [],
      },
      {
        category: "use-cases",
        verified: [
          "18 public use cases with verified links",
          "Healthcare, Financial Services, Life Sciences industry tags verified",
        ],

        systemDerived: [],
        selfAsserted: [],
      },
      {
        category: "deal-history",
        verified: [],
        systemDerived: [
          "50-100 delivered deals (system-derived from Adobe records)",
          "Co-sell and delivery roles verified",
        ],

        selfAsserted: [],
      },
      {
        category: "partner-status",
        verified: [
          "Gold tier status (admin-approved)",
          "6 years as Adobe partner (admin-approved)",
        ],

        systemDerived: [],
        selfAsserted: [],
      },
    ],

    risksGaps: [
      {
        category: "engagement",
        statement:
          "Limited recent engagement on this specific account - first collaboration with HealthTech",
        severity: "low",
        mitigation:
          "Strong Healthcare vertical expertise and consultative approach mitigate new account risk",
      },
      {
        category: "coverage",
        statement:
          "MSA not yet in place - legal review may add timeline friction",
        severity: "medium",
        mitigation: "MSA negotiations in progress, expected completion Q1 2024",
      },
    ],

    visibleTo: ["brand-ae", "partner-manager"],
    createdAt: "2024-01-19T09:00:00Z",
    createdBy: "user-1",
  },
];

// Partner users with capabilities
export const partnerUsers: Record<string, User> = {
  "user-2": {
    id: "user-2",
    name: "Marcus Rodriguez",
    email: "marcus.r@accenture.com",
    role: "partner",
    company: "Accenture",
    avatar: "https://github.com/yusufhilmi.png",
    products: ["Adobe Experience Cloud", "Adobe Commerce", "Adobe Analytics"],
    industries: ["Retail", "Financial Services"],
    regions: ["North America"],
    collaborationStyle: ["presales-heavy", "technical"],
    trustScore: 92,
    trustScoreBreakdown: {
      total: 92,
      dimensions: {
        accountStrength: 24, // Strong overlap with brand accounts
        partnerReputation: 23, // Platinum tier, 8 years as partner
        engagementDepth: 23, // High co-sell activity, responsive
        verificationConfidence: 22, // Artifact-backed certifications and use cases
      },
      tier: "high",
      explanation: [
        "Account Strength: 8 shared accounts with verified overlap in Retail and Financial Services",
        "Partner Reputation: Platinum Adobe partner for 8 years with 100+ delivered deals",
        "Engagement Depth: Consistently responsive with 95% presales acceptance rate",
        "Verification: Admin-approved certifications and artifact-backed use cases",
      ],
    },
    organizationProfile: {
      organizationId: "org-accenture",
      organizationName: "Accenture",
      yearsAsPartner: {
        value: 8,
        verificationState: "admin-approved",
        verifiedAt: "2024-01-01T00:00:00Z",
      },
      partnerTier: {
        value: "platinum",
        verificationState: "system-derived",
        verifiedAt: "2024-01-01T00:00:00Z",
      },
      adobeProductFocus: {
        value: [
          "Adobe Experience Manager",
          "Adobe Commerce",
          "Adobe Analytics",
          "Adobe Target",
        ],
        verificationState: "artifact-backed",
      },
      certifications: {
        byProduct: {
          "Adobe Experience Manager": {
            value: 45,
            verificationState: "artifact-backed",
          },
          "Adobe Commerce": { value: 32, verificationState: "artifact-backed" },
          "Adobe Analytics": {
            value: 28,
            verificationState: "artifact-backed",
          },
        },
        byRole: {
          Architect: { value: 38, verificationState: "artifact-backed" },
          Developer: { value: 52, verificationState: "artifact-backed" },
          Consultant: { value: 41, verificationState: "artifact-backed" },
        },
      },
      useCases: {
        count: { value: 24, verificationState: "artifact-backed" },
        links: {
          value: [
            "https://accenture.com/case-studies/retail-commerce",
            "https://accenture.com/case-studies/financial-aem",
          ],

          verificationState: "artifact-backed",
        },
        industryTags: {
          value: ["Retail", "Financial Services", "Healthcare"],
          verificationState: "artifact-backed",
        },
      },
      verticalExperience: {
        primary: {
          value: ["Retail", "Financial Services", "Healthcare"],
          verificationState: "artifact-backed",
        },
        secondary: {
          value: ["Manufacturing", "Technology"],
          verificationState: "self-asserted",
        },
      },
      dealEngagement: {
        totalDealsRange: { value: "100+", verificationState: "system-derived" },
        rolesPlayed: {
          value: ["co-sell", "delivery", "lead"],
          verificationState: "system-derived",
        },
      },
      servicesOffered: {
        value: ["strategy", "implementation", "migration", "managed-services"],
        verificationState: "artifact-backed",
      },
      geographicCoverage: {
        value: ["North America", "EMEA", "APAC"],
        verificationState: "artifact-backed",
      },
      averageDealSizeBand: {
        value: "1M+",
        verificationState: "system-derived",
      },
    },
    aeProfile: {
      userId: "user-2",
      name: "Marcus Rodriguez",
      yearsInAdobeEcosystem: { value: 6, verificationState: "system-derived" },
      roleBackground: {
        value: ["sales", "delivery"],
        verificationState: "self-asserted",
      },
      productStrengths: {
        value: [
          "Adobe Commerce",
          "Adobe Experience Manager",
          "Adobe Analytics",
        ],
        verificationState: "system-derived",
      },
      verticalFamiliarity: {
        value: ["Retail", "Financial Services"],
        verificationState: "system-derived",
      },
      dealComplexityHandled: {
        value: "enterprise",
        verificationState: "system-derived",
      },
      coSellExperienceLevel: {
        value: "expert",
        verificationState: "system-derived",
      },
      communicationStyle: {
        value: ["responsive", "proactive", "technical"],
        verificationState: "self-asserted",
      },
      availabilitySignal: { value: true, verificationState: "self-asserted" },
    },
    capabilities: {
      smeResources: [
        {
          id: "sme-1",
          name: "David Chen",
          specialty: "aem-architect",
          specialtyLabel: "AEM Architect",
          products: ["Adobe Experience Manager", "Adobe Experience Cloud"],
          available: true,
          yearsOfExperience: 12,
          certifications: [
            "AEM Architect Master",
            "Experience Cloud Architect",
          ],
        },
        {
          id: "sme-2",
          name: "Lisa Park",
          specialty: "commerce-specialist",
          specialtyLabel: "Commerce Specialist",
          products: ["Adobe Commerce"],
          available: true,
          yearsOfExperience: 8,
          certifications: ["Commerce Developer Expert", "Commerce Architect"],
        },
        {
          id: "sme-3",
          name: "James Wilson",
          specialty: "analytics-specialist",
          specialtyLabel: "Analytics Specialist",
          products: ["Adobe Analytics", "Adobe Target"],
          available: false,
          yearsOfExperience: 10,
          certifications: ["Analytics Business Practitioner Expert"],
        },
      ],

      investmentTypes: [
        "discovery-calls",
        "custom-demos",
        "proof-of-concept",
        "paid-pilots",
      ],
      specialties: [
        "Enterprise AEM implementations",
        "Headless commerce",
        "Multi-region deployments",
      ],
    },
  },
  "user-3": {
    id: "user-3",
    name: "Emily Watson",
    email: "emily.w@deloitte.com",
    role: "partner",
    company: "Deloitte Digital",
    avatar: "https://github.com/shoaibux1.png",
    products: ["Adobe Experience Cloud", "Adobe Analytics", "Adobe Target"],
    industries: ["Healthcare", "Financial Services"],
    regions: ["North America", "EMEA"],
    collaborationStyle: ["consultative", "technical"],
    trustScore: 88,
    trustScoreBreakdown: {
      total: 88,
      dimensions: {
        accountStrength: 22,
        partnerReputation: 23,
        engagementDepth: 22,
        verificationConfidence: 21,
      },
      tier: "high",
      explanation: [
        "Account Strength: 5 shared accounts with deep Healthcare vertical alignment",
        "Partner Reputation: Gold Adobe partner for 6 years with Healthcare specialization",
        "Engagement Depth: 95% presales acceptance rate, highly consultative approach",
        "Verification: System-derived metrics with artifact-backed Healthcare use cases",
      ],
    },
    organizationProfile: {
      organizationId: "org-deloitte",
      organizationName: "Deloitte Digital",
      yearsAsPartner: { value: 6, verificationState: "admin-approved" },
      partnerTier: { value: "gold", verificationState: "system-derived" },
      adobeProductFocus: {
        value: [
          "Adobe Experience Cloud",
          "Adobe Analytics",
          "Adobe Target",
          "Adobe Campaign",
        ],
        verificationState: "artifact-backed",
      },
      certifications: {
        byProduct: {
          "Adobe Analytics": {
            value: 38,
            verificationState: "artifact-backed",
          },
          "Adobe Target": { value: 24, verificationState: "artifact-backed" },
          "Adobe Campaign": { value: 18, verificationState: "artifact-backed" },
        },
        byRole: {
          Architect: { value: 28, verificationState: "artifact-backed" },
          Consultant: { value: 42, verificationState: "artifact-backed" },
          Developer: { value: 22, verificationState: "artifact-backed" },
        },
      },
      useCases: {
        count: { value: 18, verificationState: "artifact-backed" },
        links: {
          value: [
            "https://deloitte.com/case-studies/healthcare-analytics",
            "https://deloitte.com/case-studies/patient-experience",
          ],

          verificationState: "artifact-backed",
        },
        industryTags: {
          value: ["Healthcare", "Financial Services", "Life Sciences"],
          verificationState: "artifact-backed",
        },
      },
      verticalExperience: {
        primary: {
          value: ["Healthcare", "Financial Services", "Life Sciences"],
          verificationState: "artifact-backed",
        },
        secondary: {
          value: ["Retail", "Technology"],
          verificationState: "self-asserted",
        },
      },
      dealEngagement: {
        totalDealsRange: {
          value: "50-100",
          verificationState: "system-derived",
        },
        rolesPlayed: {
          value: ["co-sell", "delivery"],
          verificationState: "system-derived",
        },
      },
      servicesOffered: {
        value: ["strategy", "implementation", "managed-services"],
        verificationState: "artifact-backed",
      },
      geographicCoverage: {
        value: ["North America", "EMEA"],
        verificationState: "artifact-backed",
      },
      averageDealSizeBand: {
        value: "500K-1M",
        verificationState: "system-derived",
      },
    },
    aeProfile: {
      userId: "user-3",
      name: "Emily Watson",
      yearsInAdobeEcosystem: { value: 5, verificationState: "system-derived" },
      roleBackground: {
        value: ["sales", "hybrid"],
        verificationState: "self-asserted",
      },
      productStrengths: {
        value: ["Adobe Analytics", "Adobe Target", "Adobe Experience Cloud"],
        verificationState: "system-derived",
      },
      verticalFamiliarity: {
        value: ["Healthcare", "Financial Services"],
        verificationState: "system-derived",
      },
      dealComplexityHandled: {
        value: "complex",
        verificationState: "system-derived",
      },
      coSellExperienceLevel: {
        value: "advanced",
        verificationState: "system-derived",
      },
      communicationStyle: {
        value: ["consultative", "responsive"],
        verificationState: "self-asserted",
      },
      availabilitySignal: { value: true, verificationState: "self-asserted" },
    },
    capabilities: {
      smeResources: [
        {
          id: "sme-4",
          name: "Robert Martinez",
          specialty: "experience-cloud-architect",
          specialtyLabel: "Experience Cloud Architect",
          products: [
            "Adobe Experience Cloud",
            "Adobe Analytics",
            "Adobe Target",
          ],
          available: true,
          yearsOfExperience: 9,
          certifications: ["Experience Cloud Architect Master"],
        },
        {
          id: "sme-5",
          name: "Sarah Thompson",
          specialty: "analytics-specialist",
          specialtyLabel: "Analytics Specialist",
          products: ["Adobe Analytics"],
          available: true,
          yearsOfExperience: 7,
          certifications: ["Analytics Business Practitioner Expert"],
        },
      ],

      investmentTypes: [
        "discovery-calls",
        "technical-workshops",
        "architecture-reviews",
        "proof-of-concept",
      ],
      specialties: [
        "Healthcare compliance",
        "Patient experience optimization",
        "Analytics implementation",
      ],
    },
  },
  "user-4": {
    id: "user-4",
    name: "David Kim",
    email: "david.k@cognizant.com",
    role: "partner",
    company: "Cognizant",
    avatar: "https://github.com/denizbuyuktas.png",
    products: ["Adobe Commerce"],
    industries: ["Retail"],
    regions: ["EMEA"],
    collaborationStyle: ["technical"],
    trustScore: 68,
    trustScoreBreakdown: {
      total: 68,
      dimensions: {
        accountStrength: 18,
        partnerReputation: 17,
        engagementDepth: 16,
        verificationConfidence: 17,
      },
      tier: "medium",
      explanation: [
        "Account Strength: 3 strategic account overlaps with EMEA geographic alignment",
        "Partner Reputation: Silver Adobe partner for 3 years with growing track record",
        "Engagement Depth: Moderate co-sell activity with improving responsiveness",
        "Verification: Mix of system-derived and self-asserted data",
      ],
    },
    organizationProfile: {
      organizationId: "org-cognizant",
      organizationName: "Cognizant",
      yearsAsPartner: { value: 3, verificationState: "admin-approved" },
      partnerTier: { value: "silver", verificationState: "system-derived" },
      adobeProductFocus: {
        value: ["Adobe Commerce"],
        verificationState: "artifact-backed",
      },
      certifications: {
        byProduct: {
          "Adobe Commerce": { value: 18, verificationState: "artifact-backed" },
        },
        byRole: {
          Developer: { value: 22, verificationState: "artifact-backed" },
          Consultant: { value: 12, verificationState: "artifact-backed" },
        },
      },
      useCases: {
        count: { value: 8, verificationState: "artifact-backed" },
        links: {
          value: ["https://cognizant.com/case-studies/retail-commerce"],
          verificationState: "artifact-backed",
        },
        industryTags: {
          value: ["Retail"],
          verificationState: "artifact-backed",
        },
      },
      verticalExperience: {
        primary: { value: ["Retail"], verificationState: "artifact-backed" },
        secondary: {
          value: ["Manufacturing", "Technology"],
          verificationState: "self-asserted",
        },
      },
      dealEngagement: {
        totalDealsRange: {
          value: "10-25",
          verificationState: "system-derived",
        },
        rolesPlayed: {
          value: ["delivery"],
          verificationState: "system-derived",
        },
      },
      servicesOffered: {
        value: ["implementation", "migration"],
        verificationState: "self-asserted",
      },
      geographicCoverage: {
        value: ["EMEA"],
        verificationState: "artifact-backed",
      },
      averageDealSizeBand: {
        value: "100K-500K",
        verificationState: "system-derived",
      },
    },
    aeProfile: {
      userId: "user-4",
      name: "David Kim",
      yearsInAdobeEcosystem: { value: 3, verificationState: "system-derived" },
      roleBackground: {
        value: ["delivery"],
        verificationState: "self-asserted",
      },
      productStrengths: {
        value: ["Adobe Commerce"],
        verificationState: "system-derived",
      },
      verticalFamiliarity: {
        value: ["Retail"],
        verificationState: "system-derived",
      },
      dealComplexityHandled: {
        value: "moderate",
        verificationState: "system-derived",
      },
      coSellExperienceLevel: {
        value: "intermediate",
        verificationState: "system-derived",
      },
      communicationStyle: {
        value: ["technical"],
        verificationState: "self-asserted",
      },
      availabilitySignal: { value: true, verificationState: "self-asserted" },
    },
    capabilities: {
      smeResources: [
        {
          id: "sme-6",
          name: "Michael Brown",
          specialty: "commerce-specialist",
          specialtyLabel: "Commerce Specialist",
          products: ["Adobe Commerce"],
          available: true,
          yearsOfExperience: 5,
          certifications: ["Commerce Developer"],
        },
      ],

      investmentTypes: ["discovery-calls", "custom-demos"],
      specialties: ["EMEA retail implementations", "B2B commerce"],
    },
  },
  "user-5": {
    id: "user-4",
    name: "David Kim",
    email: "david.k@cognizant.com",
    role: "partner",
    company: "Cognizant",
    avatar: "https://github.com/denizbuyuktas.png",
    products: ["Adobe Commerce"],
    industries: ["Retail"],
    regions: ["EMEA"],
    collaborationStyle: ["technical"],
    trustScore: 68,
    capabilities: {
      smeResources: [
        {
          id: "sme-6",
          name: "Michael Brown",
          specialty: "commerce-specialist",
          specialtyLabel: "Commerce Specialist",
          products: ["Adobe Commerce"],
          available: true,
        },
      ],

      investmentTypes: ["discovery-calls", "custom-demos"],
      specialties: ["EMEA retail implementations", "B2B commerce"],
    },
  },
  "user-5": {
    id: "user-5",
    name: "Priya Sharma",
    email: "priya.s@wipro.com",
    role: "partner",
    company: "Wipro",
    avatar: "https://github.com/yahyabedirhan.png",
    products: ["Adobe Experience Cloud", "Adobe Analytics", "Adobe Workfront"],
    industries: ["Retail", "Healthcare"],
    regions: ["North America", "APAC"],
    collaborationStyle: ["presales-heavy"],
    trustScore: 72,
    capabilities: {
      smeResources: [
        {
          id: "sme-7",
          name: "Raj Patel",
          specialty: "workfront-specialist",
          specialtyLabel: "Workfront Specialist",
          products: ["Adobe Workfront"],
          available: true,
        },
        {
          id: "sme-8",
          name: "Nina Gupta",
          specialty: "experience-cloud-architect",
          specialtyLabel: "Experience Cloud Architect",
          products: ["Adobe Experience Cloud"],
          available: true,
        },
      ],

      investmentTypes: [
        "discovery-calls",
        "technical-workshops",
        "custom-demos",
      ],
      specialties: [
        "Work management integration",
        "Cross-platform implementations",
      ],
    },
  },
};

// Mock matches
export const matches: Match[] = [
  {
    id: "match-1",
    partnerId: "user-2",
    partnerName: "Marcus Rodriguez",
    partnerCompany: "Accenture",
    partnerAvatar: "https://github.com/yusufhilmi.png",
    partnerRole: "partner",
    sharedAccountsCount: 8,
    trustTier: "high",
    trustScore: 92,
    trustScoreBreakdown: {
      total: 92,
      dimensions: {
        accountStrength: 24,
        partnerReputation: 23,
        engagementDepth: 23,
        verificationConfidence: 22,
      },
      tier: "high",
      explanation: [
        "Account Strength: 8 shared accounts with verified overlap in Retail and Financial Services",
        "Partner Reputation: Platinum Adobe partner for 8 years with 100+ delivered deals",
        "Engagement Depth: Consistently responsive with 95% presales acceptance rate",
        "Verification: Admin-approved certifications and artifact-backed use cases",
      ],
    },
    matchReason: [
      "Strong account overlap in your top 2 industries",
      "Consistently responsive partner with 95% presales acceptance rate",
      "Active deal registration signals on 3 shared accounts",
    ],

    productAlignment: ["Adobe Experience Cloud", "Adobe Commerce"],
    industryAlignment: ["Retail", "Financial Services"],
    differentiators: [
      "Platinum tier with 8 years as Adobe partner",
      "100+ delivered deals with verified success in Retail",
      "45 certified AEM architects on staff",
      "Enterprise-scale deal experience (1M+ average deal size)",
    ],

    bestFitReason:
      "Longest Adobe tenure and highest verified delivery success in Retail sector",
    hasDealRegIntent: true,
  },
  {
    id: "match-2",
    partnerId: "user-3",
    partnerName: "Emily Watson",
    partnerCompany: "Deloitte Digital",
    partnerAvatar: "https://github.com/shoaibux1.png",
    partnerRole: "partner",
    sharedAccountsCount: 5,
    trustTier: "high",
    trustScore: 88,
    trustScoreBreakdown: {
      total: 88,
      dimensions: {
        accountStrength: 22,
        partnerReputation: 23,
        engagementDepth: 22,
        verificationConfidence: 21,
      },
      tier: "high",
      explanation: [
        "Account Strength: 5 shared accounts with deep Healthcare vertical alignment",
        "Partner Reputation: Gold Adobe partner for 6 years with Healthcare specialization",
        "Engagement Depth: 95% presales acceptance rate, highly consultative approach",
        "Verification: System-derived metrics with artifact-backed Healthcare use cases",
      ],
    },
    matchReason: [
      "Specializes in Healthcare with 5 overlapping accounts",
      "Excellent presales track record with 95% acceptance rate",
      "Deep technical expertise in Adobe Analytics and patient experience",
    ],

    productAlignment: ["Adobe Experience Cloud", "Adobe Analytics"],
    industryAlignment: ["Healthcare", "Financial Services"],
    differentiators: [
      "Healthcare compliance expertise with verified use cases",
      "Patient experience optimization specialization",
      "38 certified Analytics practitioners",
      "Consultative approach with 95% presales acceptance",
    ],

    bestFitReason:
      "Deep Healthcare vertical expertise with compliance and patient experience focus",
  },
  {
    id: "match-3",
    partnerId: "user-4",
    partnerName: "David Kim",
    partnerCompany: "Cognizant",
    partnerAvatar: "https://github.com/denizbuyuktas.png",
    partnerRole: "partner",
    sharedAccountsCount: 3,
    trustTier: "medium",
    trustScore: 68,
    trustScoreBreakdown: {
      total: 68,
      dimensions: {
        accountStrength: 18,
        partnerReputation: 17,
        engagementDepth: 16,
        verificationConfidence: 17,
      },
      tier: "medium",
      explanation: [
        "Account Strength: 3 strategic account overlaps with EMEA geographic alignment",
        "Partner Reputation: Silver Adobe partner for 3 years with growing track record",
        "Engagement Depth: Moderate co-sell activity with improving responsiveness",
        "Verification: Mix of system-derived and self-asserted data",
      ],
    },
    matchReason: [
      "Geographic alignment with strong EMEA coverage",
      "Growing partner with 3 strategic account overlaps",
      "Adobe Commerce specialization matches your focus",
    ],

    productAlignment: ["Adobe Commerce"],
    industryAlignment: ["Retail"],
    differentiators: [
      "Strong EMEA geographic coverage",
      "Focused Adobe Commerce specialization",
      "18 certified Commerce developers",
      "B2B commerce expertise",
    ],

    bestFitReason:
      "Best EMEA coverage with focused Commerce expertise for retail sector",
    hasDealRegIntent: false,
  },
  {
    id: "match-4",
    partnerId: "user-5",
    partnerName: "Priya Sharma",
    partnerCompany: "Wipro",
    partnerAvatar: "https://github.com/yahyabedirhan.png",
    partnerRole: "partner",
    sharedAccountsCount: 6,
    trustTier: "medium",
    trustScore: 72,
    matchReason: [
      "Diverse portfolio with 6 accounts spanning your key industries",
      "Rising trust score - improving collaboration patterns",
      "Technical depth in Experience Cloud and Analytics",
    ],

    productAlignment: ["Adobe Experience Cloud", "Adobe Analytics"],
    industryAlignment: ["Retail", "Healthcare"],
  },
];

// Mock presales requests
export const presalesRequests: PresalesRequest[] = [
  {
    id: "req-1",
    matchId: "match-1",
    accountId: "acc-1",
    accountName: "GlobalRetail Corp",
    requestType: "technical",
    requestedSME: "Lisa Park",
    smeSpecialty: "commerce-specialist",
    investmentType: "proof-of-concept",
    status: "accepted",
    requestedBy: "user-1",
    requestedTo: "user-2",
    createdAt: "2024-01-15T10:30:00Z",
    message:
      "Need technical validation for Adobe Commerce implementation. Customer is evaluating headless architecture.",
    responseMessage:
      "Happy to help! Lisa is available next week for a technical deep dive. We can also provide a POC if needed.",
    respondedAt: "2024-01-15T14:20:00Z",
  },
  {
    id: "req-2",
    matchId: "match-2",
    accountId: "acc-3",
    accountName: "HealthTech Solutions",
    requestType: "discovery",
    requestedSME: "Robert Martinez",
    smeSpecialty: "experience-cloud-architect",
    investmentType: "discovery-calls",
    status: "accepted",
    requestedBy: "user-1",
    requestedTo: "user-3",
    createdAt: "2024-01-18T14:20:00Z",
    message:
      "Early stage discovery call needed. Customer interested in patient experience optimization.",
    responseMessage:
      "Robert can join the discovery call. He has deep experience with healthcare compliance and patient journey mapping.",
    respondedAt: "2024-01-18T16:45:00Z",
  },
  {
    id: "req-3",
    matchId: "match-3",
    accountId: "acc-4",
    accountName: "MegaMart International",
    requestType: "architecture",
    requestedSME: "Michael Brown",
    smeSpecialty: "commerce-specialist",
    investmentType: "architecture-reviews",
    status: "pending",
    requestedBy: "user-1",
    requestedTo: "user-4",
    createdAt: "2024-01-20T09:15:00Z",
    message:
      "Architecture review for multi-region deployment. Need EMEA expertise.",
  },
];

// Mock deal registrations
export const dealRegistrations: DealRegistration[] = [
  {
    id: "deal-1",
    matchId: "match-1",
    accountId: "acc-1",
    accountName: "GlobalRetail Corp",
    partnerId: "user-2",
    partnerName: "Marcus Rodriguez",
    createdAt: "2024-01-16T11:00:00Z",
    readinessLevel: "ready",
  },
];

// Products list for onboarding
export const productsList = [
  "Adobe Experience Cloud",
  "Adobe Commerce",
  "Adobe Analytics",
  "Adobe Target",
  "Adobe Campaign",
  "Adobe Marketo",
  "Adobe Workfront",
  "Adobe Creative Cloud",
];

// Industries list for onboarding
export const industriesList = [
  "Retail",
  "Financial Services",
  "Healthcare",
  "Manufacturing",
  "Technology",
  "Media & Entertainment",
  "Travel & Hospitality",
  "Telecommunications",
];

// Regions list for onboarding
export const regionsList = ["North America", "EMEA", "APAC", "Latin America"];

// Collaboration styles for onboarding
export const collaborationStylesList = [
  "presales-heavy",
  "intro-first",
  "technical",
  "consultative",
  "hands-off",
  "strategic",
];

// SME Specialty labels
export const smeSpecialtyLabels: Record<SMESpecialty, string> = {
  "aem-architect": "AEM Architect",
  "commerce-specialist": "Commerce Specialist",
  "analytics-specialist": "Analytics Specialist",
  "workfront-specialist": "Workfront Specialist",
  "target-specialist": "Target Specialist",
  "campaign-specialist": "Campaign Specialist",
  "experience-cloud-architect": "Experience Cloud Architect",
};

// Investment type labels
export const investmentTypeLabels: Record<InvestmentType, string> = {
  "discovery-calls": "Discovery Calls",
  "custom-demos": "Custom Demos",
  "proof-of-concept": "Proof of Concept",
  "paid-pilots": "Paid Pilots",
  "technical-workshops": "Technical Workshops",
  "architecture-reviews": "Architecture Reviews",
};

// Investment type descriptions
export const investmentTypeDescriptions: Record<InvestmentType, string> = {
  "discovery-calls": "Initial customer conversations and needs assessment",
  "custom-demos": "Tailored product demonstrations for specific use cases",
  "proof-of-concept": "Technical POC to validate solution fit",
  "paid-pilots": "Funded pilot programs to prove value",
  "technical-workshops": "Deep-dive technical training and enablement",
  "architecture-reviews": "Solution design and integration planning",
};

// Deal registration intent status labels
export const dealRegIntentStatusLabels: Record<DealRegIntentStatus, string> = {
  intent: "Intent",
  submitted: "Submitted",
  approved: "Approved",
};

// Deal registration intent status descriptions
export const dealRegIntentStatusDescriptions: Record<
  DealRegIntentStatus,
  string
> = {
  intent: "Partner is exploring deal registration opportunity",
  submitted: "Deal registration has been submitted to Adobe",
  approved: "Deal registration approved by Adobe",
};

// ============================================
// TRUST SCORE CALCULATION HELPERS
// ============================================

/**
 * Calculate Account Strength dimension (max 25 points)
 * Based on: verified account overlap, strategic alignment, account quality
 */
export function calculateAccountStrength(
  sharedAccountsCount: number,
  verifiedOverlap: boolean,
  strategicAlignment: number // 0-1 score
): number {
  const baseScore = Math.min(sharedAccountsCount * 2, 15); // Up to 15 points for account count
  const verificationBonus = verifiedOverlap ? 5 : 0; // 5 points for verified overlap
  const alignmentBonus = Math.floor(strategicAlignment * 5); // Up to 5 points for alignment

  return Math.min(baseScore + verificationBonus + alignmentBonus, 25);
}

/**
 * Calculate Partner Reputation dimension (max 25 points)
 * Based on: Adobe partnership tenure, partner tier, delivery history
 */
export function calculatePartnerReputation(
  yearsAsPartner: number,
  partnerTier: PartnerTier,
  deliveredDealsRange: string
): number {
  // Years as partner (up to 10 points)
  const tenureScore = Math.min(yearsAsPartner * 1.5, 10);

  // Partner tier (up to 8 points)
  const tierScore =
    partnerTier === "platinum" ? 8 : partnerTier === "gold" ? 6 : 4;

  // Delivery history (up to 7 points)
  const deliveryScore =
    deliveredDealsRange === "100+"
      ? 7
      : deliveredDealsRange === "50-100"
        ? 6
        : deliveredDealsRange === "25-50"
          ? 5
          : deliveredDealsRange === "10-25"
            ? 4
            : 3;

  return Math.min(tenureScore + tierScore + deliveryScore, 25);
}

/**
 * Calculate Engagement Depth dimension (max 25 points)
 * Based on: co-sell activity, responsiveness, collaboration patterns
 */
export function calculateEngagementDepth(
  coSellActivityScore: number, // 0-10
  responsivenessRate: number, // 0-1 (e.g., 0.95 for 95%)
  collaborationQuality: number // 0-10
): number {
  const activityScore = coSellActivityScore; // Up to 10 points
  const responsivenessScore = Math.floor(responsivenessRate * 10); // Up to 10 points
  const qualityScore = Math.floor(collaborationQuality / 2); // Up to 5 points

  return Math.min(activityScore + responsivenessScore + qualityScore, 25);
}

/**
 * Calculate Verification & Confidence dimension (max 25 points)
 * Based on: data verification state, artifact backing, admin approval
 */
export function calculateVerificationConfidence(
  artifactBackedCount: number, // Number of artifact-backed attributes
  adminApprovedCount: number, // Number of admin-approved attributes
  systemDerivedCount: number, // Number of system-derived attributes
  selfAssertedCount: number // Number of self-asserted attributes
): number {
  const artifactScore = Math.min(artifactBackedCount * 2, 12); // Up to 12 points
  const adminScore = Math.min(adminApprovedCount * 1.5, 8); // Up to 8 points
  const systemScore = Math.min(systemDerivedCount * 0.5, 5); // Up to 5 points

  // Self-asserted data doesn't add to score but doesn't penalize either

  return Math.min(artifactScore + adminScore + systemScore, 25);
}

/**
 * Calculate overall trust score and tier
 */
export function calculateTrustScore(dimensions: TrustScoreDimensions): {
  total: number;
  tier: TrustTier;
} {
  const total =
    dimensions.accountStrength +
    dimensions.partnerReputation +
    dimensions.engagementDepth +
    dimensions.verificationConfidence;

  const tier: TrustTier = total >= 80 ? "high" : total >= 60 ? "medium" : "low";

  return { total, tier };
}

// ============================================
// PROFILE INTELLIGENCE HELPERS
// ============================================

/**
 * Generate differentiation points based on profile data
 */
export function generateDifferentiators(
  organizationProfile: PartnerOrganizationProfile
): string[] {
  const differentiators: string[] = [];

  // Partner tier and tenure
  if (
    organizationProfile.partnerTier.value === "platinum" &&
    organizationProfile.yearsAsPartner.value >= 5
  ) {
    differentiators.push(
      `${organizationProfile.partnerTier.value.charAt(0).toUpperCase() + organizationProfile.partnerTier.value.slice(1)} tier with ${organizationProfile.yearsAsPartner.value} years as Adobe partner`
    );
  }

  // Deal engagement
  if (organizationProfile.dealEngagement.totalDealsRange.value === "100+") {
    differentiators.push(
      `${organizationProfile.dealEngagement.totalDealsRange.value} delivered deals with verified success`
    );
  }

  // Certifications
  const topCertProduct = Object.entries(
    organizationProfile.certifications.byProduct
  ).sort(([, a], [, b]) => b.value - a.value)[0];
  if (topCertProduct && topCertProduct[1].value > 30) {
    differentiators.push(
      `${topCertProduct[1].value} certified ${topCertProduct[0].split(" ").pop()} practitioners`
    );
  }

  // Deal size
  if (organizationProfile.averageDealSizeBand.value === "1M+") {
    differentiators.push(
      `Enterprise-scale deal experience (${organizationProfile.averageDealSizeBand.value} average deal size)`
    );
  }

  // Use cases
  if (organizationProfile.useCases.count.value > 15) {
    differentiators.push(
      `${organizationProfile.useCases.count.value} verified public use cases`
    );
  }

  return differentiators;
}

/**
 * Generate best fit reason based on context
 */
export function generateBestFitReason(
  organizationProfile: PartnerOrganizationProfile,
  contextIndustry?: string,
  contextProduct?: string
): string {
  const verticals = organizationProfile.verticalExperience.primary.value;
  const products = organizationProfile.adobeProductFocus.value;

  if (contextIndustry && verticals.includes(contextIndustry)) {
    return `Deep ${contextIndustry} vertical expertise with ${organizationProfile.yearsAsPartner.value} years of Adobe partnership`;
  }

  if (contextProduct && products.some((p) => p.includes(contextProduct))) {
    return `Specialized ${contextProduct} expertise with verified delivery success`;
  }

  // Default
  return `Longest Adobe tenure and highest verified delivery success in ${verticals[0]} sector`;
}

// ============================================
// MOCK DATA - MSA COVERAGE
// ============================================

export const msaCoverageData: MSACoverage[] = [
  {
    accountId: "acc-1",
    accountName: "GlobalRetail Corp",
    status: "active",
    effectiveDate: "2023-06-01",
    expirationDate: "2025-06-01",
    notes:
      "Master Services Agreement for Adobe Commerce implementation and support",
    verificationState: "artifact-backed",
  },
  {
    accountId: "acc-2",
    accountName: "FinanceFirst Bank",
    status: "in-progress",
    notes: "MSA negotiations in progress, expected completion Q1 2024",
    verificationState: "self-asserted",
  },
];

// ============================================
// MOCK DATA - MATCH CONNECTIONS
// ============================================

export const matchConnections: MatchConnection[] = [
  {
    matchId: "match-1",
    status: "established",
    establishedAt: "2024-01-10T09:00:00Z",
    trustScoreSnapshot: matches[0].trustScoreBreakdown,
  },
  {
    matchId: "match-2",
    status: "established",
    establishedAt: "2024-01-12T14:30:00Z",
    trustScoreSnapshot: matches[1].trustScoreBreakdown,
  },
  {
    matchId: "match-3",
    status: "pending",
  },
  {
    matchId: "match-4",
    status: "pending",
  },
];

// ============================================
// MOCK DATA - MESSAGES
// ============================================

export const messages: Message[] = [
  {
    id: "msg-1",
    matchId: "match-1",
    accountId: "acc-1",
    type: "text",
    senderId: "user-1",
    senderName: "Sarah Chen",
    recipientId: "user-2",
    content:
      "Hi Marcus, I'd like to discuss the GlobalRetail Commerce upgrade. Do you have time this week?",
    sentAt: "2024-01-15T09:00:00Z",
    readAt: "2024-01-15T09:15:00Z",
  },
  {
    id: "msg-2",
    matchId: "match-1",
    accountId: "acc-1",
    type: "text",
    senderId: "user-2",
    senderName: "Marcus Rodriguez",
    recipientId: "user-1",
    content:
      "Absolutely! I can do Thursday afternoon or Friday morning. Lisa Park from our Commerce team is also available.",
    sentAt: "2024-01-15T09:30:00Z",
    readAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "msg-3",
    matchId: "match-2",
    accountId: "acc-3",
    type: "text",
    senderId: "user-1",
    senderName: "Sarah Chen",
    recipientId: "user-3",
    content:
      "Emily, HealthTech is interested in patient experience optimization. Can Robert join a discovery call?",
    sentAt: "2024-01-18T11:00:00Z",
    readAt: "2024-01-18T11:20:00Z",
  },
];

// ============================================
// MOCK DATA - MEETING REQUESTS
// ============================================

export const meetingRequests: MeetingRequest[] = [
  {
    id: "meet-1",
    matchId: "match-1",
    accountId: "acc-1",
    requestedBy: "user-1",
    requestedTo: "user-2",
    proposedTimes: [
      "2024-01-25T14:00:00Z",
      "2024-01-25T15:00:00Z",
      "2024-01-26T10:00:00Z",
    ],

    confirmedTime: "2024-01-25T14:00:00Z",
    status: "confirmed",
    notes: "GlobalRetail Commerce upgrade discussion",
    createdAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "meet-2",
    matchId: "match-2",
    accountId: "acc-3",
    requestedBy: "user-1",
    requestedTo: "user-3",
    proposedTimes: [
      "2024-01-22T13:00:00Z",
      "2024-01-22T16:00:00Z",
      "2024-01-23T11:00:00Z",
    ],

    status: "proposed",
    notes: "HealthTech patient experience discovery",
    createdAt: "2024-01-18T12:00:00Z",
  },
];

// ============================================
// MOCK DATA - ACCOUNT ASSIGNMENTS
// ============================================

export const accountAssignments: AccountAssignment[] = [
  {
    id: "assign-1",
    matchId: "match-1",
    accountId: "acc-1",
    accountName: "GlobalRetail Corp",
    role: "primary-lead",
    assignedBy: "user-1",
    assignedTo: "user-2",
    status: "accepted",
    notes: "Commerce upgrade - partner takes primary lead",
    createdAt: "2024-01-16T10:00:00Z",
    respondedAt: "2024-01-16T11:00:00Z",
  },
  {
    id: "assign-2",
    matchId: "match-1",
    accountId: "acc-2",
    accountName: "FinanceFirst Bank",
    role: "co-sell",
    assignedBy: "user-1",
    assignedTo: "user-2",
    status: "accepted",
    notes: "Experience Cloud - joint co-sell motion",
    createdAt: "2024-01-16T10:00:00Z",
    respondedAt: "2024-01-16T11:00:00Z",
  },
  {
    id: "assign-3",
    matchId: "match-2",
    accountId: "acc-3",
    accountName: "HealthTech Solutions",
    role: "co-sell",
    assignedBy: "user-1",
    assignedTo: "user-3",
    status: "proposed",
    notes: "Patient experience optimization",
    createdAt: "2024-01-19T09:00:00Z",
  },
];

// ============================================
// MOCK DATA - ACCOUNT COORDINATION
// ============================================

export const accountCoordination: AccountCoordination[] = [
  {
    accountId: "acc-1",
    matchId: "match-1",
    status: "active",
    lastTouchDate: "2024-01-20T00:00:00Z",
    nextCheckInDate: "2024-01-27T00:00:00Z",
    notes:
      "Commerce upgrade scoping in progress. Technical POC scheduled for next week. Customer is enthusiastic.",
    updatedAt: "2024-01-20T16:00:00Z",
    updatedBy: "user-2",
  },
  {
    accountId: "acc-2",
    matchId: "match-1",
    status: "active",
    lastTouchDate: "2024-01-18T00:00:00Z",
    nextCheckInDate: "2024-01-25T00:00:00Z",
    notes:
      "MSA negotiations ongoing. Waiting for legal approval before moving forward with Experience Cloud discussion.",
    updatedAt: "2024-01-18T14:00:00Z",
    updatedBy: "user-1",
  },
  {
    accountId: "acc-3",
    matchId: "match-2",
    status: "not-started",
    notes:
      "Discovery call scheduled. Need to understand compliance requirements first.",
    updatedAt: "2024-01-19T10:00:00Z",
    updatedBy: "user-3",
  },
];

// ============================================
// MOCK DATA - DATA CONNECTIONS
// ============================================

export const dataConnections: DataConnection[] = [
  {
    id: "conn-1",
    userId: "user-1",
    source: "salesforce",
    status: "connected",
    connectedAt: "2024-01-01T00:00:00Z",
    lastSyncAt: "2024-01-20T08:00:00Z",
    accountsImported: 127,
    contactsImported: 543,
    metadata: {
      instanceUrl: "https://adobe.salesforce.com",
      syncFrequency: "daily",
    },
  },
  {
    id: "conn-2",
    userId: "user-2",
    source: "csv",
    status: "connected",
    connectedAt: "2024-01-05T00:00:00Z",
    accountsImported: 45,
    metadata: {
      fileName: "accenture-accounts-2024.csv",
      uploadedAt: "2024-01-05T10:30:00Z",
    },
  },
];

// ============================================
// ACCOUNT DELEGATION (CAPACITY-AWARE)
// ============================================

export interface AccountDelegation {
  accountId: string;
  level: DelegationLevel;
}

export interface DelegationProposal {
  id: string;
  matchId: string;
  brandAEId: string;
  brandAEName: string;
  brandAECompany: string;
  partnerAEId: string;
  partnerAEName: string;
  partnerAECompany: string;
  delegations: AccountDelegation[];
  message?: string;
  status: DelegationProposalStatus;
  proposedAt: string;
  respondedAt?: string;
  responseMessage?: string;
}

export interface DelegationAgreement {
  id: string;
  matchId: string;
  brandAEId: string;
  partnerAEId: string;
  accountId: string;
  level: DelegationLevel;
  agreedAt: string;
  lastReviewedAt?: string;
  notes?: string;
}

// ============================================
// MOCK DATA - DELEGATION PROPOSALS
// ============================================

export const delegationProposals: DelegationProposal[] = [
  {
    id: "prop-1",
    matchId: "match-1",
    brandAEId: "user-1",
    brandAEName: "Sarah Chen",
    brandAECompany: "Adobe",
    partnerAEId: "user-2",
    partnerAEName: "Marcus Rodriguez",
    partnerAECompany: "Accenture",
    delegations: [
      { accountId: "acc-1", level: "partner-primary" },
      { accountId: "acc-2", level: "co-work" },
      { accountId: "acc-3", level: "standby" },
    ],

    message:
      "I'm managing 150+ accounts and could use your help with EMEA coverage. Would you be open to taking primary on some of these accounts?",
    status: "accepted",
    proposedAt: "2024-01-16T10:00:00Z",
    respondedAt: "2024-01-16T14:00:00Z",
    responseMessage:
      "Happy to help! I can take primary on GlobalRetail and co-work on FinanceFirst.",
  },
];

// ============================================
// MOCK DATA - DELEGATION AGREEMENTS
// ============================================

export const delegationAgreements: DelegationAgreement[] = [
  {
    id: "agr-1",
    matchId: "match-1",
    brandAEId: "user-1",
    partnerAEId: "user-2",
    accountId: "acc-1",
    level: "partner-primary",
    agreedAt: "2024-01-16T14:00:00Z",
    lastReviewedAt: "2024-01-20T10:00:00Z",
    notes: "Commerce upgrade - partner takes primary lead",
  },
  {
    id: "agr-2",
    matchId: "match-1",
    brandAEId: "user-1",
    partnerAEId: "user-2",
    accountId: "acc-2",
    level: "co-work",
    agreedAt: "2024-01-16T14:00:00Z",
    notes: "Experience Cloud - joint co-sell motion",
  },
  {
    id: "agr-3",
    matchId: "match-1",
    brandAEId: "user-1",
    partnerAEId: "user-2",
    accountId: "acc-3",
    level: "standby",
    agreedAt: "2024-01-16T14:00:00Z",
  },
];
