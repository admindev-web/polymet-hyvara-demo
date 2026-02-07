import { SparklesIcon, ZapIcon, ThermometerIcon, CheckCircleIcon, ShieldCheckIcon, AwardIcon, UsersIcon } from "lucide-react";

interface ActivationOpportunity {
  customer: string;
  brands: string[];
  trustLevel: "high" | "medium";
  hasMSA: boolean;
  hasNDA: boolean;
  previouslyDelivered: boolean;
  hasReference: boolean;
  activeBrandAE: boolean;
  motion: string;
  readinessChips: string[];
}

const activateNowOpportunities: ActivationOpportunity[] = [
  {
    customer: "Nike",
    brands: ["Adobe", "Microsoft"],
    trustLevel: "high",
    hasMSA: true,
    hasNDA: true,
    previouslyDelivered: true,
    hasReference: true,
    activeBrandAE: true,
    motion: "Expand existing implementation",
    readinessChips: ["MSA Active", "Previously Delivered", "Customer Reference"],
  },
  {
    customer: "JPMorgan Chase",
    brands: ["Microsoft"],
    trustLevel: "high",
    hasMSA: true,
    hasNDA: true,
    previouslyDelivered: false,
    hasReference: true,
    activeBrandAE: true,
    motion: "Intro + joint call",
    readinessChips: ["MSA Active", "Customer Reference", "Brand AE Mapped"],
  },
];

const parallelPlaysOpportunities = [
  {
    customer: "Walmart",
    brands: ["Adobe", "ServiceNow", "Microsoft"],
    brandCount: 3,
    trustLevel: "high" as const,
    motion: "Run concurrently",
  },
  {
    customer: "Boeing",
    brands: ["Microsoft", "ServiceNow"],
    brandCount: 2,
    trustLevel: "medium" as const,
    motion: "Run concurrently",
  },
];

const warmUpOpportunities = [
  {
    customer: "Pfizer",
    brands: ["Adobe"],
    trustLevel: "medium" as const,
    missingSignals: ["No MSA", "No reference yet"],
  },
];

export function HyvaraDemoStepDecisionPartner() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="p-2 rounded-lg bg-orange-500/10 border border-orange-500/20">
            <SparklesIcon className="w-5 h-5 text-orange-400" />
          </div>
          <h2 className="text-3xl font-bold text-white">
            Your fastest paths to revenue
          </h2>
        </div>
        <p className="text-lg text-slate-400">
          Based on trust, readiness, and existing relationships
        </p>
      </div>

      {/* Decision Buckets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* A. Activate Now */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 rounded bg-orange-500/20 border border-orange-500/30">
              <ZapIcon className="w-4 h-4 text-orange-400" />
            </div>
            <h3 className="text-lg font-bold text-orange-400">Activate Now</h3>
          </div>

          <div className="space-y-3">
            {activateNowOpportunities.map((opp, index) => (
              <div
                key={index}
                className="p-4 bg-slate-900/80 border border-orange-500/30 rounded-xl hover:border-orange-500/50 transition-all space-y-3"
              >
                <div>
                  <h4 className="text-base font-semibold text-white mb-1">
                    {opp.customer}
                  </h4>
                  <div className="flex items-center gap-2 flex-wrap">
                    {opp.brands.map((brand, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {opp.readinessChips.map((chip, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-1 rounded bg-orange-500/10 text-orange-300 border border-orange-500/20 flex items-center gap-1"
                    >
                      <CheckCircleIcon className="w-3 h-3" />
                      {chip}
                    </span>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-800">
                  <p className="text-sm font-medium text-slate-300">
                    {opp.motion}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* B. Parallel Plays */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 rounded bg-blue-500/20 border border-blue-500/30">
              <ZapIcon className="w-4 h-4 text-blue-400" />
            </div>
            <h3 className="text-lg font-bold text-blue-400">Parallel Plays</h3>
          </div>

          <div className="space-y-3">
            {parallelPlaysOpportunities.map((opp, index) => (
              <div
                key={index}
                className="p-4 bg-slate-900/60 border border-slate-700 rounded-xl hover:border-slate-600 transition-all space-y-3"
              >
                <div>
                  <h4 className="text-base font-semibold text-white mb-1">
                    {opp.customer}
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className="text-xs px-2 py-0.5 rounded bg-blue-500/10 text-blue-300 border border-blue-500/20 flex items-center gap-1">
                      <ZapIcon className="w-3 h-3" />
                      {opp.brandCount} brands live
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {opp.brands.map((brand, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700"
                    >
                      {brand}
                    </span>
                  ))}
                </div>

                <div className="pt-2 border-t border-slate-800">
                  <p className="text-sm font-medium text-slate-400">
                    {opp.motion}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* C. Warm Up */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <div className="p-1.5 rounded bg-slate-700/50 border border-slate-600">
              <ThermometerIcon className="w-4 h-4 text-slate-400" />
            </div>
            <h3 className="text-lg font-bold text-slate-400">Warm Up</h3>
          </div>

          <div className="space-y-3">
            {warmUpOpportunities.map((opp, index) => (
              <div
                key={index}
                className="p-4 bg-slate-900/40 border border-slate-700/50 rounded-xl space-y-3"
              >
                <div>
                  <h4 className="text-base font-semibold text-white mb-1">
                    {opp.customer}
                  </h4>
                  <div className="flex items-center gap-2 flex-wrap">
                    {opp.brands.map((brand, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700"
                      >
                        {brand}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {opp.missingSignals.map((signal, i) => (
                    <span
                      key={i}
                      className="text-xs px-2 py-1 rounded bg-slate-800/50 text-slate-500 border border-slate-700/50"
                    >
                      {signal}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Framing */}
      <div className="text-center space-y-2 pt-8 border-t border-slate-800">
        <p className="text-lg font-medium text-white">
          You don't need more leads. You need to move the right ones first.
        </p>
        <p className="text-sm text-slate-400">
          Hyvara shows you where momentum already exists.
        </p>
      </div>

      {/* Intent Confirmation Section */}
      <div className="max-w-3xl mx-auto p-6 bg-gradient-to-br from-orange-950/30 via-slate-900/50 to-slate-900/30 border border-orange-500/20 rounded-xl space-y-4">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-lg bg-orange-500/10 border border-orange-500/20 mt-0.5">
            <CheckCircleIcon className="w-5 h-5 text-orange-400" />
          </div>
          <div className="flex-1 space-y-3">
            <h3 className="text-lg font-semibold text-white">
              Your focus for this quarter
            </h3>
            
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <ZapIcon className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                <p className="text-slate-300">
                  <span className="font-medium text-white">Activating now:</span> Nike, JPMorgan Chase
                </p>
              </div>
              <div className="flex items-start gap-2">
                <ZapIcon className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
                <p className="text-slate-300">
                  <span className="font-medium text-white">Parallel plays:</span> Walmart, Boeing
                </p>
              </div>
              <div className="flex items-start gap-2">
                <ThermometerIcon className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                <p className="text-slate-300">
                  <span className="font-medium text-white">Warming up:</span> Pfizer
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-700/50">
              <p className="text-sm text-slate-400 leading-relaxed">
                By continuing, Hyvara will coordinate introductions, assignments, and inbound Brand AE requests for these accounts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
