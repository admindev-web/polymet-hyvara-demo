import { useState } from "react";
import {
  SparklesIcon,
  CheckCircleIcon,
  UnlockIcon,
  FilterIcon,
  ShieldCheckIcon,
  AwardIcon,
  TrendingUpIcon,
  FileCheckIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HyvaraTrustBadge } from "@/polymet/components/hyvara-trust-badge";

// Deal Readiness types
type DealReadiness = "Customer Reference" | "Cert Verified" | "Compliance Ready";

// Mock data - Partner's customers with multi-brand trust + readiness
// NDA is at PARTNER level - if we have NDA with Nike, it covers all brands
const partnerAccountsTrust = [
  {
    id: "1",
    name: "Nike",
    industry: "Retail",
    hasNDA: true, // Partner-level NDA
    hasMSA: false, // Partner-level MSA
    projectsDelivered: 2, // Number of projects delivered to this account
    brands: [
      {
        name: "Adobe",
        ae: "Sarah Mitchell",
        initials: "SM",
        trustScore: 94,
        trustTier: "high" as const,
        readiness: ["Customer Reference"] as DealReadiness[],
        previouslyWorkedWith: true, // YOU have worked with Sarah before
        whyTrust: "8-year relationship + proven delivery track record",
      },
      {
        name: "Microsoft",
        ae: "James Rivera",
        initials: "JR",
        trustScore: 91,
        trustTier: "high" as const,
        readiness: ["Cert Verified"] as DealReadiness[],
        previouslyWorkedWith: false, // No prior relationship
        whyTrust: "Certified team ready to engage",
      },
      {
        name: "ServiceNow",
        ae: null,
        initials: null,
        trustScore: null,
        trustTier: null,
        readiness: [] as DealReadiness[],
        previouslyWorkedWith: false,
        whyTrust: null,
      },
    ],
  },
  {
    id: "2",
    name: "JPMorgan Chase",
    industry: "Financial Services",
    hasNDA: true, // Partner-level NDA
    hasMSA: true, // Partner-level MSA
    projectsDelivered: 5, // Number of projects delivered to this account
    brands: [
      {
        name: "Adobe",
        ae: "Michael Chang",
        initials: "MC",
        trustScore: 96,
        trustTier: "high" as const,
        readiness: ["Compliance Ready"] as DealReadiness[],
        previouslyWorkedWith: true, // YOU have worked with Michael before
        whyTrust: "C-suite access + compliance-ready for financial sector",
      },
      {
        name: "Microsoft",
        ae: "Lisa Anderson",
        initials: "LA",
        trustScore: 93,
        trustTier: "high" as const,
        readiness: ["Cert Verified"] as DealReadiness[],
        previouslyWorkedWith: false,
        whyTrust: "Engineering partnership + certified specialists",
      },
      {
        name: "ServiceNow",
        ae: "David Kim",
        initials: "DK",
        trustScore: 89,
        trustTier: "high" as const,
        readiness: ["Customer Reference"] as DealReadiness[],
        previouslyWorkedWith: false,
        whyTrust: "Referenceable customer",
      },
    ],
  },
  {
    id: "3",
    name: "Walmart",
    industry: "Retail",
    hasNDA: true, // Partner-level NDA
    hasMSA: true, // Partner-level MSA
    projectsDelivered: 3, // Number of projects delivered to this account
    brands: [
      {
        name: "Adobe",
        ae: "Emily Rodriguez",
        initials: "ER",
        trustScore: 92,
        trustTier: "high" as const,
        readiness: ["Customer Reference"] as DealReadiness[],
        previouslyWorkedWith: true, // YOU have worked with Emily before
        whyTrust: "Executive access + willing to be a reference",
      },
      {
        name: "Microsoft",
        ae: "Chris Thompson",
        initials: "CT",
        trustScore: 88,
        trustTier: "high" as const,
        readiness: [] as DealReadiness[],
        previouslyWorkedWith: true, // YOU have worked with Chris before
        whyTrust: "Proven delivery track record",
      },
      {
        name: "ServiceNow",
        ae: null,
        initials: null,
        trustScore: null,
        trustTier: null,
        readiness: [] as DealReadiness[],
        previouslyWorkedWith: false,
        whyTrust: null,
      },
    ],
  },
  {
    id: "4",
    name: "Boeing",
    industry: "Manufacturing",
    hasNDA: false, // No NDA yet
    hasMSA: false, // No MSA yet
    projectsDelivered: 0, // No projects delivered yet
    brands: [
      {
        name: "Adobe",
        ae: "Nina Patel",
        initials: "NP",
        trustScore: 86,
        trustTier: "high" as const,
        readiness: ["Cert Verified"] as DealReadiness[],
        previouslyWorkedWith: false,
        whyTrust: "Certified team + manufacturing vertical expertise",
      },
      {
        name: "Microsoft",
        ae: null,
        initials: null,
        trustScore: null,
        trustTier: null,
        readiness: [] as DealReadiness[],
        previouslyWorkedWith: false,
        whyTrust: null,
      },
      {
        name: "ServiceNow",
        ae: null,
        initials: null,
        trustScore: null,
        trustTier: null,
        readiness: [] as DealReadiness[],
        previouslyWorkedWith: false,
        whyTrust: null,
      },
    ],
  },
  {
    id: "5",
    name: "Pfizer",
    industry: "Healthcare",
    hasNDA: false, // No NDA yet
    hasMSA: false, // No MSA yet
    projectsDelivered: 0, // No projects delivered yet
    brands: [
      {
        name: "Adobe",
        ae: null,
        initials: null,
        trustScore: null,
        trustTier: null,
        readiness: [] as DealReadiness[],
        previouslyWorkedWith: false,
        whyTrust: null,
      },
      {
        name: "Microsoft",
        ae: "Rachel Green",
        initials: "RG",
        trustScore: 87,
        trustTier: "high" as const,
        readiness: ["Compliance Ready"] as DealReadiness[],
        previouslyWorkedWith: true, // YOU have worked with Rachel before
        whyTrust: "Healthcare compliance + past successful delivery",
      },
      {
        name: "ServiceNow",
        ae: "Tom Bradley",
        initials: "TB",
        trustScore: 90,
        trustTier: "high" as const,
        readiness: ["Cert Verified"] as DealReadiness[],
        previouslyWorkedWith: false,
        whyTrust: "Certified healthcare specialists",
      },
    ],
  },
];

