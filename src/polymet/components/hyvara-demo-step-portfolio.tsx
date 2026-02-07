import {
  TrendingUpIcon,
  UsersIcon,
  ZapIcon,
  DollarSignIcon,
  ShieldCheckIcon,
  MessageSquareIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";

export function HyvaraDemoStepPortfolio() {
  return (
    <div className="space-y-8">
      {/* Narrative Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-orange-500/10 border border-orange-500/20 rounded-full">
          <TrendingUpIcon className="w-6 h-6 text-orange-400" />
          <span className="text-4xl font-bold text-orange-400">
            The Portfolio
          </span>
        </div>
        <h2 className="text-2xl font-semibold text-white">
          Your Revenue Leverage Portfolio
        </h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          This is the compound value of coordinating across brands, accounts, and trust — without duplicating effort.
        </p>
      </div>

      {/* Top Summary Strip - Immediate Value */}
      <Card className="bg-slate-900/50 border-slate-800 p-8">
        <div className="text-center space-y-3 mb-6">
          <p className="text-sm text-slate-400">Your current leverage</p>
          <h3 className="text-2xl font-semibold text-white">
            You're influencing <span className="text-orange-400 font-bold">11 parallel sales motions</span> across <span className="text-orange-400 font-bold">5 customers</span>
          </h3>
          <p className="text-slate-400">— without adding headcount.</p>
        </div>
        
        <div className="grid grid-cols-4 gap-6 pt-6 border-t border-slate-800">
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-1">5</div>
            <div className="text-xs text-slate-400">Active Customers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-white mb-1">11</div>
            <div className="text-xs text-slate-400">Brand Relationships</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-400 mb-1">11</div>
            <div className="text-xs text-slate-400">Parallel Sales Motions</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-400 mb-1">$4.2M</div>
            <div className="text-xs text-slate-400">Influenced Pipeline</div>
          </div>
        </div>
      </Card>

      {/* Portfolio Breakdown - 3 Compact Sections */}
      <div className="space-y-4">
        {/* A) Multi-Brand Leverage */}
        <Card className="bg-slate-900/50 border-slate-800 p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center flex-shrink-0">
              <ZapIcon className="w-5 h-5 text-orange-400" />
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">
                  Multi-Brand Leverage
                </h3>
                <p className="text-sm text-slate-400">
                  One relationship → multiple sales cycles
                </p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-slate-800/50 border border-slate-700 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="font-medium text-white">Nike</div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                        <span className="text-[10px] font-bold text-red-400">A</span>
                      </div>
                      <div className="w-5 h-5 rounded bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                        <span className="text-[10px] font-bold text-blue-400">M</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-sm text-orange-400 font-semibold">2 brands</div>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-800/50 border border-slate-700 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="font-medium text-white">JPMorgan Chase</div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                        <span className="text-[10px] font-bold text-red-400">A</span>
                      </div>
                      <div className="w-5 h-5 rounded bg-teal-500/20 border border-teal-500/30 flex items-center justify-center">
                        <span className="text-[10px] font-bold text-teal-400">S</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-sm text-orange-400 font-semibold">2 brands</div>
                </div>
                <div className="flex items-center justify-between p-3 bg-slate-800/50 border border-slate-700 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="font-medium text-white">Walmart</div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-5 h-5 rounded bg-red-500/20 border border-red-500/30 flex items-center justify-center">
                        <span className="text-[10px] font-bold text-red-400">A</span>
                      </div>
                      <div className="w-5 h-5 rounded bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                        <span className="text-[10px] font-bold text-blue-400">M</span>
                      </div>
                      <div className="w-5 h-5 rounded bg-teal-500/20 border border-teal-500/30 flex items-center justify-center">
                        <span className="text-[10px] font-bold text-teal-400">S</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-sm text-orange-400 font-semibold">3 brands</div>
                </div>
              </div>
              <div className="pt-2 border-t border-slate-800">
                <p className="text-sm text-slate-300">
                  <span className="text-orange-400 font-semibold">3 customers</span> active across 2+ brands
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* B) Activation Efficiency */}
        <Card className="bg-slate-900/50 border-slate-800 p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center flex-shrink-0">
              <ShieldCheckIcon className="w-5 h-5 text-green-400" />
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">
                  Activation Efficiency
                </h3>
                <p className="text-sm text-slate-400">
                  Trust replaces discovery
                </p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 bg-slate-800/50 border border-slate-700 rounded-lg text-center">
                  <div className="text-2xl font-bold text-white mb-1">2</div>
                  <div className="text-xs text-slate-400">MSA Coverage</div>
                </div>
                <div className="p-3 bg-slate-800/50 border border-slate-700 rounded-lg text-center">
                  <div className="text-2xl font-bold text-white mb-1">3</div>
                  <div className="text-xs text-slate-400">References</div>
                </div>
                <div className="p-3 bg-slate-800/50 border border-slate-700 rounded-lg text-center">
                  <div className="text-2xl font-bold text-white mb-1">4</div>
                  <div className="text-xs text-slate-400">Delivered</div>
                </div>
              </div>
              <div className="pt-2 border-t border-slate-800">
                <p className="text-sm text-slate-300">
                  <span className="text-orange-400 font-semibold">4 accounts</span> activated without re-discovery
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* C) Coordination Load Reduced */}
        <Card className="bg-slate-900/50 border-slate-800 p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
              <MessageSquareIcon className="w-5 h-5 text-blue-400" />
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">
                  Coordination Load Reduced
                </h3>
                <p className="text-sm text-slate-400">
                  You speak once. Everyone stays aligned.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
                  <div className="text-3xl font-bold text-white mb-1">7</div>
                  <div className="text-xs text-slate-400">Brand AEs coordinated through one surface</div>
                </div>
                <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
                  <div className="text-3xl font-bold text-orange-400 mb-1">0</div>
                  <div className="text-xs text-slate-400">Duplicate discovery calls</div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Monetization Framing - Soft, Executive */}
      <Card className="bg-slate-900/50 border-slate-800 p-8 text-center">
        <div className="space-y-4">
          <div className="w-12 h-12 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center mx-auto">
            <DollarSignIcon className="w-6 h-6 text-orange-400" />
          </div>
          <h3 className="text-2xl font-bold text-white">
            This compounds every quarter.
          </h3>
          <p className="text-lg text-slate-400 max-w-xl mx-auto">
            More brands. More customers. Same effort.
          </p>
          <div className="pt-4">
            <p className="text-sm text-slate-500">
              Portfolio insights expand with full access.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
