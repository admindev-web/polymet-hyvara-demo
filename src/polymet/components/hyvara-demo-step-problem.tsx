import { useState } from "react";
import {
  AlertCircleIcon,
  UsersIcon,
  BuildingIcon,
  MapPinIcon,
  HelpCircleIcon,
  EyeOffIcon,
  CheckCircleIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { UserRole } from "@/polymet/data/hyvara-mock-data";

interface HyvaraDemoStepProblemProps {
  userRole?: UserRole;
}

export function HyvaraDemoStepProblem({
  userRole = "brand",
}: HyvaraDemoStepProblemProps) {
  const isPartnerAE = userRole === "partner";
  const [selectedBrand, setSelectedBrand] = useState<"adobe" | "microsoft">("adobe");
  // Partner AE: Customer accounts they already have relationships with
  const myCustomerAccounts = [
    { name: "Nike.com", relationship: "Active Customer", revenue: "$850K ARR", industry: "Retail", employees: "75,000+" },
    { name: "Target Corporation", relationship: "Active Customer", revenue: "$620K ARR", industry: "Retail", employees: "450,000+" },
    { name: "Best Buy", relationship: "Active Customer", revenue: "$480K ARR", industry: "Retail", employees: "100,000+" },
    { name: "Nordstrom", relationship: "Active Customer", revenue: "$390K ARR", industry: "Retail", employees: "70,000+" },
    { name: "Macy's", relationship: "Recent Win", revenue: "$280K ARR", industry: "Retail", employees: "90,000+" },
    { name: "Foot Locker", relationship: "Active Customer", revenue: "$195K ARR", industry: "Retail", employees: "18,000+" },
  ];

  const noisyPartners = [
    { name: "Accenture", overlap: 47, tier: "Platinum", region: "Global" },
    { name: "Deloitte Digital", overlap: 38, tier: "Gold", region: "Global" },
    { name: "Cognizant", overlap: 12, tier: "Silver", region: "EMEA" },
    { name: "Wipro", overlap: 8, tier: "Silver", region: "APAC" },
    { name: "TCS", overlap: 6, tier: "Bronze", region: "APAC" },
    { name: "Infosys", overlap: 5, tier: "Bronze", region: "Global" },
    { name: "Capgemini", overlap: 4, tier: "Gold", region: "EMEA" },
    { name: "HCL Technologies", overlap: 3, tier: "Bronze", region: "APAC" },
    { name: "Tech Mahindra", overlap: 2, tier: "Bronze", region: "APAC" },
    { name: "NTT DATA", overlap: 2, tier: "Silver", region: "APAC" },
    { name: "DXC Technology", overlap: 1, tier: "Bronze", region: "Global" },
    { name: "Atos", overlap: 1, tier: "Bronze", region: "EMEA" },
  ];

  // Partner AE specific content
  if (isPartnerAE) {
    return (
      <div className="space-y-8">
        {/* Narrative Header */}
        <div className="text-center space-y-4 relative">
          {/* Subtle spotlight glow */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
            <div className="w-[600px] h-[300px] bg-red-500/8 blur-[100px] rounded-full" />
          </div>
          <div className="relative inline-flex items-center gap-3 px-6 py-3 bg-red-500/10 border border-red-500/20 rounded-full shadow-lg">
            <AlertCircleIcon className="w-6 h-6 text-red-400" />
            <span className="text-4xl font-bold text-red-400">The Problem</span>
          </div>
          <h2 className="relative text-3xl font-bold text-foreground">
            I Have Customers — But I Don't Know Who Owns Them
          </h2>
          <p className="relative text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Your strongest asset is your existing customer relationships. But you can't activate them because you don't know which Brand AEs own these accounts.
          </p>
        </div>

        {/* My Customer Accounts - The Asset */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold text-foreground">My Customer Accounts</h3>
              <p className="text-sm text-muted-foreground mt-1">Active relationships across Adobe, Microsoft, Salesforce, ServiceNow</p>
            </div>
            <Badge variant="outline" className="border-green-500/30 text-green-400 bg-green-500/10 shadow-sm">
              Your Strongest Asset
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {myCustomerAccounts.map((account, index) => (
              <Card key={index} className="bg-card border-border p-5 space-y-3 shadow-md hover:border-green-500/30 transition-colors">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-semibold text-foreground text-lg">{account.name}</h4>
                    <p className="text-sm text-green-400 mt-0.5">{account.relationship}</p>
                  </div>
                  <Badge variant="outline" className="border-border text-muted-foreground text-xs">
                    {account.revenue}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <BuildingIcon className="w-3.5 h-3.5" />
                    <span>{account.industry}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <UsersIcon className="w-3.5 h-3.5" />
                    <span>{account.employees}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* The Visibility Gap */}
        <Card className="bg-card border-red-500/30 p-6 space-y-6 shadow-lg shadow-red-500/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-red-500/8 to-orange-500/5 pointer-events-none" />
          <div className="relative text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/20 border border-red-500/30 rounded-full shadow-md">
              <EyeOffIcon className="w-5 h-5 text-red-400" />
              <span className="text-sm font-semibold text-red-400">The Visibility Gap</span>
            </div>
            <h3 className="text-2xl font-bold text-foreground">
              Which Brand AEs Own These Accounts?
            </h3>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              You can see overlap across Adobe, Microsoft, Salesforce, ServiceNow — but you can't see the named Brand AE owners.
            </p>
          </div>

          {/* Example: Nike with multiple brands */}
          <div className="relative space-y-4">
            <div className="flex items-center justify-between px-4 py-3 bg-popover border border-border rounded-lg shadow-sm">
              <div>
                <div className="font-semibold text-foreground">Nike.com</div>
                <div className="text-sm text-muted-foreground">Your customer • $850K ARR</div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {/* Adobe */}
              <div className="p-4 bg-popover border border-border rounded-lg space-y-2 shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-muted flex items-center justify-center">
                    <BuildingIcon className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="text-sm font-semibold text-foreground">Adobe</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Overlap</span>
                    <Badge variant="outline" className="border-orange-500/30 text-orange-400 bg-orange-500/10 text-xs">
                      Yes
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Owner</span>
                    <Badge variant="outline" className="border-red-500/30 text-red-400 bg-red-500/10 text-xs">
                      ???
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Microsoft */}
              <div className="p-4 bg-popover border border-border rounded-lg space-y-2 shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-muted flex items-center justify-center">
                    <BuildingIcon className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="text-sm font-semibold text-foreground">Microsoft</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Overlap</span>
                    <Badge variant="outline" className="border-orange-500/30 text-orange-400 bg-orange-500/10 text-xs">
                      Yes
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Owner</span>
                    <Badge variant="outline" className="border-red-500/30 text-red-400 bg-red-500/10 text-xs">
                      ???
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Salesforce */}
              <div className="p-4 bg-popover border border-border rounded-lg space-y-2 shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-muted flex items-center justify-center">
                    <BuildingIcon className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="text-sm font-semibold text-foreground">Salesforce</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Overlap</span>
                    <Badge variant="outline" className="border-orange-500/30 text-orange-400 bg-orange-500/10 text-xs">
                      Yes
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Owner</span>
                    <Badge variant="outline" className="border-red-500/30 text-red-400 bg-red-500/10 text-xs">
                      ???
                    </Badge>
                  </div>
                </div>
              </div>

              {/* ServiceNow */}
              <div className="p-4 bg-popover border border-border rounded-lg space-y-2 shadow-sm">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded bg-muted flex items-center justify-center">
                    <BuildingIcon className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="text-sm font-semibold text-foreground">ServiceNow</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Overlap</span>
                    <Badge variant="outline" className="border-orange-500/30 text-orange-400 bg-orange-500/10 text-xs">
                      Yes
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">Owner</span>
                    <Badge variant="outline" className="border-red-500/30 text-red-400 bg-red-500/10 text-xs">
                      ???
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-center pt-2">
              <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-red-500/20 border border-red-500/30 rounded-lg">
                <HelpCircleIcon className="w-5 h-5 text-red-400" />
                <span className="text-base font-semibold text-red-400">Who do I call at each brand?</span>
              </div>
            </div>
          </div>
        </Card>

        {/* The Real Problems */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-foreground">Why This Matters</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Problem 1 */}
            <Card className="bg-card border-border p-5 space-y-3 shadow-md">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center flex-shrink-0">
                  <EyeOffIcon className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">No Named Ownership</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    You see overlap, but not which Brand AE owns the account. Cold outreach to the wrong person burns trust.
                  </p>
                </div>
              </div>
            </Card>

            {/* Problem 2 */}
            <Card className="bg-card border-border p-5 space-y-3 shadow-md">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center flex-shrink-0">
                  <UsersIcon className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">No Relationship Density</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    One Brand AE might own 5+ of your accounts. You can't see this pattern, so you miss high-value collaboration opportunities.
                  </p>
                </div>
              </div>
            </Card>

            {/* Problem 3 */}
            <Card className="bg-card border-border p-5 space-y-3 shadow-md">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center flex-shrink-0">
                  <HelpCircleIcon className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">No Trust Signal</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    You don't know which Brand AEs are partner-friendly, have worked with partners before, or welcome presales help.
                  </p>
                </div>
              </div>
            </Card>

            {/* Problem 4 */}
            <Card className="bg-card border-border p-5 space-y-3 shadow-md">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/30 flex items-center justify-center flex-shrink-0">
                  <AlertCircleIcon className="w-5 h-5 text-red-400" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Wasted Presales Investment</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    You can't efficiently offer SME support to the right Brand AEs because you don't know who needs it or where it will convert.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Bottom Line */}
        <Card className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 border border-orange-500 p-6 shadow-lg shadow-orange-500/20">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-lg bg-orange-600/80 border-2 border-orange-700/50 flex items-center justify-center flex-shrink-0 shadow-lg">
              <AlertCircleIcon className="w-6 h-6 text-white" />
            </div>
            <div className="space-y-3">
              <h4 className="text-xl font-bold text-white">
                Your Strongest Asset Is Invisible to You
              </h4>
              <p className="text-white/95 leading-relaxed">
                You have valuable customer relationships across multiple brands. But without visibility into which Brand AEs own these accounts, you can't activate them. You're forced to guess, cold-call, or wait — while opportunities slip away.
              </p>
              <p className="text-sm text-white/90 italic">
                Existing tools show overlap. They don't show ownership, relationship density, trust signals, or where your presales investment will convert fastest.
              </p>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Narrative Header */}
      <div className="text-center space-y-4 relative">
        {/* Subtle spotlight glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <div className="w-[500px] h-[200px] bg-red-500/8 blur-[80px] rounded-full" />
        </div>
        <div className="relative inline-flex items-center gap-3 px-6 py-3 bg-red-500/10 border border-red-500/20 rounded-full shadow-lg">
          <AlertCircleIcon className="w-6 h-6 text-red-400" />
          <span className="text-4xl font-bold text-red-400">The Problem</span>
        </div>
        <h2 className="relative text-2xl font-semibold text-foreground">
          {isPartnerAE
            ? "Too Many Brands, No Clear Owner"
            : "Too Many Partners, No Trust Signal"}
        </h2>
        <p className="relative text-lg text-muted-foreground max-w-2xl mx-auto">
          {isPartnerAE ? (
            <>
              Partner AEs see hundreds of account overlaps—but don't know who
              owns the account on the brand side.
              <br />
              Most systems show overlap, not ownership or trust.
            </>
          ) : (
            <>
              Account Executives can only manage 3–5 partners effectively.
              <br />
              Most systems show overlap, not trust score built off Hyvara
              Algorithm.
            </>
          )}
        </p>
      </div>

      {/* Account Context */}
      <Card className="bg-card border-border p-6 shadow-lg">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-1">
              GlobalRetail Corp
            </h3>
            <p className="text-sm text-muted-foreground">
              {isPartnerAE
                ? "Target Account • In Your Territory"
                : "Enterprise Account • AEM Implementation"}
            </p>
          </div>
          {!isPartnerAE && (
            <Badge
              variant="outline"
              className="border-border text-muted-foreground"
            >
              $2.5M Opportunity
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <BuildingIcon className="w-4 h-4" />
            <span>Retail</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPinIcon className="w-4 h-4" />
            <span>North America</span>
          </div>
          <div className="flex items-center gap-2">
            <UsersIcon className="w-4 h-4" />
            <span>5,000+ employees</span>
          </div>
        </div>
      </Card>

      {/* Noisy Partner List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">
            {isPartnerAE
              ? "CRM Overlap View: 12 Brand AEs"
              : "CRM Overlap View: 12 Partners"}
          </h3>
          <Badge
            variant="outline"
            className="border-red-500/30 text-red-400 bg-red-500/10 shadow-sm"
          >
            {isPartnerAE ? "Who Should I Call?" : "Too Many to Evaluate"}
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {noisyPartners.map((partner, index) => (
            <Card
              key={index}
              className="bg-card border-border p-4 hover:bg-popover transition-colors shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                    <BuildingIcon className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{partner.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {partner.tier} Partner
                    </div>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className="border-border text-muted-foreground"
                >
                  {partner.overlap} overlaps
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <MapPinIcon className="w-3 h-3" />
                <span>{partner.region}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Problem Statement */}
      <Card className="bg-card border-red-500/30 p-6 shadow-lg shadow-red-500/10 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-500/8 to-transparent pointer-events-none" />
        <div className="relative space-y-3">
          <div className="flex items-start gap-3">
            <AlertCircleIcon className="w-5 h-5 text-red-500 mt-0.5" />
            <div className="space-y-2">
              <h4 className="font-semibold text-foreground">
                Why This Doesn't Work
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {isPartnerAE ? (
                  <>
                    <li>
                      • Overlap doesn't tell you who owns the account on the
                      brand side
                    </li>
                    <li>
                      • No way to know if the brand AE is even interested in
                      co-selling
                    </li>
                    <li>
                      • Partner AEs waste time on cold outreach to the wrong
                      people
                    </li>
                    <li>
                      • No trust signal—just a list of names with no context
                    </li>
                    <li>
                      • Feels like guessing instead of confident engagement
                    </li>
                  </>
                ) : (
                  <>
                    <li>
                      • Overlap doesn't indicate capability or reliability
                    </li>
                    <li>
                      • No signal about which partners have relevant expertise
                    </li>
                    <li>
                      • AEs waste hours researching and vetting partners
                      manually
                    </li>
                    <li>• Decision rationale is lost when AEs change roles</li>
                    <li>
                      • Partners feel commoditized by "spray and pray" outreach
                    </li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