type BrandScope = "All Brands" | "Adobe" | "Microsoft" | "ServiceNow";

export function HyvaraTrustStepPartner() {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);
  const [brandScope, setBrandScope] = useState<BrandScope>("All Brands");

  const totalActiveBrands = partnerAccountsTrust.reduce(
    (sum, acc) => sum + acc.brands.filter(b => b.ae !== null).length,
    0
  );

  // Calculate active connections based on brand scope
  const getActiveConnections = () => {
    if (brandScope === "All Brands") {
      return totalActiveBrands;
    }
    return partnerAccountsTrust.reduce(
      (sum, acc) => {
        const brand = acc.brands.find(b => b.name === brandScope);
        return sum + (brand?.ae ? 1 : 0);
      },
      0
    );
  };

  const activeConnections = getActiveConnections();
  const allBrands = ["Adobe", "Microsoft", "ServiceNow"];
  
  // Check if a brand is in focus
  const isBrandInFocus = (brandName: string) => {
    if (brandScope === "All Brands") return true;
    return brandName === brandScope;
  };

  const toggleFilter = (filter: string) => {
    setActiveFilters(prev =>
      prev.includes(filter)
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  // Check if a customer row matches active filters
  const customerMatchesFilters = (account: typeof partnerAccountsTrust[0]) => {
    // If no filters active, all customers match
    if (activeFilters.length === 0) return true;

    // "Previously Delivered" is CUSTOMER-level only
    if (activeFilters.includes("Previously Delivered")) {
      // Customer must have delivered projects
      if (account.projectsDelivered === 0) return false;
    }

    // Other filters require at least one active brand cell to match
    const otherFilters = activeFilters.filter(f => f !== "Previously Delivered");
    if (otherFilters.length === 0) return true; // Only "Previously Delivered" was active

    // Check if ANY brand cell matches the other filters
    const hasMatchingBrand = account.brands.some(brand => {
      // Skip "Available" cells
      if (!brand.ae || !brand.trustScore) return false;

      const checks = {
        "High Trust": brand.trustScore >= 90,
        "Has NDA": account.hasNDA,
        "Has MSA": account.hasMSA,
        "Has References": brand.readiness.includes("Customer Reference"),
      };

      // Brand matches if ALL active filters (except "Previously Delivered") pass
      return otherFilters.every(filter => checks[filter as keyof typeof checks]);
    });

    return hasMatchingBrand;
  };

  // Check if a cell matches active filters (for individual cell styling)
  const cellMatchesFilters = (brand: typeof partnerAccountsTrust[0]['brands'][0], account: typeof partnerAccountsTrust[0]) => {
    // If no filters active, all cells match
    if (activeFilters.length === 0) return true;
    
    // If cell is "Available" (no AE), it never matches filters
    if (!brand.ae || !brand.trustScore) return false;

    // "Previously Delivered" is customer-level, so ignore it for cell-level checks
    const cellLevelFilters = activeFilters.filter(f => f !== "Previously Delivered");
    if (cellLevelFilters.length === 0) return true; // Only customer-level filter active

    // Check each active cell-level filter
    const checks = {
      "High Trust": brand.trustScore >= 90,
      "Has NDA": account.hasNDA,
      "Has MSA": account.hasMSA,
      "Has References": brand.readiness.includes("Customer Reference"),
    };

    // Cell matches if ALL active cell-level filters pass
    return cellLevelFilters.every(filter => checks[filter as keyof typeof checks]);
  };

  return (
    <div className="space-y-10">
      {/* Header - Recognition Moment */}
      <div className="text-center space-y-5">
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-2xl shadow-orange-500/50 animate-pulse">
            <SparklesIcon className="w-10 h-10 text-white" />
          </div>
        </div>
        <h2 className="text-5xl font-bold text-white tracking-tight">
          Trust + Deal Readiness
        </h2>
        <p className="text-2xl text-orange-400 font-bold">
          {brandScope === "All Brands" 
            ? "Beyond overlap: See who's ready to close deals."
            : `Brand scoped view: ${brandScope}`
          }
        </p>
        <p className="text-lg text-slate-400 max-w-3xl mx-auto">
          Overlap shows potential. Trust + readiness signals show who can actually execute.
        </p>
      </div>

      {/* Trust Dimensions Banner */}
      <Card className="bg-gradient-to-br from-orange-500/5 to-orange-600/5 border-orange-500/20 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-white mb-1">
              4 Trust Dimensions Analyzed
            </h3>
            <p className="text-sm text-slate-400">
              Track Record • Profile Match • Engagement • Verification
            </p>
          </div>
          <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
            {activeConnections} Active Connections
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

      {/* Filter Bar with Brand Scope */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4 p-4 bg-slate-900/50 border border-slate-800 rounded-xl">
        {/* Brand Scope Segmented Control */}
        <div className="flex items-center gap-3">
          <span className="text-sm font-semibold text-white whitespace-nowrap">Brand Scope:</span>
          <div className="inline-flex bg-slate-800/80 border border-slate-700 rounded-lg p-1">
            {(["All Brands", "Adobe", "Microsoft", "ServiceNow"] as BrandScope[]).map((scope) => (
              <button
                key={scope}
                onClick={() => setBrandScope(scope)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all ${
                  brandScope === scope
                    ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-700/50"
                }`}
              >
                {scope}
              </button>
            ))}
          </div>
          {brandScope !== "All Brands" && (
            <span className="text-xs text-slate-500 font-medium">
              Focused on {brandScope}
            </span>
          )}
        </div>

        {/* Quick Filters */}
        <div className="flex items-center gap-3 flex-1">
          <div className="flex items-center gap-2">
            <FilterIcon className="w-5 h-5 text-orange-400" />
            <span className="text-sm font-semibold text-white">Quick Filters:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {["High Trust", "Has NDA", "Has MSA", "Has References", "Previously Delivered"].map((filter) => (
              <Button
                key={filter}
                variant="outline"
                size="sm"
                onClick={() => toggleFilter(filter)}
                className={
                  activeFilters.includes(filter)
                    ? "bg-orange-500/20 border-orange-500/50 text-orange-300 hover:bg-orange-500/30"
                    : "bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700"
                }
              >
                {filter}
              </Button>
            ))}
          </div>
        </div>
      </div>

      {/* Account × Brand Trust Matrix */}
      <div className="bg-gradient-to-b from-slate-900/50 to-slate-950/50 border-2 border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-slate-700 bg-slate-900/80">
                <th className="text-left p-6 text-sm uppercase tracking-widest font-bold text-slate-400">
                  Your Customer
                </th>
                {allBrands.map((brand) => {
                  const isInFocus = isBrandInFocus(brand);
                  return (
                    <th 
                      key={brand} 
                      className={`text-center p-6 text-sm uppercase tracking-widest font-bold transition-all ${
                        isInFocus 
                          ? "text-slate-300 shadow-[0_0_20px_rgba(249,115,22,0.3)] border-l-2 border-r-2 border-t-2 border-orange-500/40" 
                          : "text-slate-600 opacity-30"
                      }`}
                    >
                      {brand}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/50">
              {partnerAccountsTrust.map((account) => {
                const activeBrands = account.brands.filter(b => b.ae !== null).length;
                const isMultiBrand = activeBrands > 1;
                const customerMatches = customerMatchesFilters(account);

                // If customer doesn't match filters, hide the entire row
                if (!customerMatches) return null;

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
                      <div className="space-y-2.5">
                        <p className="text-lg font-bold text-white">
                          {account.name}
                        </p>
                        <p className="text-xs text-slate-400">
                          {account.industry} • {activeBrands} brand{activeBrands !== 1 ? 's' : ''} active
                        </p>
                        
                        {/* Partner-Account Level Indicators */}
                        <div className="flex flex-wrap gap-2">
                          {account.hasNDA && (
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-green-500/20 border border-green-500/40 rounded text-[10px] font-bold text-green-300">
                              <ShieldCheckIcon className="w-3 h-3" />
                              NDA Active
                            </div>
                          )}
                          {account.hasMSA && (
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-blue-500/20 border border-blue-500/40 rounded text-[10px] font-bold text-blue-300">
                              <FileCheckIcon className="w-3 h-3" />
                              MSA Active
                            </div>
                          )}
                          {account.projectsDelivered > 0 && (
                            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-orange-500/20 border border-orange-500/40 rounded text-[10px] font-bold text-orange-300">
                              <AwardIcon className="w-3 h-3" />
                              {account.projectsDelivered} Project{account.projectsDelivered !== 1 ? 's' : ''} Delivered
                            </div>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Brand Columns */}
                    {account.brands.map((brand, brandIndex) => {
                      const isInFocus = isBrandInFocus(brand.name);
                      const matchesFilters = cellMatchesFilters(brand, account);
                      const isAvailable = !brand.ae;
                      
                      // Determine cell opacity and styling
                      let cellOpacity = "opacity-100";
                      let cellFilter = "";
                      
                      if (!isInFocus) {
                        // Brand not in focus - always dimmed
                        cellOpacity = "opacity-30";
                      } else if (isAvailable) {
                        // Available cells always muted
                        cellOpacity = "opacity-40";
                      } else if (activeFilters.length > 0 && !matchesFilters) {
                        // Has active filters but doesn't match - mute with grayscale
                        cellOpacity = "opacity-35";
                        cellFilter = "grayscale";
                      }
                      
                      return (
                        <td 
                          key={brandIndex} 
                          className={`p-6 transition-all ${
                            isInFocus 
                              ? "shadow-[0_0_15px_rgba(249,115,22,0.15)] border-l-2 border-r-2 border-orange-500/30" 
                              : "opacity-30 pointer-events-none"
                          }`}
                        >
                        {brand.ae ? (
                          <div className={`flex flex-col items-center gap-3 transition-all duration-300 ${cellOpacity} ${cellFilter}`}>
                            {/* Brand AE Avatar */}
                            <div className="relative">
                              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold text-base shadow-xl shadow-orange-500/40 border-2 border-orange-400/60">
                                {brand.initials}
                              </div>
                              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-slate-950 flex items-center justify-center">
                                <CheckCircleIcon className="w-3 h-3 text-slate-950" />
                              </div>
                            </div>

                            <div className="text-center space-y-2">
                              <p className="text-sm font-bold text-white">{brand.ae}</p>

                              {/* Trust Score */}
                              {brand.trustScore && brand.trustTier && (
                                <HyvaraTrustBadge
                                  tier={brand.trustTier}
                                  score={brand.trustScore}
                                  size="md"
                                  showLabel={true}
                                />
                              )}

                              {/* Why Trust */}
                              {brand.whyTrust && (
                                <p className="text-xs text-orange-300/90 font-medium max-w-[200px]">
                                  {brand.whyTrust}
                                </p>
                              )}

                              {/* Previously Worked With - Relationship History */}
                              {brand.previouslyWorkedWith && (
                                <div className="px-3 py-1.5 bg-green-500/20 border border-green-500/40 rounded text-[10px] font-bold text-green-300 shadow-sm">
                                  Previously worked with {brand.ae}
                                </div>
                              )}

                              {/* Deal Readiness Chips - Rep Level Only */}
                              {brand.readiness && brand.readiness.length > 0 && (
                                <div className="flex flex-col items-center gap-1.5 pt-1">
                                  {brand.readiness.slice(0, 3).map((ready, readyIndex) => (
                                    <div
                                      key={readyIndex}
                                      className="px-2.5 py-1 bg-blue-500/20 border border-blue-500/40 rounded text-[10px] font-bold text-blue-300 whitespace-nowrap shadow-sm"
                                    >
                                      {ready}
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        ) : (
                          <div className={`flex flex-col items-center gap-3 transition-all duration-300 ${cellOpacity}`}>
                            <div className="w-14 h-14 rounded-full bg-slate-800/50 border-2 border-dashed border-slate-700 flex items-center justify-center">
                              <UnlockIcon className="w-6 h-6 text-slate-600" />
                            </div>
                            <div className="text-center space-y-1">
                              <p className="text-xs text-slate-600 uppercase tracking-wider font-bold">Available</p>
                              <p className="text-[10px] text-slate-700">No owner / No trust data</p>
                            </div>
                          </div>
                        )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Bottom Insight */}
      <div className="text-center pt-6">
        <p className="text-xl text-orange-400 font-bold tracking-wide">
          Overlap is the start. Trust tells you who to bet on.
        </p>
      </div>
    </div>
  );
}