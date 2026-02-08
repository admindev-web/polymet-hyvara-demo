// ============================================
// HYVARA CANONICAL CORE ENTITIES (FROZEN)
// ============================================
// This file contains ONLY the 10 stored entities defined in the frozen data contract.
// No derived concepts, no UX-only presentations, no helper functions.

// ============================================
// SHARED TYPES
// ============================================

export type UserRole = "brand" | "partner";
export type AccountType = "customer" | "prospect";
export type PartnerTier = "silver" | "gold" | "platinum";
export type VerificationState =
  | "self-asserted"
  | "system-derived"
  | "admin-approved"
  | "artifact-backed";
export type TrustTier = "low" | "medium" | "high";

// ============================================
// 1. ACCOUNT
// ============================================

export interface Account {
  id: string;
  name: string;
  domain: string;
  industry: string;
  region: string;
  type: AccountType;
  ownerId: string; // Brand AE who owns this account
  createdAt: string;
  updatedAt: string;
}

// ============================================
// 2. ORGANIZATION
// ============================================

export type OrganizationType = "brand" | "partner";

export interface Organization {
  id: string;
  name: string;
  type: OrganizationType;
  createdAt: string;
  updatedAt: string;
}

// ============================================
// 3. PERSON
// ============================================

export type PersonRole =
  | "brand-ae"
  | "partner-ae"
  | "partner-se"
  | "partner-sme";

export interface Person {
  id: string;
  name: string;
  email: string;
  role: PersonRole;
  organizationId: string;
  avatar: string;
  createdAt: string;
  updatedAt: string;
}

// ============================================
// 4. PROFILE
// ============================================

// Verified Attribute wrapper
export interface VerifiedAttribute<T> {
  value: T;
  verificationState: VerificationState;
  verifiedAt?: string;
  verifiedBy?: string;
}

// Organization Profile (Partner only)
export interface OrganizationProfile {
  organizationId: string;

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
    primary: VerifiedAttribute<string[]>;
    secondary: VerifiedAttribute<string[]>;
  };

  // Deal Engagement History
  dealEngagement: {
    totalDealsRange: VerifiedAttribute<string>;
    rolesPlayed: VerifiedAttribute<string[]>;
  };

  // Services Offered
  servicesOffered: VerifiedAttribute<string[]>;

  // Geographic Coverage
  geographicCoverage: VerifiedAttribute<string[]>;

  // Average Deal Size
  averageDealSizeBand: VerifiedAttribute<string>;

  createdAt: string;
  updatedAt: string;
}

// Person Profile (AE/SE/SME)
export interface PersonProfile {
  personId: string;

  // Products, Industries, Regions
  products: string[];
  industries: string[];
  regions: string[];

  // Collaboration Style
  collaborationStyle: string[];

  // Experience (for partners)
  yearsInEcosystem?: VerifiedAttribute<number>;
  roleBackground?: VerifiedAttribute<string[]>;
  productStrengths?: VerifiedAttribute<string[]>;
  verticalFamiliarity?: VerifiedAttribute<string[]>;

  // Private attributes (for brand AEs only, never visible to partners)
  accountOwnership?: string[]; // Account IDs
  territory?: string[];
  preferredPartnerTraits?: string[];

  createdAt: string;
  updatedAt: string;
}

// ============================================
// 5. TRUST SNAPSHOT (IMMUTABLE)
// ============================================

export interface TrustScoreDimensions {
  accountStrength: number; // Max 25 points
  partnerReputation: number; // Max 25 points
  engagementDepth: number; // Max 25 points
  verificationConfidence: number; // Max 25 points
}

export interface TrustSnapshot {
  id: string;
  accountId: string;
  partnerId: string;
  timestamp: string;

  // Immutable scores
  total: number; // 0-100
  dimensions: TrustScoreDimensions;
  tier: TrustTier;

  // Top 3 drivers (for explainability)
  explanation: string[];

  // Context
  context: "partner-selection" | "match-creation" | "qbr" | "audit";
  createdBy: string;
}

// ============================================
// 6. MATCH
// ============================================

export type MatchStatus = "pending" | "established" | "deferred" | "declined";

export interface Match {
  id: string;
  brandPersonId: string;
  partnerPersonId: string;
  status: MatchStatus;

  // Trust Snapshot reference (immutable at match creation)
  trustSnapshotId: string;

  // Shared accounts
  sharedAccountIds: string[];

  // Status metadata
  establishedAt?: string;
  deferredUntil?: string;
  deferredReason?: string;
  declinedAt?: string;
  declinedBy?: string;
  declinedReason?: string;

  createdAt: string;
  updatedAt: string;
}

// ============================================
// 7. ACCOUNT ASSIGNMENT
// ============================================

