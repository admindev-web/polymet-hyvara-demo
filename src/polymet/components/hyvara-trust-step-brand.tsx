import { useState } from "react";
import {
  SparklesIcon,
  ShieldCheckIcon,
  AwardIcon,
  TrendingUpIcon,
  FileCheckIcon,
  StarIcon,
  EyeIcon,
  CheckCircleIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HyvaraTrustBadge } from "@/polymet/components/hyvara-trust-badge";
import { Progress } from "@/components/ui/progress";

// Trust dimension breakdown
interface TrustDimensions {
  trackRecord: number;
  profileMatch: number;
  engagement: number;
  verification: number;
}

// Proof chips
type ProofChip = "MSA" | "Certs" | "Past Delivery" | "References" | "Compliance" | "SME Ready";

// Mock data - Top partners with trust breakdown
const topPartners = [
  {
    id: "1",
    name: "Marcus Rodriguez",
    company: "Accenture",
    avatar: "https://github.com/yusufhilmi.png",
    trustScore: 92,
    trustTier: "high" as const,
    isBestFit: true,
    dimensions: {
      trackRecord: 95,
      profileMatch: 88,
      engagement: 94,
      verification: 91,
    } as TrustDimensions,
    proofs: ["MSA", "Certs", "Past Delivery", "References"] as ProofChip[],
    sharedAccounts: 8,
    whyTrust: "8-year partnership + proven delivery in retail vertical",
  },
  {
    id: "2",
    name: "Emily Watson",
    company: "Deloitte Digital",
    avatar: "https://github.com/shoaibux1.png",
    trustScore: 88,
    trustTier: "high" as const,
    isBestFit: false,
    dimensions: {
      trackRecord: 90,
      profileMatch: 92,
      engagement: 85,
      verification: 86,
    } as TrustDimensions,
    proofs: ["MSA", "Certs", "References", "SME Ready"] as ProofChip[],
    sharedAccounts: 12,
    whyTrust: "Deep healthcare expertise + consultative approach",
  },
  {
    id: "3",
    name: "David Kim",
    company: "Cognizant",
    avatar: "https://github.com/denizbuyuktas.png",
    trustScore: 85,
    trustTier: "high" as const,
    isBestFit: false,
    dimensions: {
      trackRecord: 87,
      profileMatch: 84,
      engagement: 88,
      verification: 81,
    } as TrustDimensions,
    proofs: ["MSA", "Certs", "Past Delivery"] as ProofChip[],
    sharedAccounts: 12,
    whyTrust: "Strong EMEA coverage + B2B commerce specialization",
  },
];

const getDimensionColor = (score: number) => {
  if (score >= 90) return "text-green-400";
  if (score >= 80) return "text-orange-400";
  return "text-slate-400";
};

const getDimensionBgColor = (score: number) => {
  if (score >= 90) return "bg-green-500";
  if (score >= 80) return "bg-orange-500";
  return "bg-slate-500";
};

