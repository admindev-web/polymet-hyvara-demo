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
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-red-500/10 border border-red-500/20 rounded-full">
            <AlertCircleIcon className="w-6 h-6 text-red-400" />
            <span className="text-4xl font-bold text-red-400">The Problem</span>
          </div>
          <h2 className="text-3xl font-bold text-white">
            Account Overlap Without Direction
          </h2>
          <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Partner AEs see overlap across multiple brands — but no clarity on who owns the account, who to contact, or where to engage.
          </p>
          <p className="text-base text-slate-400 max-w-2xl mx-auto">
            Overlap alone doesn't tell you how to activate a relationship. Without brand context and account ownership, partners hesitate — or risk burning trust.
          </p>
        </div>

        {/* Primary Account Example with Brand Toggle */}
        <Card className="bg-slate-900/50 border-slate-800 p-6 space-y-6">
          {/* Brand Toggle */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-semibold text-white mb-1">Nike.com</h3>
              <p className="text-sm text-slate-400">Global Enterprise Account • Your Territory</p>
            </div>
            <div className="flex items-center gap-2 bg-slate-800/50 p-1 rounded-lg">
              <Button
                size="sm"
                variant={selectedBrand === "adobe" ? "default" : "ghost"}
                onClick={() => setSelectedBrand("adobe")}
                className={selectedBrand === "adobe" 
                  ? "bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white" 
                  : "text-slate-400 hover:text-white hover:bg-slate-700/50"}
              >
                Adobe
              </Button>
              <Button
                size="sm"
                variant={selectedBrand === "microsoft" ? "default" : "ghost"}
                onClick={() => setSelectedBrand("microsoft")}
                className={selectedBrand === "microsoft" 
                  ? "bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white" 
                  : "text-slate-400 hover:text-white hover:bg-slate-700/50"}
              >
                Microsoft
              </Button>
            </div>
          </div>

          {/* Brand-Specific View */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center">
                  <BuildingIcon className="w-6 h-6 text-slate-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Brand</div>
                  <div className="font-semibold text-white">
                    {selectedBrand === "adobe" ? "Adobe" : "Microsoft"}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-slate-800 flex items-center justify-center">
                  <CheckCircleIcon className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Account Status</div>
                  <div className="font-semibold text-white">
                    {selectedBrand === "adobe" ? "Customer" : "Prospect"}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                  <CheckCircleIcon className="w-6 h-6 text-orange-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Overlap</div>
                  <div className="font-semibold text-orange-400">Yes</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                  <EyeOffIcon className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-400">Account Owner</div>
                  <div className="font-semibold text-red-400">Unknown</div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                <HelpCircleIcon className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <div className="text-sm text-slate-400">Engagement Path</div>
                <div className="font-semibold text-red-400">Not Visible</div>
              </div>
            </div>
          </div>
        </Card>

        {/* Brand Overlap View */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-white">
              Brand Overlap View (What You See Today)
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Adobe Card */}
            <Card className="bg-slate-900/30 border-slate-800 p-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center">
                  <BuildingIcon className="w-5 h-5 text-slate-400" />
                </div>
                <div>
                  <div className="font-semibold text-white">Adobe</div>
                  <div className="text-xs text-slate-500">Experience Cloud</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Overlap</span>
                  <Badge variant="outline" className="border-orange-500/20 text-orange-400 bg-orange-500/10">
                    Yes
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Owner</span>
                  <Badge variant="outline" className="border-red-500/20 text-red-400 bg-red-500/10">
                    Unknown
                  </Badge>
                </div>
              </div>
            </Card>

            {/* Microsoft Card */}
            <Card className="bg-slate-900/30 border-slate-800 p-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center">
                  <BuildingIcon className="w-5 h-5 text-slate-400" />
                </div>
                <div>
                  <div className="font-semibold text-white">Microsoft</div>
                  <div className="text-xs text-slate-500">Dynamics 365</div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Overlap</span>
                  <Badge variant="outline" className="border-orange-500/20 text-orange-400 bg-orange-500/10">
                    Yes
                  </Badge>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Owner</span>
                  <Badge variant="outline" className="border-red-500/20 text-red-400 bg-red-500/10">
                    Unknown
                  </Badge>
                </div>
              </div>
            </Card>
          </div>

          {/* CTA Helper Text */}
          <div className="flex justify-center pt-4">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-orange-500/10 border border-orange-500/20 rounded-lg">
              <HelpCircleIcon className="w-5 h-5 text-orange-400" />
              <span className="text-lg font-semibold text-orange-400">Who do I call?</span>
            </div>
          </div>
        </div>

        {/* Problem Statement */}
        <Card className="bg-red-500/5 border-red-500/20 p-6">
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <AlertCircleIcon className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
              <div className="space-y-3">
                <h4 className="font-semibold text-white text-lg">
                  Overlap Is Not Enough
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Partners need brand context and account ownership to safely activate relationships.
                </p>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-0.5">•</span>
                    <span>Overlap lacks brand context — which brand owns the relationship?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-0.5">•</span>
                    <span>Overlap lacks account ownership — which Brand AE should I contact?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-0.5">•</span>
                    <span>Overlap lacks safe paths to engagement — where is engagement welcomed?</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-red-400 mt-0.5">•</span>
                    <span>Most overlap systems stop at matching — they don't reveal trust or intent</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Narrative Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-red-500/10 border border-red-500/20 rounded-full">
          <AlertCircleIcon className="w-6 h-6 text-red-400" />
          <span className="text-4xl font-bold text-red-400">The Problem</span>
        </div>
        <h2 className="text-2xl font-semibold text-white">
          {isPartnerAE
            ? "Too Many Brands, No Clear Owner"
            : "Too Many Partners, No Trust Signal"}
        </h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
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
      <Card className="bg-slate-900/50 border-slate-800 p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-semibold text-white mb-1">
              GlobalRetail Corp
            </h3>
            <p className="text-sm text-slate-400">
              {isPartnerAE
                ? "Target Account • In Your Territory"
                : "Enterprise Account • AEM Implementation"}
            </p>
          </div>
          {!isPartnerAE && (
            <Badge
              variant="outline"
              className="border-slate-700 text-slate-300"
            >
              $2.5M Opportunity
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-6 text-sm text-slate-400">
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
          <h3 className="text-lg font-semibold text-white">
            {isPartnerAE
              ? "CRM Overlap View: 12 Brand AEs"
              : "CRM Overlap View: 12 Partners"}
          </h3>
          <Badge
            variant="outline"
            className="border-red-500/20 text-red-400 bg-red-500/10"
          >
            {isPartnerAE ? "Who Should I Call?" : "Too Many to Evaluate"}
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {noisyPartners.map((partner, index) => (
            <Card
              key={index}
              className="bg-slate-900/30 border-slate-800 p-4 hover:bg-slate-900/50 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
                    <BuildingIcon className="w-5 h-5 text-slate-400" />
                  </div>
                  <div>
                    <div className="font-medium text-white">{partner.name}</div>
                    <div className="text-xs text-slate-500">
                      {partner.tier} Partner
                    </div>
                  </div>
                </div>
                <Badge
                  variant="outline"
                  className="border-slate-700 text-slate-400"
                >
                  {partner.overlap} overlaps
                </Badge>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <MapPinIcon className="w-3 h-3" />
                <span>{partner.region}</span>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Problem Statement */}
      <Card className="bg-red-500/5 border-red-500/20 p-6">
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <AlertCircleIcon className="w-5 h-5 text-red-500 mt-0.5" />
            <div className="space-y-2">
              <h4 className="font-semibold text-white">
                Why This Doesn't Work
              </h4>
              <ul className="space-y-2 text-sm text-slate-300">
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