export type AccountAssignmentRole =
  | "primary-lead"
  | "co-sell"
  | "advisory"
  | "sme";
export type AccountAssignmentStatus =
  | "proposed"
  | "accepted"
  | "countered"
  | "declined"
  | "active"
  | "paused"
  | "completed";

export interface AccountAssignment {
  id: string;
  matchId: string;
  accountId: string;
  role: AccountAssignmentRole;
  status: AccountAssignmentStatus;

  // Assignment metadata
  assignedBy: string;
  assignedTo: string;

  // Coordination (light, no tasks/pipelines)
  lastTouchDate?: string;
  nextCheckInDate?: string;
  notes: string; // Capped at 500 characters, includes deal intent signals

  // Status changes
  proposedAt: string;
  respondedAt?: string;
  counterProposal?: AccountAssignmentRole;

  createdAt: string;
  updatedAt: string;
}

// ============================================
// 8. INTERACTION
// ============================================

export type InteractionType = "message" | "meeting" | "note";
export type MeetingStatus =
  | "proposed"
  | "confirmed"
  | "completed"
  | "cancelled";

// Base interaction
export interface BaseInteraction {
  id: string;
  matchId: string;
  accountId?: string;
  type: InteractionType;
  createdBy: string;
  createdAt: string;
}

// Message interaction
export interface MessageInteraction extends BaseInteraction {
  type: "message";
  recipientId: string;
  content: string;
  readAt?: string;
}

// Meeting interaction
export interface MeetingInteraction extends BaseInteraction {
  type: "meeting";
  participantIds: string[];
  proposedTimes: string[];
  confirmedTime?: string;
  status: MeetingStatus;
  notes?: string;
  completedAt?: string;
}

// Note interaction
export interface NoteInteraction extends BaseInteraction {
  type: "note";
  content: string; // Freeform, capped at 500 chars
}

export type Interaction =
  | MessageInteraction
  | MeetingInteraction
  | NoteInteraction;

// ============================================
// 9. VERIFICATION ARTIFACT
// ============================================

export type ArtifactType =
  | "certification"
  | "use-case"
  | "msa"
  | "deal-history"
  | "partner-status";

export interface VerificationArtifact {
  id: string;
  type: ArtifactType;

  // Linked to Organization or Person
  organizationId?: string;
  personId?: string;

  // Artifact details
  title: string;
  description?: string;
  documentUrl?: string;
  verificationState: VerificationState;

  // For MSA artifacts
  accountId?: string;
  effectiveDate?: string;
  expirationDate?: string;

  // Verification metadata
  verifiedAt?: string;
  verifiedBy?: string;

  createdAt: string;
  updatedAt: string;
}

// ============================================
// 10. NOTIFICATION
// ============================================

export type NotificationType =
  | "new-match"
  | "match-established"
  | "request-received"
  | "assignment-proposed"
  | "assignment-accepted"
  | "meeting-proposed"
  | "meeting-confirmed"
  | "message-received"
  | "artifact-added";

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;

  // Action link (optional)
  actionUrl?: string;
  actionLabel?: string;

  // Metadata
  relatedEntityId?: string; // Match ID, Account ID, etc.
  relatedEntityType?: string;

  // Status
  read: boolean;
  readAt?: string;

  createdAt: string;
}

// ============================================
// MOCK DATA - CORE ENTITIES
// ============================================

// Organizations
export const organizations: Organization[] = [
  {
    id: "org-adobe",
    name: "Adobe",
    type: "brand",
    createdAt: "2020-01-01T00:00:00Z",
    updatedAt: "2020-01-01T00:00:00Z",
  },
  {
    id: "org-accenture",
    name: "Accenture",
    type: "partner",
    createdAt: "2020-01-01T00:00:00Z",
    updatedAt: "2020-01-01T00:00:00Z",
  },
  {
    id: "org-deloitte",
    name: "Deloitte Digital",
    type: "partner",
    createdAt: "2020-01-01T00:00:00Z",
    updatedAt: "2020-01-01T00:00:00Z",
  },
  {
    id: "org-cognizant",
    name: "Cognizant",
    type: "partner",
    createdAt: "2020-01-01T00:00:00Z",
    updatedAt: "2020-01-01T00:00:00Z",
  },
];

