import {
  AlertCircleIcon,
  UsersIcon,
  BuildingIcon,
  MapPinIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { UserRole } from "@/polymet/data/hyvara-mock-data";

interface HyvaraDemoStepProblemProps {
  userRole?: UserRole;
}

export function HyvaraDemoStepProblem({
  userRole = "brand",
}: HyvaraDemoStepProblemProps) {
  const isPartnerAE = userRole === "partner";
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
