import {
  CheckCircleIcon,
  UnlockIcon,
  UsersIcon,
  ZapIcon,
  BuildingIcon,
  TrendingUpIcon,
  AlertCircleIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { HyvaraTrustBadge } from "@/polymet/components/hyvara-trust-badge";

// Mock data for partner-owned accounts with multi-brand overlaps
const partnerAccounts = [
  {
    id: "1",
    name: "GlobalRetail Corp",
    industry: "Retail",
    region: "North America",
    employees: "5,000+",
    trustScore: 87,
    trustTier: "high" as const,
    brandAEs: [
      { name: "Sarah Mitchell", initials: "SM", brand: "Adobe" },
      { name: "James Wilson", initials: "JW", brand: "Salesforce" },
    ],
    revenue: "$450K",
    stage: "Discovery",
  },
  {
    id: "2",
    name: "TechVentures Inc",
    industry: "Technology",
    region: "North America",
    employees: "2,500+",
    trustScore: 72,
    trustTier: "medium" as const,
    brandAEs: [
      { name: "Emily Rodriguez", initials: "ER", brand: "Microsoft" },
    ],
    revenue: "$280K",
    stage: "Qualification",
  },
  {
    id: "3",
    name: "FinanceHub Solutions",
    industry: "Financial Services",
    region: "Europe",
    employees: "8,000+",
    trustScore: 91,
    trustTier: "high" as const,
    brandAEs: [
      { name: "Michael Chang", initials: "MC", brand: "Oracle" },
      { name: "Lisa Anderson", initials: "LA", brand: "SAP" },
      { name: "David Kim", initials: "DK", brand: "Adobe" },
    ],
    revenue: "$720K",
    stage: "Proposal",
  },
  {
    id: "4",
    name: "HealthCare Dynamics",
    industry: "Healthcare",
    region: "North America",
    employees: "12,000+",
    trustScore: 68,
    trustTier: "medium" as const,
    brandAEs: [
      { name: "Rachel Green", initials: "RG", brand: "Salesforce" },
    ],
    revenue: "$520K",
    stage: "Negotiation",
  },
  {
    id: "5",
    name: "Manufacturing Pro",
    industry: "Manufacturing",
    region: "Asia Pacific",
    employees: "3,500+",
    trustScore: 79,
    trustTier: "medium" as const,
    brandAEs: [
      { name: "Tom Bradley", initials: "TB", brand: "Adobe" },
      { name: "Nina Patel", initials: "NP", brand: "Microsoft" },
    ],
    revenue: "$340K",
    stage: "Discovery",
  },
];

const totalAccounts = partnerAccounts.length;
const accountsWithMultipleBrands = partnerAccounts.filter(
  (acc) => acc.brandAEs.length > 1
).length;
const totalRevenue = "$2.31M";
const totalBrandConnections = partnerAccounts.reduce(
  (sum, acc) => sum + acc.brandAEs.length,
  0
);

export function HyvaraDemoStepOwnership() {
  return (
    <div className="space-y-8">
      {/* Headline - Lock Opening Moment */}
      <div className="text-center space-y-6 relative">
        {/* Dramatic spotlight glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <div className="w-[800px] h-[300px] bg-orange-500/12 blur-[120px] rounded-full" />
        </div>
        
        {/* Unlock Icon Badge */}
        <div className="relative flex justify-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-orange-500/20 to-orange-600/20 border border-orange-500/30 shadow-lg shadow-orange-500/20">
            <UnlockIcon className="w-8 h-8 text-orange-400" />
          </div>
        </div>

        <div className="relative space-y-4">
          <h2 className="text-5xl font-bold text-foreground tracking-tight">
            Overlap becomes leverage.
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real names. Real trust. Real access. Act immediately.
          </p>
        </div>
      </div>

      {/* Hidden Leverage Alert Banner */}
      <div className="max-w-6xl mx-auto">
        <div className="relative bg-gradient-to-r from-orange-500/20 via-amber-500/15 to-orange-500/20 border-2 border-orange-500/50 rounded-xl p-6 shadow-2xl shadow-orange-500/30">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-transparent to-orange-500/10 pointer-events-none" />
          <div className="relative flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-orange-500/30 flex items-center justify-center">
              <ZapIcon className="w-6 h-6 text-orange-400" />
            </div>
            <div className="flex-1 space-y-2">
              <p className="text-lg font-bold text-foreground">
                Hidden Leverage Revealed: {accountsWithMultipleBrands} of {totalAccounts} accounts have multiple Brand AEs targeting them
              </p>
              <p className="text-sm text-muted-foreground">
                You have {totalBrandConnections} verified Brand AE connections across your portfolio. Each overlap is a warm path to accelerate deals.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-4 gap-4">
          <Card className="bg-card border-border p-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Total Accounts</p>
              <p className="text-3xl font-bold text-foreground">{totalAccounts}</p>
            </div>
          </Card>
          <Card className="bg-card border-border p-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Multi-Brand Overlaps</p>
              <p className="text-3xl font-bold text-orange-400">{accountsWithMultipleBrands}</p>
            </div>
          </Card>
          <Card className="bg-card border-border p-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Brand Connections</p>
              <p className="text-3xl font-bold text-foreground">{totalBrandConnections}</p>
            </div>
          </Card>
          <Card className="bg-card border-border p-6">
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Pipeline Value</p>
              <p className="text-3xl font-bold text-foreground">{totalRevenue}</p>
            </div>
          </Card>
        </div>
      </div>

      {/* Account Table - Dashboard View */}
      <div className="max-w-6xl mx-auto">
        <Card className="bg-card border-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left p-4 text-sm font-semibold text-muted-foreground">Account</th>
                  <th className="text-left p-4 text-sm font-semibold text-muted-foreground">Trust</th>
                  <th className="text-left p-4 text-sm font-semibold text-muted-foreground">Brand AEs Targeting</th>
                  <th className="text-left p-4 text-sm font-semibold text-muted-foreground">Stage</th>
                  <th className="text-right p-4 text-sm font-semibold text-muted-foreground">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {partnerAccounts.map((account, index) => (
                  <tr
                    key={account.id}
                    className={`border-b border-border transition-colors hover:bg-muted/20 ${
                      account.brandAEs.length > 1
                        ? "bg-gradient-to-r from-orange-500/10 via-orange-500/5 to-transparent"
                        : ""
                    }`}
                  >
                    {/* Account Info */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        {account.brandAEs.length > 1 && (
                          <div className="flex-shrink-0">
                            <div className="w-8 h-8 rounded-full bg-orange-500/20 border border-orange-500/40 flex items-center justify-center">
                              <ZapIcon className="w-4 h-4 text-orange-400" />
                            </div>
                          </div>
                        )}
                        <div>
                          <p className="text-sm font-semibold text-foreground">
                            {account.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {account.industry} • {account.region} • {account.employees} employees
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Trust Score */}
                    <td className="p-4">
                      <HyvaraTrustBadge
                        tier={account.trustTier}
                        score={account.trustScore}
                        size="sm"
                        showLabel={false}
                      />
                    </td>

                    {/* Brand AEs */}
                    <td className="p-4">
                      <div className="space-y-2">
                        {account.brandAEs.map((ae, aeIndex) => (
                          <div
                            key={aeIndex}
                            className="flex items-center gap-2 p-2 bg-gradient-to-r from-orange-500/15 via-orange-500/10 to-transparent border border-orange-500/30 rounded-lg"
                          >
                            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold text-xs shadow-sm">
                              {ae.initials}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-medium text-foreground truncate">
                                {ae.name}
                              </p>
                              <p className="text-[10px] text-orange-400">{ae.brand}</p>
                            </div>
                            <CheckCircleIcon className="w-3.5 h-3.5 text-orange-400 flex-shrink-0" />
                          </div>
                        ))}
                        {account.brandAEs.length > 1 && (
                          <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 text-[10px] px-2 py-0.5">
                            {account.brandAEs.length} overlaps
                          </Badge>
                        )}
                      </div>
                    </td>

                    {/* Stage */}
                    <td className="p-4">
                      <Badge variant="outline" className="border-border text-foreground text-xs">
                        {account.stage}
                      </Badge>
                    </td>

                    {/* Revenue */}
                    <td className="p-4 text-right">
                      <p className="text-sm font-semibold text-foreground">{account.revenue}</p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Bottom Impact Statement */}
      <div className="max-w-4xl mx-auto">
        <div className="text-center space-y-4 p-8 bg-gradient-to-r from-transparent via-orange-500/5 to-transparent border-y border-orange-500/20 rounded-xl">
          <p className="text-lg text-foreground leading-relaxed">
            <span className="text-orange-400 font-bold">This is the shortcut.</span>{" "}
            Every Brand AE connection is a verified, warm path. No cold outreach. No guessing. No friction. Just immediate action.
          </p>
        </div>
      </div>
    </div>
  );
}