export function HyvaraTrustStepBrand() {
  const [expandedPartner, setExpandedPartner] = useState<string | null>(null);

  return (
    <div className="space-y-8">
      {/* Narrative Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-orange-500/10 to-orange-600/10 border border-orange-500/20 rounded-full">
          <SparklesIcon className="w-6 h-6 text-orange-400" />
          <span className="text-4xl font-bold text-orange-400">
            The Trust Moment
          </span>
        </div>
        <h2 className="text-2xl font-semibold text-white">
          Narrowed by Trust, Not Just Overlap
        </h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Hyvara analyzes 4 trust dimensions to surface the most viable partners.
          <br />
          From 12 partners to 3 high-confidence matches.
        </p>
      </div>

      {/* Trust Filtering Visualization */}
      <Card className="bg-gradient-to-br from-orange-500/5 to-orange-600/5 border-orange-500/20 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-white mb-1">
              Trust-Based Filtering
            </h3>
            <p className="text-sm text-slate-400">
              4 dimensions analyzed across all partners
            </p>
          </div>
          <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
            3 High-Confidence Matches
          </Badge>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-800/90 border border-slate-700 rounded-lg p-4">
            <TrendingUpIcon className="w-5 h-5 text-orange-500 mb-2" />
            <div className="text-xs text-slate-300 mb-1">Track Record</div>
            <div className="text-sm font-medium text-white">Past delivery</div>
          </div>
          <div className="bg-slate-800/90 border border-slate-700 rounded-lg p-4">
            <AwardIcon className="w-5 h-5 text-orange-500 mb-2" />
            <div className="text-xs text-slate-300 mb-1">Profile Match</div>
            <div className="text-sm font-medium text-white">Vertical fit</div>
          </div>
          <div className="bg-slate-800/90 border border-slate-700 rounded-lg p-4">
            <ShieldCheckIcon className="w-5 h-5 text-orange-500 mb-2" />
            <div className="text-xs text-slate-300 mb-1">Engagement</div>
            <div className="text-sm font-medium text-white">Response rate</div>
          </div>
          <div className="bg-slate-800/90 border border-slate-700 rounded-lg p-4">
            <FileCheckIcon className="w-5 h-5 text-orange-500 mb-2" />
            <div className="text-xs text-slate-300 mb-1">Verification</div>
            <div className="text-sm font-medium text-white">Artifact-backed</div>
          </div>
        </div>
      </Card>

      {/* What Changed Banner */}
      <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
        <div className="flex items-start gap-3">
          <SparklesIcon className="w-5 h-5 text-orange-400 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="text-sm font-semibold text-orange-400 mb-1">
              What Changed vs Overlap-Only
            </h4>
            <p className="text-sm text-slate-300">
              Overlap is the start. Trust tells you who to bet on. These 3 partners have proven track records, verified credentials, and strong engagement history.
            </p>
          </div>
        </div>
      </div>

      {/* Partner Cards with Trust Breakdown */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <SparklesIcon className="w-5 h-5 text-orange-400" />
            <h3 className="text-lg font-semibold text-white">
              Top Matches
            </h3>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2 text-slate-400">
              <span className="text-slate-500">Partners:</span>
              <span className="font-semibold text-white">{topPartners.length}</span>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {topPartners.map((partner, index) => (
            <Card
              key={partner.id}
              className={`bg-slate-900/50 border-orange-500/30 p-6 hover:border-orange-500/50 transition-all ${
                index === 0 ? "ring-2 ring-orange-500/30" : ""
              }`}
            >
              <div className="space-y-4">
                {/* Partner Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500/20 to-orange-600/20 border border-orange-500/30 flex items-center justify-center relative">
                      <span className="text-xl font-bold text-orange-400">
                        {partner.company.charAt(0)}
                      </span>
                      {partner.isBestFit && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
                          <StarIcon className="w-3 h-3 text-white fill-current" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="text-lg font-semibold text-white">
                          {partner.company}
                        </h4>
                        {partner.isBestFit && (
                          <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0 text-xs">
                            Best Fit
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <button
                          className="flex items-center gap-1.5 text-orange-400 hover:text-orange-300 transition-colors group"
                          onClick={() => setExpandedPartner(expandedPartner === partner.id ? null : partner.id)}
                        >
                          <EyeIcon className="w-4 h-4" />
                          <span className="font-medium group-hover:underline">
                            View {partner.sharedAccounts} shared accounts
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-slate-400 mb-1">
                      Hyvara Score™
                    </div>
                    <HyvaraTrustBadge
                      tier={partner.trustTier}
                      score={partner.trustScore}
                      size="lg"
                      showLabel={true}
                    />
                  </div>
                </div>

                {/* Trust Dimensions Breakdown */}
                <div className="space-y-3 p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <ShieldCheckIcon className="w-4 h-4 text-orange-400" />
                    <h5 className="text-sm font-semibold text-white">Trust Breakdown</h5>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {/* Track Record */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5">
                          <TrendingUpIcon className="w-3.5 h-3.5 text-slate-400" />
                          <span className="text-slate-300">Track Record</span>
                        </div>
                        <span className={`font-bold ${getDimensionColor(partner.dimensions.trackRecord)}`}>
                          {partner.dimensions.trackRecord}
                        </span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${getDimensionBgColor(partner.dimensions.trackRecord)} transition-all`}
                          style={{ width: `${partner.dimensions.trackRecord}%` }}
                        />
                      </div>
                    </div>

                    {/* Profile Match */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5">
                          <AwardIcon className="w-3.5 h-3.5 text-slate-400" />
                          <span className="text-slate-300">Profile Match</span>
                        </div>
                        <span className={`font-bold ${getDimensionColor(partner.dimensions.profileMatch)}`}>
                          {partner.dimensions.profileMatch}
                        </span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${getDimensionBgColor(partner.dimensions.profileMatch)} transition-all`}
                          style={{ width: `${partner.dimensions.profileMatch}%` }}
                        />
                      </div>
                    </div>

                    {/* Engagement */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5">
                          <ShieldCheckIcon className="w-3.5 h-3.5 text-slate-400" />
                          <span className="text-slate-300">Engagement</span>
                        </div>
                        <span className={`font-bold ${getDimensionColor(partner.dimensions.engagement)}`}>
                          {partner.dimensions.engagement}
                        </span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${getDimensionBgColor(partner.dimensions.engagement)} transition-all`}
                          style={{ width: `${partner.dimensions.engagement}%` }}
                        />
                      </div>
                    </div>

                    {/* Verification */}
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-1.5">
                          <FileCheckIcon className="w-3.5 h-3.5 text-slate-400" />
                          <span className="text-slate-300">Verification</span>
                        </div>
                        <span className={`font-bold ${getDimensionColor(partner.dimensions.verification)}`}>
                          {partner.dimensions.verification}
                        </span>
                      </div>
                      <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${getDimensionBgColor(partner.dimensions.verification)} transition-all`}
                          style={{ width: `${partner.dimensions.verification}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Proof Chips */}
                <div className="flex flex-wrap gap-2">
                  {partner.proofs.map((proof, proofIndex) => (
                    <Badge
                      key={proofIndex}
                      variant="outline"
                      className="border-green-500/50 text-green-400 bg-green-500/10 text-xs"
                    >
                      <CheckCircleIcon className="w-3 h-3 mr-1" />
                      {proof}
                    </Badge>
                  ))}
                </div>

                {/* Why Trust */}
                <div className="p-3 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                  <p className="text-sm text-orange-300 font-medium">
                    <span className="text-orange-400 font-semibold">Why trust: </span>
                    {partner.whyTrust}
                  </p>
                </div>

                {/* CTA */}
                <div className="flex gap-3 pt-2">
                  <Button
                    className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold border-0 hover:from-orange-600 hover:to-orange-700"
                  >
                    Request Intro →
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Value Statement */}
      <Card className="bg-slate-900/90 border-orange-500/30 p-6">
        <div className="flex items-start gap-3">
          <SparklesIcon className="w-5 h-5 text-orange-500 mt-0.5" />
          <div className="space-y-2">
            <h4 className="font-semibold text-white">What Changed</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>• From 12 partners to 3 high-confidence matches in seconds</li>
              <li>• 4-dimension trust breakdown shows exactly why each partner is viable</li>
              <li>• Proof chips surface verified credentials automatically</li>
              <li>• Track record, engagement, and verification scores eliminate guesswork</li>
              <li>• AE can make confident decision without hours of research</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}