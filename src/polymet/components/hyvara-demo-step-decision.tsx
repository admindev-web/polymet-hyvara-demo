import { CheckCircle2Icon, UserCheckIcon, AlertCircleIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HyvaraTrustBadge } from "@/polymet/components/hyvara-trust-badge";

export function HyvaraDemoStepDecision() {
  const comparisonPartners = [
    {
      name: "Marcus Rodriguez",
      company: "Accenture",
      avatar: "https://github.com/yusufhilmi.png",
      trustTier: "high" as const,
      trustScore: 92,
      strengths: [
        "Longest Adobe tenure (8 years)",
        "Highest verified delivery success",
        "Existing MSA reduces friction",
        "45 certified AEM architects",
      ],
      considerations: ["Premium pricing tier"],
      bestFor: "Complex AEM implementations requiring deep expertise",
    },
    {
      name: "Emily Watson",
      company: "Deloitte Digital",
      avatar: "https://github.com/shoaibux1.png",
      trustTier: "high" as const,
      trustScore: 88,
      strengths: [
        "Deep Healthcare vertical expertise",
        "Consultative approach",
        "38 certified Analytics practitioners",
        "95% presales acceptance",
      ],
      considerations: ["MSA in progress (not yet active)"],
      bestFor: "Healthcare-focused implementations with compliance needs",
    },
    {
      name: "David Kim",
      company: "Cognizant",
      avatar: "https://github.com/denizbuyuktas.png",
      trustTier: "medium" as const,
      trustScore: 68,
      strengths: [
        "Strong EMEA coverage",
        "B2B commerce specialization",
        "Growing partner track record",
        "Competitive pricing",
      ],
      considerations: [
        "Limited vertical experience outside Retail",
        "Smaller deal size experience",
      ],
      bestFor: "EMEA-focused Commerce implementations",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Narrative Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-blue-500/10 border border-blue-500/20 rounded-full">
          <UserCheckIcon className="w-6 h-6 text-blue-400" />
          <span className="text-4xl font-bold text-blue-400">The Decision</span>
        </div>
        <h2 className="text-2xl font-semibold text-white">
          Clear Explanations, Confident Choice
        </h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Hyvara doesn't decide for the AE. It explains the decision clearly.
          <br />
          Side-by-side comparison shows strengths and honest gaps.
        </p>
      </div>

      {/* Comparison Table */}
      <Card className="bg-slate-900/50 border-slate-800 overflow-hidden">
        <div className="p-6 border-b border-slate-800">
          <h3 className="text-lg font-semibold text-white mb-1">
            Partner Comparison
          </h3>
          <p className="text-sm text-slate-400">
            Compare up to 3 partners side-by-side
          </p>
        </div>

        <div className="grid grid-cols-3 divide-x divide-slate-800">
          {comparisonPartners.map((partner, index) => (
            <div key={index} className="p-6 space-y-4">
              {/* Partner Header */}
              <div className="text-center space-y-3">
                <img
                  src={partner.avatar}
                  alt={partner.name}
                  className="w-16 h-16 rounded-full mx-auto"
                />
                <div>
                  <h4 className="font-semibold text-white">{partner.name}</h4>
                  <p className="text-sm text-slate-400">{partner.company}</p>
                </div>
                <HyvaraTrustBadge
                  tier={partner.trustTier}
                  score={partner.trustScore}
                  size="md"
                  showLabel={true}
                  className="justify-center"
                />
              </div>

              {/* Strengths */}
              <div className="space-y-2">
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                  Strengths
                </div>
                <ul className="space-y-1.5">
                  {partner.strengths.map((strength, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-slate-300"
                    >
                      <CheckCircle2Icon className="w-3.5 h-3.5 text-green-400 mt-0.5 flex-shrink-0" />
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Considerations */}
              <div className="space-y-2">
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                  Considerations
                </div>
                <ul className="space-y-1.5">
                  {partner.considerations.map((consideration, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-slate-400"
                    >
                      <AlertCircleIcon className="w-3.5 h-3.5 text-amber-400 mt-0.5 flex-shrink-0" />
                      <span>{consideration}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Best For */}
              <div className="space-y-2">
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                  Best For
                </div>
                <p className="text-xs text-slate-300">{partner.bestFor}</p>
              </div>

              {/* Selection Button */}
              {index === 0 && (
                <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white">
                  Select as Primary
                </Button>
              )}
              {index === 1 && (
                <Button
                  variant="outline"
                  className="w-full border-slate-300 bg-white text-slate-900 hover:bg-slate-50 hover:text-slate-900"
                >
                  Select as Co-Sell
                </Button>
              )}
              {index === 2 && (
                <Button
                  variant="outline"
                  className="w-full border-slate-300 bg-white text-slate-900 hover:bg-slate-50 hover:text-slate-900"
                >
                  Save for Later
                </Button>
              )}
            </div>
          ))}
        </div>
      </Card>

      {/* Decision Summary */}
      <Card className="bg-white border-slate-300 p-6">
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <CheckCircle2Icon className="w-5 h-5 text-blue-600 mt-0.5" />
            <div className="space-y-2">
              <h4 className="font-semibold text-slate-900">
                Decision Made: Marcus Rodriguez (Accenture)
              </h4>
              <p className="text-sm text-slate-700">
                Selected as Primary Partner for GlobalRetail Corp AEM
                implementation
              </p>
            </div>
          </div>

          <div className="bg-slate-200 border border-slate-300 rounded-lg p-4">
            <div className="text-xs font-medium text-slate-700 uppercase tracking-wide mb-2">
              Decision Rationale
            </div>
            <ul className="space-y-1.5 text-sm text-slate-900">
              <li>
                • Longest Adobe tenure and highest verified delivery success in
                Retail sector
              </li>
              <li>
                • Existing MSA reduces legal friction and accelerates deal
                velocity
              </li>
              <li>
                • 45 certified AEM architects provide deep technical expertise
              </li>
              <li>
                • Premium pricing justified by complexity of implementation
              </li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Value Statement */}
      <Card className="bg-white border-slate-300 p-6">
        <div className="flex items-start gap-3">
          <UserCheckIcon className="w-5 h-5 text-blue-600 mt-0.5" />
          <div className="space-y-2">
            <h4 className="font-semibold text-slate-900">What This Enables</h4>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>• AE makes confident decision in under 60 seconds</li>
              <li>• Clear rationale can be shared with leadership</li>
              <li>• Honest gap assessment builds credibility</li>
              <li>• Decision context is preserved for future reference</li>
              <li>• Partners see fair, transparent evaluation</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
