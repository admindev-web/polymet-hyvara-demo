import {
  CheckCircleIcon,
  UnlockIcon,
  ZapIcon,
} from "lucide-react";
import { HyvaraTrustBadge } from "@/polymet/components/hyvara-trust-badge";

// Partner Leverage types - what the Partner offers to accelerate Brand AE deals
type PartnerLeverage = "SME Ready" | "Customer Reference" | "MSA Active" | "Previously Delivered" | "Engineering Partner" | "Fast-Track Legal";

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

// Add justification to accounts
const accountsWithPriority = partnerAccounts.map(acc => ({
  ...acc,
  justification: getAccountJustification(acc),
}));

export function HyvaraDemoStepOwnership() {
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

  return (
    <div className="space-y-10">
      {/* Header - Recognition Moment */}
      <div className="text-center space-y-5">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-2xl shadow-orange-500/50 animate-pulse">
            <ZapIcon className="w-10 h-10 text-white" />
          </div>
        </div>
        <h2 className="text-5xl font-bold text-white tracking-tight">
          One relationship. Multiple brands.
        </h2>
        <p className="text-2xl text-orange-400 font-bold">
          $7.98M across 5 customers you already know.
        </p>
      </div>

      {/* Leverage Banner - Compact */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-950/70 via-orange-900/50 to-orange-950/70 border-2 border-orange-500/50 p-8 shadow-2xl shadow-orange-500/30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(251,146,60,0.15),transparent_70%)]" />
        <div className="relative flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center shadow-xl shadow-orange-500/60">
              <ZapIcon className="w-9 h-9 text-white" />
            </div>
            <div>
              <p className="text-3xl font-bold text-white mb-2">
                {accountsWithMultipleBrands} customers = {totalBrandConnections} parallel sales cycles
              </p>
              <p className="text-base text-orange-200/90 font-medium">
                Your relationships unlock multiple brand opportunities simultaneously. Same customer. Different products. Multiplied revenue.
              </p>
            </div>
          </div>
          <div className="text-right bg-orange-950/60 border border-orange-500/40 rounded-xl px-8 py-6">
            <p className="text-xs text-orange-300 uppercase tracking-widest font-bold mb-2">
              Untapped Potential
            </p>
            <p className="text-6xl font-bold text-orange-400 leading-none">{untappedOpportunities}</p>
            <p className="text-sm text-orange-300/80 mt-2 font-medium">brand slots available</p>
          </div>
        </div>
      </div>

      {/* Account × Brand Matrix - Command Surface */}
      <div className="bg-gradient-to-b from-slate-900/50 to-slate-950/50 border-2 border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-slate-700 bg-slate-900/80">
                <th className="text-left p-6 text-sm uppercase tracking-widest font-bold text-slate-400">
                  Your Customer
                </th>
                <th className="text-center p-6 text-sm uppercase tracking-widest font-bold text-slate-300">
                  Adobe
                </th>
                <th className="text-center p-6 text-sm uppercase tracking-widest font-bold text-slate-300">
                  Microsoft
                </th>
                <th className="text-center p-6 text-sm uppercase tracking-widest font-bold text-slate-300">
                  ServiceNow
                </th>
                <th className="text-right p-6 text-sm uppercase tracking-widest font-bold text-orange-400">
                  Total Value
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
                {accountsWithPriority.map((account) => {
                  const activeBrands = account.brands.filter(b => b.ae !== null).length;
                  const isMultiBrand = activeBrands > 1;
                  
                  return (
                    <tr
                      key={account.id}
                      className={`border-b border-slate-800/50 transition-all group ${
                        isMultiBrand
                          ? "bg-gradient-to-r from-orange-500/15 via-orange-500/8 to-transparent hover:from-orange-500/20 hover:via-orange-500/12"
                          : "hover:bg-slate-800/30"
                      }`}
                    >
                      {/* Account Info */}
                      <td className="p-6">
                        <div className="flex items-center gap-4">
                          {/* Multi-Brand Lightning Indicator */}
                          {isMultiBrand && (
                            <div className="flex-shrink-0 relative">
                              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500/40 to-orange-600/50 border-2 border-orange-400/70 flex items-center justify-center shadow-xl shadow-orange-500/50">
                                <ZapIcon className="w-6 h-6 text-orange-300" />
                              </div>
                              <div className="absolute -top-1 -right-1 w-4 h-4 bg-orange-400 rounded-full border-2 border-slate-950 flex items-center justify-center">
                                <span className="text-[10px] font-bold text-slate-950">{activeBrands}</span>
                              </div>
                            </div>
                          )}
                          
                          <div className="space-y-1.5">
                            <div className="flex items-center gap-3">
                              <p className="text-lg font-bold text-white">
                                {account.name}
                              </p>
                              <HyvaraTrustBadge
                                tier={account.trustTier}
                                score={account.trustScore}
                                size="sm"
                                showLabel={false}
                              />
                            </div>
                            {/* Justification - Why This Matters */}
                            <p className="text-xs text-orange-300/90 font-semibold">
                              {account.justification}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Brand Columns */}
                      {account.brands.map((brand, brandIndex) => {
                        return (
                          <td key={brandIndex} className="p-6">
                            {brand.ae ? (
                              <div className="flex flex-col items-center gap-3 relative">
                                {/* Brand AE Avatar */}
                                <div className="relative">
                                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold text-base shadow-xl shadow-orange-500/40 border-2 border-orange-400/60">
                                    {brand.initials}
                                  </div>
                                  {/* Active indicator */}
                                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-slate-950 flex items-center justify-center">
                                    <CheckCircleIcon className="w-3 h-3 text-slate-950" />
                                  </div>
                                </div>
                                
                                <div className="text-center space-y-2 relative">
                                  <p className="text-sm font-bold text-white">{brand.ae}</p>
                                  <p className="text-xs text-slate-400 font-medium">{brand.stage}</p>
                                  <p className="text-lg font-bold text-orange-400">{brand.revenue}</p>
                                  
                                  {/* Partner Leverage Badges */}
                                  {brand.leverage && brand.leverage.length > 0 && (
                                    <div className="flex flex-col items-center gap-1.5 pt-2">
                                      {brand.leverage.map((lev, levIndex) => (
                                        <div
                                          key={levIndex}
                                          className="px-2.5 py-1 bg-orange-500/25 border border-orange-500/50 rounded text-[10px] font-bold text-orange-300 whitespace-nowrap shadow-sm"
                                        >
                                          {lev}
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            ) : (
                              <div className="flex flex-col items-center gap-3 opacity-40 group-hover:opacity-60 transition-opacity">
                                <div className="w-14 h-14 rounded-full bg-slate-800/50 border-2 border-dashed border-slate-700 flex items-center justify-center">
                                  <UnlockIcon className="w-6 h-6 text-slate-600" />
                                </div>
                                <p className="text-xs text-slate-600 uppercase tracking-wider font-bold">Available</p>
                              </div>
                            )}
                          </td>
                        );
                      })}

                      {/* Total Value */}
                      <td className="p-6 text-right">
                        <div className={`inline-block px-6 py-4 rounded-xl ${
                          isMultiBrand
                            ? 'bg-gradient-to-br from-orange-500/30 to-orange-600/20 border-2 border-orange-500/50 shadow-lg shadow-orange-500/30'
                            : 'bg-slate-800/50 border border-slate-700'
                        }`}>
                          <p className={`text-2xl font-bold ${
                            isMultiBrand ? 'text-orange-300' : 'text-slate-300'
                          }`}>
                            {account.totalRevenue}
                          </p>
                          {isMultiBrand && (
                            <p className="text-xs text-orange-400/80 mt-1 font-semibold">
                              {activeBrands} parallel cycles
                            </p>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Bottom Reinforcement - Confident, Short */}
      <div className="text-center pt-6">
        <p className="text-xl text-orange-400 font-bold tracking-wide">
          This system understands how you make money.
        </p>
      </div>
    </div>
  );
}
