import {
  ArrowDownIcon,
  ShieldCheckIcon,
  ZapIcon,
  CheckCircleIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";

export function HyvaraDemoStepPortfolio() {
  return (
    <div className="space-y-12 p-8 bg-slate-950 rounded-xl">
      {/* Primary Message */}
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold text-white">
          You don't sell harder. You trade smarter.
        </h1>
        <p className="text-xl text-slate-400 max-w-3xl mx-auto">
          Hyvara turns partner reality into coordinated advantage.
        </p>
      </div>

      {/* 2x2 Advantage Tiles */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl mx-auto">

        {/* ADVANTAGE 1 — ACCESS */}
        <Card className="bg-slate-900/50 border-slate-800 p-8 space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-white">
              Access is the currency.
            </h2>
            <p className="text-sm text-slate-400">
              Inbound from Brand AEs — not cold outreach
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
              <ArrowDownIcon className="w-5 h-5 text-orange-400 flex-shrink-0" />
              <div>
                <div className="font-medium text-white">Sarah Chen</div>
                <div className="text-sm text-slate-400">Adobe Account Executive</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
              <ArrowDownIcon className="w-5 h-5 text-orange-400 flex-shrink-0" />
              <div>
                <div className="font-medium text-white">Marcus Rodriguez</div>
                <div className="text-sm text-slate-400">Microsoft Account Executive</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
              <ArrowDownIcon className="w-5 h-5 text-orange-400 flex-shrink-0" />
              <div>
                <div className="font-medium text-white">Priya Sharma</div>
                <div className="text-sm text-slate-400">ServiceNow Account Executive</div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800">
            <p className="text-sm text-slate-300 italic">
              Brand AEs engage you when you reduce their risk.
            </p>
          </div>
        </Card>

        {/* ADVANTAGE 2 — GIVE / GET */}
        <Card className="bg-slate-900/50 border-slate-800 p-8 space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-white">
              You trade proof for momentum.
            </h2>
            <p className="text-sm text-slate-400">
              What you give to unlock the deal
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
              <CheckCircleIcon className="w-5 h-5 text-green-400 flex-shrink-0" />
              <div className="text-white font-medium">SME Ready</div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
              <CheckCircleIcon className="w-5 h-5 text-green-400 flex-shrink-0" />
              <div className="text-white font-medium">Customer References</div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
              <CheckCircleIcon className="w-5 h-5 text-green-400 flex-shrink-0" />
              <div className="text-white font-medium">Previously Delivered</div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
              <CheckCircleIcon className="w-5 h-5 text-green-400 flex-shrink-0" />
              <div className="text-white font-medium">MSA / NDA / Compliance Ready</div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800">
            <p className="text-sm text-slate-300 italic">
              Partners win by making Brand AEs faster and safer.
            </p>
          </div>
        </Card>

        {/* ADVANTAGE 3 — MULTIPLIER */}
        <Card className="bg-slate-900/50 border-slate-800 p-8 space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-white">
              One relationship. Multiple sales cycles.
            </h2>
            <p className="text-sm text-slate-400">
              Parallel deal indicators
            </p>
          </div>

          <div className="space-y-3">
            <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-lg space-y-3">
              <div className="font-medium text-white">Nike</div>
              <div className="flex items-center gap-2">
                <div className="px-3 py-1.5 bg-red-500/20 border border-red-500/30 rounded text-sm text-red-400">Adobe</div>
                <div className="px-3 py-1.5 bg-blue-500/20 border border-blue-500/30 rounded text-sm text-blue-400">Microsoft</div>
              </div>
            </div>
            <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-lg space-y-3">
              <div className="font-medium text-white">JPMorgan Chase</div>
              <div className="flex items-center gap-2">
                <div className="px-3 py-1.5 bg-red-500/20 border border-red-500/30 rounded text-sm text-red-400">Adobe</div>
                <div className="px-3 py-1.5 bg-teal-500/20 border border-teal-500/30 rounded text-sm text-teal-400">ServiceNow</div>
              </div>
            </div>
            <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-lg space-y-3">
              <div className="font-medium text-white">Walmart</div>
              <div className="flex items-center gap-2">
                <div className="px-3 py-1.5 bg-red-500/20 border border-red-500/30 rounded text-sm text-red-400">Adobe</div>
                <div className="px-3 py-1.5 bg-blue-500/20 border border-blue-500/30 rounded text-sm text-blue-400">Microsoft</div>
                <div className="px-3 py-1.5 bg-teal-500/20 border border-teal-500/30 rounded text-sm text-teal-400">ServiceNow</div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800">
            <p className="text-sm text-slate-300 italic">
              You expand horizontally while brands sell vertically.
            </p>
          </div>
        </Card>

        {/* ADVANTAGE 4 — PAYOFF */}
        <Card className="bg-slate-900/50 border-slate-800 p-8 space-y-6">
          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-white">
              Everyone wins — or the deal doesn't move.
            </h2>
            <p className="text-sm text-slate-400">
              Aligned incentives without negotiation
            </p>
          </div>

          <div className="space-y-3">
            <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
              <div className="text-white font-medium">Faster discovery</div>
            </div>
            <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
              <div className="text-white font-medium">Fewer internal escalations</div>
            </div>
            <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
              <div className="text-white font-medium">Professional services pull-through</div>
            </div>
            <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
              <div className="text-white font-medium">Deal registration confidence</div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800">
            <p className="text-sm text-slate-300 italic">
              Hyvara aligns incentives without negotiation.
            </p>
          </div>
        </Card>
      </div>

      {/* Bottom Statement */}
      <div className="text-center space-y-6 pt-8 max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-white">
          This is not overlap.
        </h2>
        <p className="text-2xl text-slate-300">
          This is coordinated advantage.
        </p>
        <p className="text-lg text-slate-400">
          Hyvara makes the partner motion explicit — and repeatable.
        </p>
      </div>
    </div>
  );
}