// Persons
export const persons: Person[] = [
  {
    id: "person-1",
    name: "Sarah Chen",
    email: "sarah.chen@adobe.com",
    role: "brand-ae",
    organizationId: "org-adobe",
    avatar: "https://github.com/kdrnp.png",
    createdAt: "2023-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "person-2",
    name: "Marcus Rodriguez",
    email: "marcus.r@accenture.com",
    role: "partner-ae",
    organizationId: "org-accenture",
    avatar: "https://github.com/yusufhilmi.png",
    createdAt: "2023-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "person-3",
    name: "Emily Watson",
    email: "emily.w@deloitte.com",
    role: "partner-ae",
    organizationId: "org-deloitte",
    avatar: "https://github.com/shoaibux1.png",
    createdAt: "2023-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "person-4",
    name: "David Kim",
    email: "david.k@cognizant.com",
    role: "partner-ae",
    organizationId: "org-cognizant",
    avatar: "https://github.com/denizbuyuktas.png",
    createdAt: "2023-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
];

// Accounts
export const accounts: Account[] = [
  {
    id: "acc-1",
    name: "GlobalRetail Corp",
    domain: "globalretail.com",
    industry: "Retail",
    region: "North America",
    type: "customer",
    ownerId: "person-1",
    createdAt: "2023-06-01T00:00:00Z",
    updatedAt: "2024-01-20T00:00:00Z",
  },
  {
    id: "acc-2",
    name: "FinanceFirst Bank",
    domain: "financefirst.com",
    industry: "Financial Services",
    region: "North America",
    type: "prospect",
    ownerId: "person-1",
    createdAt: "2023-08-15T00:00:00Z",
    updatedAt: "2024-01-20T00:00:00Z",
  },
  {
    id: "acc-3",
    name: "HealthTech Solutions",
    domain: "healthtech.com",
    industry: "Healthcare",
    region: "North America",
    type: "customer",
    ownerId: "person-1",
    createdAt: "2023-05-10T00:00:00Z",
    updatedAt: "2024-01-19T00:00:00Z",
  },
  {
    id: "acc-4",
    name: "MegaMart International",
    domain: "megamart.com",
    industry: "Retail",
    region: "EMEA",
    type: "prospect",
    ownerId: "person-1",
    createdAt: "2023-09-20T00:00:00Z",
    updatedAt: "2024-01-18T00:00:00Z",
  },
  {
    id: "acc-5",
    name: "SecureBank Europe",
    domain: "securebank.eu",
    industry: "Financial Services",
    region: "EMEA",
    type: "customer",
    ownerId: "person-1",
    createdAt: "2023-07-05T00:00:00Z",
    updatedAt: "2024-01-15T00:00:00Z",
  },
];

// Trust Snapshots (immutable)
export const trustSnapshots: TrustSnapshot[] = [
  {
    id: "snap-1",
    accountId: "acc-1",
    partnerId: "person-2",
    timestamp: "2024-01-10T09:00:00Z",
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
    ],

    context: "match-creation",
    createdBy: "system",
  },
  {
    id: "snap-2",
    accountId: "acc-3",
    partnerId: "person-3",
    timestamp: "2024-01-12T14:30:00Z",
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
    ],

    context: "match-creation",
    createdBy: "system",
  },
  {
    id: "snap-3",
    accountId: "acc-1",
    partnerId: "person-2",
    timestamp: "2024-01-16T10:00:00Z",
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
    ],

    context: "partner-selection",
    createdBy: "person-1",
  },
];

