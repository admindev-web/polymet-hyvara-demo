// ============================================
// HYVARA COMPATIBILITY LAYER
// ============================================
// This file provides backward compatibility with existing components
// by transforming normalized core entities into legacy data structures.

import type {
  Person,
  Organization,
  OrganizationProfile,
  PersonProfile,
  Account,
  TrustSnapshot,
  Match,
  AccountAssignment,
  Interaction,
  MessageInteraction,
  MeetingInteraction,
  VerificationArtifact,
  TrustTier,
  PartnerTier,
} from "@/polymet/data/hyvara-core-entities-copied3";

import {
  deriveMatchIntelligence,
  type MatchIntelligence,
} from "@/polymet/data/hyvara-signals-derived-copied3";

// ============================================
// LEGACY TYPES (for backward compatibility)
// ============================================

export type UserRole = "brand" | "partner";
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

// Legacy User type (combines Person + Organization + Profiles)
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
  trustScore: number;
  trustScoreBreakdown: {
    total: number;
    dimensions: {
      accountStrength: number;
      partnerReputation: number;
      engagementDepth: number;
      verificationConfidence: number;
    };
    tier: TrustTier;
    explanation: string[];
  };
  organizationProfile?: OrganizationProfile;
  aeProfile?: PersonProfile;
  brandProfile?: PersonProfile;
  capabilities?: PartnerCapabilities;
}

// Legacy Match type
export interface LegacyMatch {
  id: string;
  partnerId: string;
  partnerName: string;
  partnerCompany: string;
  partnerAvatar: string;
  partnerRole: UserRole;
  sharedAccountsCount: number;
  trustTier: TrustTier;
  trustScore: number;
  trustScoreBreakdown: {
    total: number;
    dimensions: {
      accountStrength: number;
      partnerReputation: number;
      engagementDepth: number;
      verificationConfidence: number;
    };
    tier: TrustTier;
    explanation: string[];
  };
  matchReason: string[];
  productAlignment: string[];
  industryAlignment: string[];
  differentiators: string[];
  bestFitReason?: string;
  hasDealRegIntent?: boolean;
  sharedAccounts?: LegacyAccount[];
}

// Legacy Account type (with deal intent)
export interface LegacyAccount {
  id: string;
  name: string;
  domain: string;
  industry: string;
  region: string;
  type: "customer" | "prospect";
  userId: string;
  dealRegIntent?: {
    status: DealRegIntentStatus;
    note?: string;
    updatedAt: string;
    updatedBy: string;
  };
}

// Partner Capabilities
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

// Presales Request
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

// ============================================
// TRANSFORMATION FUNCTIONS
// ============================================

/**
 * Transform Person + Organization + Profiles into legacy User
 */
export function transformToLegacyUser(
  person: Person,
  organization: Organization,
  personProfile: PersonProfile,
  organizationProfile?: OrganizationProfile,
  latestTrustSnapshot?: TrustSnapshot
): User {
  const role: UserRole = person.role === "brand-ae" ? "brand" : "partner";

  return {
    id: person.id,
    name: person.name,
    email: person.email,
    role,
    company: organization.name,
    avatar: person.avatar,
    products: personProfile.products,
    industries: personProfile.industries,
    regions: personProfile.regions,
    collaborationStyle: personProfile.collaborationStyle,
    trustScore: latestTrustSnapshot?.total || 0,
    trustScoreBreakdown: latestTrustSnapshot
      ? {
          total: latestTrustSnapshot.total,
          dimensions: latestTrustSnapshot.dimensions,
          tier: latestTrustSnapshot.tier,
          explanation: latestTrustSnapshot.explanation,
        }
      : {
          total: 0,
          dimensions: {
            accountStrength: 0,
            partnerReputation: 0,
            engagementDepth: 0,
            verificationConfidence: 0,
          },
          tier: "low",
          explanation: [],
        },
    organizationProfile,
    aeProfile: personProfile,
    brandProfile: role === "brand" ? personProfile : undefined,
  };
}

/**
 * Transform Match + TrustSnapshot + Profiles into legacy Match
 */
export function transformToLegacyMatch(
  match: Match,
  trustSnapshot: TrustSnapshot,
  partner: Person,
  partnerOrg: Organization,
  matchIntelligence: MatchIntelligence,
  accounts: Account[],
  accountAssignments: AccountAssignment[]
): LegacyMatch {
  // Get shared accounts
  const sharedAccounts = accounts
    .filter((a) => match.sharedAccountIds.includes(a.id))
    .map((a) => transformToLegacyAccount(a, accountAssignments));

  return {
    id: match.id,
    partnerId: partner.id,
    partnerName: partner.name,
    partnerCompany: partnerOrg.name,
    partnerAvatar: partner.avatar,
    partnerRole: "partner",
    sharedAccountsCount: match.sharedAccountIds.length,
    trustTier: trustSnapshot.tier,
    trustScore: trustSnapshot.total,
    trustScoreBreakdown: {
      total: trustSnapshot.total,
      dimensions: trustSnapshot.dimensions,
      tier: trustSnapshot.tier,
      explanation: trustSnapshot.explanation,
    },
    matchReason: matchIntelligence.topDrivers,
    productAlignment: matchIntelligence.productAlignment,
    industryAlignment: matchIntelligence.industryAlignment,
    differentiators: matchIntelligence.differentiators,
    bestFitReason: matchIntelligence.bestFitReason,
    hasDealRegIntent: matchIntelligence.hasDealIntent,
    sharedAccounts,
  };
}

