import {
  CheckCircleIcon,
  UnlockIcon,
  UsersIcon,
  ZapIcon,
  BuildingIcon,
  TrendingUpIcon,
  AlertCircleIcon,
  StarIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { HyvaraTrustBadge } from "@/polymet/components/hyvara-trust-badge";

// Partner Leverage types - what the Partner offers to accelerate Brand AE deals
type PartnerLeverage = "SME Ready" | "Customer Reference" | "MSA Active" | "Previously Delivered" | "Engineering Partner" | "Fast-Track Legal";

// Helper function to calculate account priority score
function calculatePriorityScore(account: typeof partnerAccounts[0]) {
  const activeBrands = account.brands.filter(b => b.ae !== null).length;
  const totalLeverage = account.brands.reduce((sum, b) => sum + (b.leverage?.length || 0), 0);
  const revenueValue = parseFloat(account.totalRevenue.replace(/[$M,]/g, ''));
  
  // Multi-brand accounts with high leverage get highest priority
  return (activeBrands * 100) + (totalLeverage * 20) + (revenueValue * 10);
}

// Helper function to determine which brand to start with
function getRecommendedBrand(brands: typeof partnerAccounts[0]['brands']) {
  const activeBrands = brands.filter(b => b.ae !== null);
  if (activeBrands.length === 0) return null;
  
  // Prioritize by: stage progression + leverage count
  const stageScore: Record<string, number> = {
    'Negotiation': 100,
    'Proposal': 80,
    'Discovery': 60,
    'Qualification': 40,
  };
  
  return activeBrands.reduce((best, current) => {
    const currentScore = (stageScore[current.stage] || 0) + (current.leverage?.length || 0) * 10;
    const bestScore = (stageScore[best.stage] || 0) + (best.leverage?.length || 0) * 10;
    return currentScore > bestScore ? current : best;
  });
}

// Helper function to generate account justification
function getAccountJustification(account: typeof partnerAccounts[0]) {
  const activeBrands = account.brands.filter(b => b.ae !== null).length;
  const leverageTypes = [...new Set(account.brands.flatMap(b => b.leverage || []))];
  
  if (activeBrands > 1 && leverageTypes.includes('MSA Active')) {
    return `${activeBrands} brands active + MSA in place`;
  }
  if (account.relationshipStrength.includes('Executive') && leverageTypes.includes('Customer Reference')) {
    return 'Executive access + customer reference';
  }
  if (leverageTypes.includes('Fast-Track Legal') && leverageTypes.includes('SME Ready')) {
    return 'Fast-track legal + SME ready';
  }
  if (leverageTypes.includes('Previously Delivered')) {
    return `${account.relationshipStrength} + proven delivery`;
  }
  return `${activeBrands} brand${activeBrands > 1 ? 's' : ''} active • ${account.relationshipStrength}`;
}

// Mock data - Partner's customer relationships with multi-brand opportunities
const partnerAccounts = [
  {
    id: "1",
    name: "Nike",
    industry: "Retail",
    region: "North America",
    employees: "75,000+",
    trustScore: 94,
    trustTier: "high" as const,
    relationshipStrength: "Executive Access",
    brands: [
      { name: "Adobe", ae: "Sarah Mitchell", initials: "SM", revenue: "$850K", stage: "Proposal", leverage: ["Previously Delivered", "Customer Reference"] as PartnerLeverage[] },
      { name: "Microsoft", ae: "James Rivera", initials: "JR", revenue: "$620K", stage: "Discovery", leverage: ["SME Ready", "MSA Active"] as PartnerLeverage[] },
      { name: "ServiceNow", ae: null, initials: null, revenue: "—", stage: "—", leverage: [] as PartnerLeverage[] },
    ],
    totalRevenue: "$1.47M",
  },
  {
    id: "2",
    name: "JPMorgan Chase",
    industry: "Financial Services",
    region: "North America",
    employees: "250,000+",
    trustScore: 91,
    trustTier: "high" as const,
    relationshipStrength: "C-Suite Access",
    brands: [
      { name: "Adobe", ae: "Michael Chang", initials: "MC", revenue: "$1.2M", stage: "Negotiation", leverage: ["Fast-Track Legal", "Previously Delivered"] as PartnerLeverage[] },
      { name: "Microsoft", ae: "Lisa Anderson", initials: "LA", revenue: "$980K", stage: "Proposal", leverage: ["MSA Active", "Engineering Partner"] as PartnerLeverage[] },
      { name: "ServiceNow", ae: "David Kim", initials: "DK", revenue: "$740K", stage: "Discovery", leverage: ["SME Ready", "Customer Reference"] as PartnerLeverage[] },
    ],
    totalRevenue: "$2.92M",
  },
  {
    id: "3",
    name: "Pfizer",
    industry: "Healthcare",
    region: "North America",
    employees: "80,000+",
    trustScore: 88,
    trustTier: "high" as const,
    relationshipStrength: "VP-Level Access",
    brands: [
      { name: "Adobe", ae: null, initials: null, revenue: "—", stage: "—", leverage: [] as PartnerLeverage[] },
      { name: "Microsoft", ae: "Rachel Green", initials: "RG", revenue: "$520K", stage: "Qualification", leverage: ["Previously Delivered"] as PartnerLeverage[] },
      { name: "ServiceNow", ae: "Tom Bradley", initials: "TB", revenue: "$680K", stage: "Proposal", leverage: ["MSA Active", "SME Ready"] as PartnerLeverage[] },
    ],
    totalRevenue: "$1.20M",
  },
  {
    id: "4",
    name: "Boeing",
    industry: "Manufacturing",
    region: "North America",
    employees: "140,000+",
    trustScore: 86,
    trustTier: "high" as const,
    relationshipStrength: "Director-Level Access",
    brands: [
      { name: "Adobe", ae: "Nina Patel", initials: "NP", revenue: "$440K", stage: "Discovery", leverage: ["Engineering Partner"] as PartnerLeverage[] },
      { name: "Microsoft", ae: null, initials: null, revenue: "—", stage: "—", leverage: [] as PartnerLeverage[] },
      { name: "ServiceNow", ae: null, initials: null, revenue: "—", stage: "—", leverage: [] as PartnerLeverage[] },
    ],
    totalRevenue: "$440K",
  },
  {
    id: "5",
    name: "Walmart",
    industry: "Retail",
    region: "North America",
    employees: "2,300,000+",
    trustScore: 92,
    trustTier: "high" as const,
    relationshipStrength: "Executive Access",
    brands: [
      { name: "Adobe", ae: "Emily Rodriguez", initials: "ER", revenue: "$1.1M", stage: "Proposal", leverage: ["Customer Reference", "Fast-Track Legal"] as PartnerLeverage[] },
      { name: "Microsoft", ae: "Chris Thompson", initials: "CT", revenue: "$890K", stage: "Discovery", leverage: ["Previously Delivered", "SME Ready"] as PartnerLeverage[] },
      { name: "ServiceNow", ae: null, initials: null, revenue: "—", stage: "—", leverage: [] as PartnerLeverage[] },
    ],
    totalRevenue: "$1.99M",
  },
];

const totalAccounts = partnerAccounts.length;
const accountsWithMultipleBrands = partnerAccounts.filter(
  (acc) => acc.brands.filter(b => b.ae !== null).length > 1
).length;
const totalRevenue = "$7.98M";
const totalBrandConnections = partnerAccounts.reduce(
  (sum, acc) => sum + acc.brands.filter(b => b.ae !== null).length,
  0
);
const totalBrandOpportunities = partnerAccounts.reduce(
  (sum, acc) => sum + acc.brands.length,
  0
);
const untappedOpportunities = totalBrandOpportunities - totalBrandConnections;

// Calculate priority rankings
const accountsWithPriority = partnerAccounts
  .map(acc => ({
    ...acc,
    priorityScore: calculatePriorityScore(acc),
    recommendedBrand: getRecommendedBrand(acc.brands),
    justification: getAccountJustification(acc),
  }))
  .sort((a, b) => b.priorityScore - a.priorityScore);

const topPriorityIds = accountsWithPriority.slice(0, 2).map(a => a.id);

export function HyvaraDemoStepOwnership() {
  return (
    <div className="space-y-8">
      {/* Headline - Realization Moment */}
      <div className="text-center space-y-6 relative">
        {/* Dramatic spotlight glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <div className="w-[1000px] h-[400px] bg-orange-500/15 blur-[140px] rounded-full" />
        </div>
        
        {/* Unlock Icon Badge */}
        <div className="relative flex justify-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-orange-500/30 to-orange-600/30 border-2 border-orange-500/50 shadow-2xl shadow-orange-500/40">
            <TrendingUpIcon className="w-10 h-10 text-orange-400" />
          </div>
        </div>

        <div className="relative space-y-4">
          <h2 className="text-6xl font-bold text-foreground tracking-tight">
            One relationship. Multiple brands.
          </h2>
          <p className="text-2xl text-orange-400 font-semibold">
            $7.98M across 5 customers you already know.
          </p>
        </div>
      </div>

      {/* Multi-Brand Leverage Insight */}
      <div className="max-w-7xl mx-auto">
        <div className="relative bg-gradient-to-r from-orange-500/25 via-orange-500/20 to-orange-500/25 border-2 border-orange-500/60 rounded-2xl p-8 shadow-2xl shadow-orange-500/40">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-amber-500/10 pointer-events-none rounded-2xl" />
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-400 to-transparent" />
          <div className="relative flex items-center justify-between">
            <div className="flex items-start gap-6">
              <div className="flex-shrink-0 w-16 h-16 rounded-full bg-orange-500/40 border-2 border-orange-400/60 flex items-center justify-center shadow-lg shadow-orange-500/30">
                <ZapIcon className="w-8 h-8 text-orange-300" />
              </div>
              <div className="space-y-3">
                <p className="text-2xl font-bold text-foreground">
                  {accountsWithMultipleBrands} customers = {totalBrandConnections} parallel sales cycles
                </p>
                <p className="text-base text-orange-300 font-medium">
                  Your relationships unlock multiple brand opportunities simultaneously. Same customer. Different products. Multiplied revenue.
                </p>
              </div>
            </div>
            <div className="flex-shrink-0 text-right">
              <p className="text-sm text-muted-foreground uppercase tracking-wider mb-1">Untapped Potential</p>
              <p className="text-4xl font-bold text-orange-400">{untappedOpportunities}</p>
              <p className="text-xs text-muted-foreground mt-1">brand slots available</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-4 gap-6">
          <Card className="bg-gradient-to-br from-card to-card/50 border-border/50 p-8 relative overflow-hidden group hover:border-orange-500/30 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative space-y-3">
              <div className="flex items-center gap-2">
                <BuildingIcon className="w-4 h-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground font-medium">Your Customers</p>
              </div>
              <p className="text-5xl font-bold text-foreground">{totalAccounts}</p>
            </div>
          </Card>
          <Card className="bg-gradient-to-br from-orange-500/15 to-orange-500/5 border-orange-500/40 p-8 relative overflow-hidden shadow-lg shadow-orange-500/20">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent" />
            <div className="relative space-y-3">
              <div className="flex items-center gap-2">
                <ZapIcon className="w-4 h-4 text-orange-400" />
                <p className="text-sm text-orange-300 font-medium">Multi-Brand Leverage</p>
              </div>
              <p className="text-5xl font-bold text-orange-400">{accountsWithMultipleBrands}</p>
            </div>
          </Card>
          <Card className="bg-gradient-to-br from-card to-card/50 border-border/50 p-8 relative overflow-hidden group hover:border-orange-500/30 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative space-y-3">
              <div className="flex items-center gap-2">
                <UsersIcon className="w-4 h-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground font-medium">Active Brand AEs</p>
              </div>
              <p className="text-5xl font-bold text-foreground">{totalBrandConnections}</p>
            </div>
          </Card>
          <Card className="bg-gradient-to-br from-card to-card/50 border-border/50 p-8 relative overflow-hidden group hover:border-orange-500/30 transition-all">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative space-y-3">
              <div className="flex items-center gap-2">
                <TrendingUpIcon className="w-4 h-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground font-medium">Total Pipeline</p>
              </div>
              <p className="text-5xl font-bold text-foreground">{totalRevenue}</p>
            </div>
          </Card>
        </div>
      </div>

      {/* Account-Brand Matrix - Partner's Portfolio View */}
      <div className="max-w-7xl mx-auto">
        <Card className="bg-card/50 border-border/50 overflow-hidden backdrop-blur-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-orange-500/30 bg-gradient-to-r from-orange-500/10 via-orange-500/5 to-transparent">
                  <th className="text-left p-6 text-sm font-bold text-foreground uppercase tracking-wider">Your Customer</th>
                  <th className="text-center p-6 text-sm font-bold text-foreground uppercase tracking-wider">Adobe</th>
                  <th className="text-center p-6 text-sm font-bold text-foreground uppercase tracking-wider">Microsoft</th>
                  <th className="text-center p-6 text-sm font-bold text-foreground uppercase tracking-wider">ServiceNow</th>
                  <th className="text-right p-6 text-sm font-bold text-orange-400 uppercase tracking-wider">Total Value</th>
                </tr>
              </thead>
              <tbody>
                {accountsWithPriority.map((account) => {
                  const activeBrands = account.brands.filter(b => b.ae !== null).length;
                  const isMultiBrand = activeBrands > 1;
                  const isTopPriority = topPriorityIds.includes(account.id);
                  
                  return (
                    <tr
                      key={account.id}
                      className={`border-b border-border/50 transition-all hover:bg-orange-500/5 ${
                        isTopPriority
                          ? "bg-gradient-to-r from-orange-500/20 via-orange-500/10 to-transparent"
                          : isMultiBrand
                          ? "bg-gradient-to-r from-orange-500/15 via-orange-500/8 to-transparent"
                          : ""
                      }`}
                    >
                      {/* Account Info */}
                      <td className="p-6">
                        <div className="flex items-center gap-4">
                          {/* Priority Indicator */}
                          {isTopPriority ? (
                            <div className="flex-shrink-0 relative">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500/40 to-orange-600/40 border-2 border-orange-400/70 flex items-center justify-center shadow-xl shadow-orange-500/50 animate-pulse">
                                <StarIcon className="w-5 h-5 text-orange-300 fill-orange-300" />
                              </div>
                              <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-400 rounded-full border-2 border-background" />
                            </div>
                          ) : isMultiBrand ? (
                            <div className="flex-shrink-0">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500/30 to-orange-600/30 border-2 border-orange-500/50 flex items-center justify-center shadow-lg shadow-orange-500/30">
                                <ZapIcon className="w-5 h-5 text-orange-400" />
                              </div>
                            </div>
                          ) : null}
                          
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <p className="text-base font-bold text-foreground">
                                {account.name}
                              </p>
                              <HyvaraTrustBadge
                                tier={account.trustTier}
                                score={account.trustScore}
                                size="sm"
                                showLabel={false}
                              />
                              {isTopPriority && (
                                <span className="text-[9px] font-bold text-orange-400 uppercase tracking-wider px-1.5 py-0.5 bg-orange-500/20 border border-orange-500/40 rounded">
                                  Start Here
                                </span>
                              )}
                            </div>
                            {/* Justification micro-copy */}
                            <p className="text-[11px] text-orange-300/90 font-medium">
                              {account.justification}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Brand Columns */}
                      {account.brands.map((brand, brandIndex) => {
                        const isRecommendedBrand = account.recommendedBrand?.name === brand.name;
                        
                        return (
                          <td key={brandIndex} className="p-6">
                            {brand.ae ? (
                              <div className={`flex flex-col items-center gap-3 relative ${
                                isRecommendedBrand && isTopPriority ? 'ring-2 ring-orange-400/40 rounded-xl p-3 bg-orange-500/10' : ''
                              }`}>
                                {/* Recommended brand glow effect */}
                                {isRecommendedBrand && isTopPriority && (
                                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-transparent rounded-xl blur-sm" />
                                )}
                                
                                <div className="relative">
                                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-orange-500/30 border-2 ${
                                    isRecommendedBrand && isTopPriority
                                      ? 'border-orange-300/80 shadow-orange-400/50'
                                      : 'border-orange-400/50'
                                  }`}>
                                    {brand.initials}
                                  </div>
                                  {/* Recommended indicator */}
                                  {isRecommendedBrand && isTopPriority && (
                                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-orange-400 rounded-full border-2 border-background flex items-center justify-center">
                                      <StarIcon className="w-2.5 h-2.5 text-background fill-background" />
                                    </div>
                                  )}
                                </div>
                                
                                <div className="text-center space-y-1.5 relative">
                                  <p className="text-xs font-semibold text-foreground">{brand.ae}</p>
                                  <div className="flex items-center justify-center gap-1">
                                    <CheckCircleIcon className="w-3 h-3 text-orange-400" />
                                    <span className="text-[10px] text-orange-400 font-medium">Verified</span>
                                  </div>
                                  <p className="text-xs text-muted-foreground">{brand.stage}</p>
                                  <p className="text-sm font-bold text-foreground">{brand.revenue}</p>
                                  
                                  {/* Partner Leverage Badges */}
                                  {brand.leverage && brand.leverage.length > 0 && (
                                    <div className="flex flex-col items-center gap-1 pt-1">
                                      {brand.leverage.map((lev, levIndex) => (
                                        <div
                                          key={levIndex}
                                          className="px-2 py-0.5 bg-orange-500/20 border border-orange-500/40 rounded text-[9px] font-medium text-orange-300 whitespace-nowrap"
                                        >
                                          {lev}
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            ) : (
                              <div className="flex flex-col items-center gap-2 opacity-30">
                                <div className="w-12 h-12 rounded-full bg-muted/30 border-2 border-dashed border-border flex items-center justify-center">
                                  <AlertCircleIcon className="w-5 h-5 text-muted-foreground" />
                                </div>
                                <p className="text-[10px] text-muted-foreground uppercase tracking-wider">Available</p>
                              </div>
                            )}
                          </td>
                        );
                      })}

                      {/* Total Revenue */}
                      <td className="p-6 text-right">
                        <div className="space-y-1">
                          <p className="text-2xl font-bold text-foreground">{account.totalRevenue}</p>
                          {isMultiBrand && (
                            <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/40 text-[10px] px-2 py-1">
                              {activeBrands} brands active
                            </Badge>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Bottom Impact Statement */}
      <div className="max-w-5xl mx-auto">
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-orange-500/10 to-transparent blur-xl" />
          <div className="relative text-center space-y-6 p-10 bg-gradient-to-r from-transparent via-orange-500/5 to-transparent border-y-2 border-orange-500/30 rounded-2xl">
            <p className="text-2xl text-foreground leading-relaxed">
              <span className="text-orange-400 font-bold text-3xl">This system understands how you make money.</span>
            </p>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Every customer relationship becomes a multi-brand revenue engine. Ownership is explicit. Paths are clear. Action is immediate.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