// Matches
export const matches: Match[] = [
  {
    id: "match-1",
    brandPersonId: "person-1",
    partnerPersonId: "person-2",
    status: "established",
    trustSnapshotId: "snap-1",
    sharedAccountIds: ["acc-1", "acc-2"],
    establishedAt: "2024-01-10T09:00:00Z",
    createdAt: "2024-01-10T09:00:00Z",
    updatedAt: "2024-01-10T09:00:00Z",
  },
  {
    id: "match-2",
    brandPersonId: "person-1",
    partnerPersonId: "person-3",
    status: "established",
    trustSnapshotId: "snap-2",
    sharedAccountIds: ["acc-3"],
    establishedAt: "2024-01-12T14:30:00Z",
    createdAt: "2024-01-12T14:30:00Z",
    updatedAt: "2024-01-12T14:30:00Z",
  },
  {
    id: "match-3",
    brandPersonId: "person-1",
    partnerPersonId: "person-4",
    status: "pending",
    trustSnapshotId: "snap-1",
    sharedAccountIds: ["acc-4"],
    createdAt: "2024-01-15T10:00:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
];

// Account Assignments
export const accountAssignments: AccountAssignment[] = [
  {
    id: "assign-1",
    matchId: "match-1",
    accountId: "acc-1",
    role: "primary-lead",
    status: "active",
    assignedBy: "person-1",
    assignedTo: "person-2",
    lastTouchDate: "2024-01-20",
    nextCheckInDate: "2024-01-27",
    notes:
      "Deal Intent: Submitted. Working on Q2 expansion deal - Adobe Commerce upgrade. Commerce upgrade scoping in progress. Technical POC scheduled for next week.",
    proposedAt: "2024-01-16T10:00:00Z",
    respondedAt: "2024-01-16T11:00:00Z",
    createdAt: "2024-01-16T10:00:00Z",
    updatedAt: "2024-01-20T16:00:00Z",
  },
  {
    id: "assign-2",
    matchId: "match-1",
    accountId: "acc-2",
    role: "co-sell",
    status: "active",
    assignedBy: "person-1",
    assignedTo: "person-2",
    lastTouchDate: "2024-01-18",
    nextCheckInDate: "2024-01-25",
    notes:
      "Deal Intent: Intent. Early discussions on Experience Cloud implementation. MSA negotiations ongoing. Waiting for legal approval.",
    proposedAt: "2024-01-16T10:00:00Z",
    respondedAt: "2024-01-16T11:00:00Z",
    createdAt: "2024-01-16T10:00:00Z",
    updatedAt: "2024-01-18T14:00:00Z",
  },
  {
    id: "assign-3",
    matchId: "match-2",
    accountId: "acc-3",
    role: "co-sell",
    status: "proposed",
    assignedBy: "person-1",
    assignedTo: "person-3",
    notes:
      "Patient experience optimization. Discovery call scheduled. Need to understand compliance requirements first.",
    proposedAt: "2024-01-19T09:00:00Z",
    createdAt: "2024-01-19T09:00:00Z",
    updatedAt: "2024-01-19T10:00:00Z",
  },
];

// Interactions
export const interactions: Interaction[] = [
  {
    id: "msg-1",
    matchId: "match-1",
    accountId: "acc-1",
    type: "message",
    createdBy: "person-1",
    recipientId: "person-2",
    content:
      "Hi Marcus, I'd like to discuss the GlobalRetail Commerce upgrade. Do you have time this week?",
    createdAt: "2024-01-15T09:00:00Z",
    readAt: "2024-01-15T09:15:00Z",
  },
  {
    id: "msg-2",
    matchId: "match-1",
    accountId: "acc-1",
    type: "message",
    createdBy: "person-2",
    recipientId: "person-1",
    content:
      "Absolutely! I can do Thursday afternoon or Friday morning. Lisa Park from our Commerce team is also available.",
    createdAt: "2024-01-15T09:30:00Z",
    readAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "meet-1",
    matchId: "match-1",
    accountId: "acc-1",
    type: "meeting",
    createdBy: "person-1",
    participantIds: ["person-1", "person-2"],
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
    id: "note-1",
    matchId: "match-1",
    accountId: "acc-1",
    type: "note",
    createdBy: "person-2",
    content:
      "Customer is enthusiastic about the Commerce upgrade. Technical team is aligned. Moving to POC phase.",
    createdAt: "2024-01-20T16:00:00Z",
  },
];

// Verification Artifacts
export const verificationArtifacts: VerificationArtifact[] = [
  {
    id: "artifact-1",
    type: "msa",
    organizationId: "org-accenture",
    accountId: "acc-1",
    title: "Master Services Agreement - GlobalRetail Corp",
    description: "MSA for Adobe Commerce implementation and support",
    verificationState: "artifact-backed",
    effectiveDate: "2023-06-01",
    expirationDate: "2025-06-01",
    verifiedAt: "2023-06-01T00:00:00Z",
    verifiedBy: "admin",
    createdAt: "2023-06-01T00:00:00Z",
    updatedAt: "2023-06-01T00:00:00Z",
  },
  {
    id: "artifact-2",
    type: "certification",
    organizationId: "org-accenture",
    title: "AEM Architect Certifications",
    description: "45 certified AEM architects on staff",
    verificationState: "artifact-backed",
    verifiedAt: "2024-01-01T00:00:00Z",
    verifiedBy: "admin",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "artifact-3",
    type: "partner-status",
    organizationId: "org-accenture",
    title: "Platinum Partner Status",
    description: "Adobe Platinum Partner - 8 years",
    verificationState: "admin-approved",
    verifiedAt: "2024-01-01T00:00:00Z",
    verifiedBy: "admin",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
];

// Notifications
export const notifications: Notification[] = [
  {
    id: "notif-1",
    userId: "person-1",
    type: "new-match",
    title: "2 new matches since your last visit!",
    message: "Check out your latest partner opportunities",
    actionUrl: "/matches",
    actionLabel: "View Matches",
    relatedEntityType: "match",
    read: false,
    createdAt: "2024-01-20T08:00:00Z",
  },
  {
    id: "notif-2",
    userId: "person-2",
    type: "assignment-proposed",
    title: "New account assignment proposed",
    message: "Sarah Chen proposed you as primary lead for GlobalRetail Corp",
    actionUrl: "/accounts/acc-1",
    actionLabel: "Review Assignment",
    relatedEntityId: "assign-1",
    relatedEntityType: "assignment",
    read: true,
    readAt: "2024-01-16T11:00:00Z",
    createdAt: "2024-01-16T10:00:00Z",
  },
];
