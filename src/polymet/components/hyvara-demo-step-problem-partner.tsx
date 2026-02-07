import { useState } from "react";
import {
  AlertCircleIcon,
  BuildingIcon,
  UsersIcon,
  EyeOffIcon,
  HelpCircleIcon,
  ZapIcon,
  TrendingUpIcon,
  ShieldAlertIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type BrandVendor = "adobe" | "microsoft" | "salesforce" | "servicenow";

interface OverlapAccount {
  name: string;
  industry: string;
  employees: string;
  yourRelationship: string;
  revenue: string;
  overlapDetected: boolean;
  brandOwner?: string; // Will be undefined to show the problem
  trustScore?: number;
}

const brandData: Record<BrandVendor, OverlapAccount[]> = {
  adobe: [
    {
      name: "Nike.com",
      industry: "Retail",
      employees: "75,000+",
      yourRelationship: "Active Customer",
      revenue: "$850K ARR",
      overlapDetected: true,
    },
    {
      name: "PGA.org",
      industry: "Sports & Entertainment",
      employees: "1,200+",
      yourRelationship: "Active Customer",
      revenue: "$420K ARR",
      overlapDetected: true,
    },
    {
      name: "Target Corporation",
      industry: "Retail",
      employees: "450,000+",
      yourRelationship: "Active Customer",
      revenue: "$620K ARR",
      overlapDetected: true,
    },
    {
      name: "Best Buy",
      industry: "Retail",
      employees: "100,000+",
      yourRelationship: "Recent Win",
      revenue: "$480K ARR",
      overlapDetected: true,
    },
    {
      name: "Nordstrom",
      industry: "Retail",
      employees: "70,000+",
      yourRelationship: "Active Customer",
      revenue: "$390K ARR",
      overlapDetected: true,
    },
    {
      name: "Foot Locker",
      industry: "Retail",
      employees: "18,000+",
      yourRelationship: "Active Customer",
      revenue: "$195K ARR",
      overlapDetected: true,
    },
  ],
  microsoft: [
    {
      name: "Nike.com",
      industry: "Retail",
      employees: "75,000+",
      yourRelationship: "Active Customer",
      revenue: "$850K ARR",
      overlapDetected: true,
    },
    {
      name: "Starbucks",
      industry: "Food & Beverage",
      employees: "383,000+",
      yourRelationship: "Active Customer",
      revenue: "$720K ARR",
      overlapDetected: true,
    },
    {
      name: "Alaska Airlines",
      industry: "Travel & Hospitality",
      employees: "23,000+",
      yourRelationship: "Active Customer",
      revenue: "$540K ARR",
      overlapDetected: true,
    },
    {
      name: "Costco",
      industry: "Retail",
      employees: "316,000+",
      yourRelationship: "Recent Win",
      revenue: "$680K ARR",
      overlapDetected: true,
    },
  ],
  salesforce: [
    {
      name: "Nike.com",
      industry: "Retail",
      employees: "75,000+",
      yourRelationship: "Active Customer",
      revenue: "$850K ARR",
      overlapDetected: true,
    },
    {
      name: "T-Mobile",
      industry: "Telecommunications",
      employees: "75,000+",
      yourRelationship: "Active Customer",
      revenue: "$920K ARR",
      overlapDetected: true,
    },
    {
      name: "REI",
      industry: "Retail",
      employees: "15,000+",
      yourRelationship: "Active Customer",
      revenue: "$380K ARR",
      overlapDetected: true,
    },
  ],
  servicenow: [
    {
      name: "Nike.com",
      industry: "Retail",
      employees: "75,000+",
      yourRelationship: "Active Customer",
      revenue: "$850K ARR",
      overlapDetected: true,
    },
    {
      name: "Boeing",
      industry: "Aerospace & Defense",
      employees: "171,000+",
      yourRelationship: "Active Customer",
      revenue: "$1.2M ARR",
      overlapDetected: true,
    },
    {
      name: "Amazon",
      industry: "Technology & E-commerce",
      employees: "1,500,000+",
      yourRelationship: "Recent Win",
      revenue: "$2.1M ARR",
      overlapDetected: true,
    },
  ],
};

const brandColors: Record<BrandVendor, { bg: string; border: string; text: string; glow: string }> = {
  adobe: {
    bg: "bg-red-500/10",
    border: "border-red-500/30",
    text: "text-red-400",
    glow: "shadow-[0_0_20px_rgba(239,68,68,0.15)]",
  },
  microsoft: {
    bg: "bg-blue-500/10",
    border: "border-blue-500/30",
    text: "text-blue-400",
    glow: "shadow-[0_0_20px_rgba(59,130,246,0.15)]",
  },
  salesforce: {
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/30",
    text: "text-cyan-400",
    glow: "shadow-[0_0_20px_rgba(6,182,212,0.15)]",
  },
  servicenow: {
    bg: "bg-green-500/10",
    border: "border-green-500/30",
    text: "text-green-400",
    glow: "shadow-[0_0_20px_rgba(34,197,94,0.15)]",
  },
};

export function HyvaraDemoStepProblemPartner() {
  const [selectedBrand, setSelectedBrand] = useState<BrandVendor>("adobe");
  const accounts = brandData[selectedBrand];
  const colors = brandColors[selectedBrand];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-red-500/10 border border-red-500/20 rounded-full">
          <AlertCircleIcon className="w-6 h-6 text-red-400" />
          <span className="text-4xl font-bold text-red-400">The Problem</span>
        </div>
        <h2 className="text-4xl font-bold text-white leading-tight">
          You See Overlap,
          <br />
          <span className="text-orange-400">Not People, Trust, or Opportunity</span>
        </h2>
        <p className="text-lg text-foreground/80 max-w-3xl mx-auto leading-relaxed">
          As a Partner AE at <span className="font-semibold text-foreground">Ensemble</span>, you work across multiple brands.
          You have deep customer relationships. But overlap-only tools don't tell you which Brand AEs own those accounts—or where to invest your time.
        </p>
      </div>

      {/* Multi-Brand Reality */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-foreground">Multi-Brand Reality</h3>
            <p className="text-sm text-muted-foreground mt-1">
              You support customers across Adobe, Microsoft, Salesforce, ServiceNow
            </p>
          </div>
          <Badge variant="outline" className="border-orange-500/30 text-orange-400 bg-orange-500/10 px-4 py-1.5">
            <UsersIcon className="w-3.5 h-3.5 mr-1.5" />
            Partner AE View
          </Badge>
        </div>

        {/* Brand Toggle */}
        <div className="flex items-center gap-3 p-2 bg-slate-900/50 border border-slate-800 rounded-xl w-fit">
          {(["adobe", "microsoft", "salesforce", "servicenow"] as BrandVendor[]).map((brand) => (
            <Button
              key={brand}
              onClick={() => setSelectedBrand(brand)}
              variant={selectedBrand === brand ? "default" : "ghost"}
              className={`
                relative capitalize font-semibold transition-all duration-300
                ${
                  selectedBrand === brand
                    ? `${brandColors[brand].bg} ${brandColors[brand].border} ${brandColors[brand].text} border ${brandColors[brand].glow}`
                    : "text-slate-400 hover:text-slate-300 hover:bg-slate-800/50"
                }
              `}
            >
              {brand}
            </Button>
          ))}
        </div>
      </div>

      {/* Overlap Without Clarity */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-foreground">
              Overlapping Accounts at{" "}
              <span className={`capitalize ${colors.text}`}>{selectedBrand}</span>
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Your CRM shows overlap—but not ownership, trust, or opportunity
            </p>
          </div>
          <Badge variant="outline" className="border-red-500/30 text-red-400 bg-red-500/10 px-4 py-1.5">
            <EyeOffIcon className="w-3.5 h-3.5 mr-1.5" />
            No Visibility
          </Badge>
        </div>

        {/* Account Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {accounts.map((account, index) => (
            <Card
              key={index}
              className={`
                relative bg-slate-900/50 border-slate-800 p-5 space-y-4
                hover:border-slate-700 transition-all duration-300
                ${colors.glow}
              `}
            >
              {/* Account Header */}
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-semibold text-foreground text-base leading-tight">
                      {account.name}
                    </h4>
                    <p className="text-sm font-semibold text-green-400 mt-1">{account.yourRelationship}</p>
                  </div>
                  <Badge variant="outline" className="border-slate-700 text-slate-400 text-xs whitespace-nowrap">
                    {account.revenue}
                  </Badge>
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <BuildingIcon className="w-3 h-3" />
                    <span>{account.industry}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <UsersIcon className="w-3 h-3" />
                    <span>{account.employees}</span>
                  </div>
                </div>
              </div>

              {/* Overlap Status */}
              <div className="pt-3 border-t border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Overlap Detected</span>
                  <Badge variant="outline" className={`${colors.bg} ${colors.border} ${colors.text} text-xs`}>
                    ✓ Yes
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Brand AE Owner</span>
                  <Badge variant="outline" className="border-red-500/30 text-red-400 bg-red-500/10 text-xs">
                    <HelpCircleIcon className="w-3 h-3 mr-1" />
                    Unknown
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Trust Score</span>
                  <Badge variant="outline" className="border-slate-700 text-slate-500 bg-slate-800/30 text-xs">
                    <EyeOffIcon className="w-3 h-3 mr-1" />
                    Hidden
                  </Badge>
                </div>
              </div>

              {/* Missing Context Indicator */}
              <div className="pt-3 border-t border-slate-800">
                <div className="flex items-center gap-2 text-xs text-red-400">
                  <ShieldAlertIcon className="w-3.5 h-3.5" />
                  <span>No ownership or relationship context</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Missing Ownership Signal */}
      <Card className="bg-gradient-to-br from-red-500/10 via-orange-500/5 to-red-500/10 border-red-500/20 p-8">
        <div className="space-y-6">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/20 border border-red-500/30 rounded-full">
              <EyeOffIcon className="w-5 h-5 text-red-400" />
              <span className="text-sm font-semibold text-red-400">Missing Ownership Signal</span>
            </div>
            <h3 className="text-2xl font-bold text-foreground">
              Which Brand AE Owns These Accounts?
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="bg-slate-800/80 border-slate-700 p-5 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-500/20 border border-red-500/30 flex items-center justify-center flex-shrink-0">
                  <HelpCircleIcon className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1.5">No Named Owner</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    You see overlap, but not which Brand AE owns the account. Cold outreach to the wrong person burns trust and wastes time.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="bg-slate-800/80 border-slate-700 p-5 space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-500/20 border border-red-500/30 flex items-center justify-center flex-shrink-0">
                  <TrendingUpIcon className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1.5">No Relationship Density</h4>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    One Brand AE might own 5+ of your accounts. You can't see this pattern, so you miss high-value collaboration opportunities.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </Card>

      {/* Relationship Value Being Wasted */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* What You Have */}
        <Card className="bg-gradient-to-br from-green-500/10 to-emerald-500/5 border-green-500/20 p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-green-500/20 border border-green-500/30 flex items-center justify-center">
              <ZapIcon className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-foreground">What You Have</h4>
              <p className="text-xs text-muted-foreground">Your strongest assets</p>
            </div>
          </div>
          <ul className="space-y-3 text-sm text-foreground/80">
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs text-green-400">✓</span>
              </div>
              <span>
                <strong className="text-foreground">Active customer relationships</strong> across multiple brands
              </span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs text-green-400">✓</span>
              </div>
              <span>
                <strong className="text-foreground">Deep technical expertise</strong> and SME resources
              </span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs text-green-400">✓</span>
              </div>
              <span>
                <strong className="text-foreground">Proven track record</strong> of successful implementations
              </span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs text-green-400">✓</span>
              </div>
              <span>
                <strong className="text-foreground">Presales support capacity</strong> to accelerate deals
              </span>
            </li>
          </ul>
        </Card>

        {/* What's Missing */}
        <Card className="bg-gradient-to-br from-red-500/10 to-orange-500/5 border-red-500/20 p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-red-500/20 border border-red-500/30 flex items-center justify-center">
              <EyeOffIcon className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-slate-900">What's Missing</h4>
              <p className="text-xs text-slate-700">The visibility gap</p>
            </div>
          </div>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs text-red-400">✗</span>
              </div>
              <span className="text-slate-800">
                <strong className="text-slate-900">No way to route value</strong> to the right Brand AE
              </span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs text-red-400">✗</span>
              </div>
              <span className="text-slate-800">
                <strong className="text-slate-900">No trust signal</strong> showing which AEs are partner-friendly
              </span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs text-red-400">✗</span>
              </div>
              <span className="text-slate-800">
                <strong className="text-slate-900">No visibility</strong> into which AE owns multiple accounts
              </span>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-5 h-5 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-xs text-red-400">✗</span>
              </div>
              <span className="text-slate-800">
                <strong className="text-slate-900">No efficient path</strong> to offer presales help
              </span>
            </li>
          </ul>
        </Card>
      </div>

      {/* Presales Friction */}
      <Card className="bg-gradient-to-br from-orange-500/10 via-red-500/5 to-orange-500/10 border-orange-500/20 p-8">
        <div className="flex items-start gap-5">
          <div className="w-14 h-14 rounded-xl bg-orange-500/20 border border-orange-500/30 flex items-center justify-center flex-shrink-0">
            <ZapIcon className="w-7 h-7 text-orange-400" />
          </div>
          <div className="space-y-4 flex-1">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                Presales Help Exists—But There's No Trusted Path to Offer It
              </h3>
              <p className="text-slate-800 leading-relaxed">
                Your SMEs could help Brand AEs with early discovery, technical validation, and proof-of-concept work.
                Brand AEs struggle to find internal SE resources. But without knowing who owns which accounts or who's open to collaboration, you can't efficiently offer support where it will convert fastest.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center flex-shrink-0">
                  <AlertCircleIcon className="w-4 h-4 text-orange-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 mb-1">Brand AEs Need Help</p>
                  <p className="text-xs text-slate-700">
                    Internal SEs are overbooked. Early-stage deals need technical validation.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center flex-shrink-0">
                  <AlertCircleIcon className="w-4 h-4 text-orange-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 mb-1">You Can't Reach Them</p>
                  <p className="text-xs text-slate-700">
                    No visibility into who needs help, who's open to it, or where it will convert.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Bottom Line */}
      <Card className="bg-gradient-to-br from-orange-500 via-orange-600 to-orange-500 border-orange-600 p-8 shadow-[0_0_40px_rgba(249,115,22,0.3)]">
        <div className="flex items-start gap-5">
          <div className="w-14 h-14 rounded-xl bg-red-500 border-2 border-red-600 flex items-center justify-center flex-shrink-0">
            <AlertCircleIcon className="w-7 h-7 text-white" />
          </div>
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-slate-950">
              Your Strongest Relationships Are Invisible to the People Who Need Them
            </h3>
            <p className="text-lg text-slate-950/90 leading-relaxed">
              You have valuable customer relationships across Adobe, Microsoft, Salesforce, and ServiceNow.
              You have SME resources ready to help. But overlap-only tools don't show you which Brand AEs own those accounts, where relationship density exists, or who's worth engaging.
            </p>
            <div className="pt-3 border-t border-slate-950/20">
              <p className="text-sm text-slate-950/80 italic">
                <strong className="text-slate-950 font-bold">Existing tools show overlap.</strong> They don't show ownership, trust signals, relationship density, or where your presales investment will convert fastest.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}