/**
 * Transform Account + AccountAssignments into legacy Account with deal intent
 */
export function transformToLegacyAccount(
  account: Account,
  accountAssignments: AccountAssignment[]
): LegacyAccount {
  // Extract deal intent from account assignments
  const assignment = accountAssignments.find(
    (a) =>
      a.accountId === account.id &&
      a.notes.toLowerCase().includes("deal intent")
  );

  let dealRegIntent: LegacyAccount["dealRegIntent"] = undefined;

  if (assignment) {
    const notes = assignment.notes.toLowerCase();
    const status: DealRegIntentStatus = notes.includes("approved")
      ? "approved"
      : notes.includes("submitted")
        ? "submitted"
        : "intent";

    // Extract note (everything after "Deal Intent: Status.")
    const noteMatch = assignment.notes.match(
      /Deal Intent: \w+\.\s*(.+?)(?:\.|$)/i
    );
    const note = noteMatch ? noteMatch[1].trim() : undefined;

    dealRegIntent = {
      status,
      note,
      updatedAt: assignment.updatedAt,
      updatedBy: assignment.assignedTo,
    };
  }

  return {
    id: account.id,
    name: account.name,
    domain: account.domain,
    industry: account.industry,
    region: account.region,
    type: account.type,
    userId: account.ownerId,
    dealRegIntent,
  };
}

/**
 * Transform MessageInteraction into legacy Message
 */
export function transformToLegacyMessage(
  interaction: MessageInteraction,
  sender: Person
) {
  return {
    id: interaction.id,
    matchId: interaction.matchId,
    accountId: interaction.accountId,
    type: "text" as const,
    senderId: interaction.createdBy,
    senderName: sender.name,
    recipientId: interaction.recipientId,
    content: interaction.content,
    sentAt: interaction.createdAt,
    readAt: interaction.readAt,
  };
}

/**
 * Transform MeetingInteraction into legacy MeetingRequest
 */
export function transformToLegacyMeetingRequest(
  interaction: MeetingInteraction
) {
  return {
    id: interaction.id,
    matchId: interaction.matchId,
    accountId: interaction.accountId,
    requestedBy: interaction.createdBy,
    requestedTo:
      interaction.participantIds.find((p) => p !== interaction.createdBy) || "",
    proposedTimes: interaction.proposedTimes,
    confirmedTime: interaction.confirmedTime,
    status: interaction.status,
    meetingOccurred: interaction.status === "completed",
    notes: interaction.notes,
    createdAt: interaction.createdAt,
  };
}

/**
 * Get MSA status from VerificationArtifacts
 */
export function getMSAStatus(
  accountId: string,
  organizationId: string,
  artifacts: VerificationArtifact[]
): "active" | "in-progress" | "none" {
  const msaArtifact = artifacts.find(
    (a) =>
      a.type === "msa" &&
      a.accountId === accountId &&
      a.organizationId === organizationId
  );

  if (!msaArtifact) return "none";

  // Check if active (not expired)
  if (msaArtifact.expirationDate) {
    const expiration = new Date(msaArtifact.expirationDate);
    const now = new Date();
    if (expiration < now) return "none";
  }

  return msaArtifact.verificationState === "artifact-backed"
    ? "active"
    : "in-progress";
}

// ============================================
// CONFIGURATION LISTS
// ============================================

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

export const regionsList = ["North America", "EMEA", "APAC", "Latin America"];

export const collaborationStylesList = [
  "presales-heavy",
  "intro-first",
  "technical",
  "consultative",
  "hands-off",
  "strategic",
];

export const smeSpecialtyLabels: Record<SMESpecialty, string> = {
  "aem-architect": "AEM Architect",
  "commerce-specialist": "Commerce Specialist",
  "analytics-specialist": "Analytics Specialist",
  "workfront-specialist": "Workfront Specialist",
  "target-specialist": "Target Specialist",
  "campaign-specialist": "Campaign Specialist",
  "experience-cloud-architect": "Experience Cloud Architect",
};

export const investmentTypeLabels: Record<InvestmentType, string> = {
  "discovery-calls": "Discovery Calls",
  "custom-demos": "Custom Demos",
  "proof-of-concept": "Proof of Concept",
  "paid-pilots": "Paid Pilots",
  "technical-workshops": "Technical Workshops",
  "architecture-reviews": "Architecture Reviews",
};

export const investmentTypeDescriptions: Record<InvestmentType, string> = {
  "discovery-calls": "Initial customer conversations and needs assessment",
  "custom-demos": "Tailored product demonstrations for specific use cases",
  "proof-of-concept": "Technical POC to validate solution fit",
  "paid-pilots": "Funded pilot programs to prove value",
  "technical-workshops": "Deep-dive technical training and enablement",
  "architecture-reviews": "Solution design and integration planning",
};

export const dealRegIntentStatusLabels: Record<DealRegIntentStatus, string> = {
  intent: "Intent",
  submitted: "Submitted",
  approved: "Approved",
};

export const dealRegIntentStatusDescriptions: Record<
  DealRegIntentStatus,
  string
> = {
  intent: "Partner is exploring deal registration opportunity",
  submitted: "Deal registration has been submitted to Adobe",
  approved: "Deal registration approved by Adobe",
};
