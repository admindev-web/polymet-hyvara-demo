import { SparklesIcon, ZapIcon, ThermometerIcon, CheckCircleIcon, ShieldCheckIcon, AwardIcon, UsersIcon, ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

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

interface HyvaraDemoStepDecisionPartnerProps {
  onActivateNow?: () => void;
  onParallelPlays?: () => void;
  onWarmUp?: () => void;
}

export function HyvaraDemoStepDecisionPartner({
  onActivateNow,
  onParallelPlays,
  onWarmUp,
}: HyvaraDemoStepDecisionPartnerProps = {}) {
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

          {/* Section Action */}
          <div className="pt-4 space-y-2">
            <Button
              onClick={onActivateNow}
              className="w-full bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:via-amber-600 hover:to-orange-700 text-white shadow-lg shadow-orange-500/20"
            >
              Start Activation
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Button>
            <p className="text-xs text-slate-500 text-center">
              Hyvara will coordinate intros and schedule joint calls for these accounts.
            </p>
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

          {/* Section Action */}
          <div className="pt-4 space-y-2">
            <Button
              onClick={onParallelPlays}
              variant="outline"
              className="w-full border-blue-500/30 text-blue-400 hover:bg-blue-500/10 hover:border-blue-500/50"
            >
              Run Parallel Plays
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Button>
            <p className="text-xs text-slate-500 text-center">
              Hyvara will orchestrate multiple brand motions concurrently.
            </p>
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

          {/* Section Action */}
          <div className="pt-4 space-y-2">
            <Button
              onClick={onWarmUp}
              variant="ghost"
              className="w-full border border-slate-700/50 text-slate-400 hover:bg-slate-800/50 hover:text-slate-300 hover:border-slate-600"
            >
              Queue for Readiness
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Button>
            <p className="text-xs text-slate-500 text-center">
              Hyvara will track missing signals and notify you when ready.
            </p>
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
    </div>
  );
}
