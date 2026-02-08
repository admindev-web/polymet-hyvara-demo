import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  UserIcon,
  BuildingIcon,
  ShieldCheckIcon,
  ArrowRightIcon,
  CheckCircleIcon,
  UsersIcon,
} from "lucide-react";
import { HyvaraTrustBadge } from "@/polymet/components/hyvara-trust-badge";

export function HyvaraDemoStepOwnershipBrand() {
  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 shadow-xl shadow-orange-500/50 mb-4">
          <UsersIcon className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-4xl font-bold text-white">
          Identity revealed. Action unlocked.
        </h2>
        <p className="text-xl text-slate-400 max-w-3xl mx-auto">
          See who owns the account on both sides. No more guessing who to engage.
        </p>
      </div>

      {/* Before/After Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Before - Opaque */}
        <div className="bg-slate-900/50 border-2 border-slate-800 rounded-2xl p-8 space-y-6">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-red-500/20 border border-red-500/50 flex items-center justify-center">
              <span className="text-red-400 font-bold text-sm">Before</span>
            </div>
            <h3 className="text-xl font-bold text-white">Without Hyvara</h3>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl">
              <p className="text-sm text-slate-400 mb-2">Account</p>
              <p className="text-lg font-bold text-white">GlobalRetail Corp</p>
            </div>

            <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl opacity-50">
              <p className="text-sm text-slate-400 mb-2">Brand AE (You)</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
                  <UserIcon className="w-5 h-5 text-slate-500" />
                </div>
                <div>
                  <p className="text-base font-semibold text-slate-500">???</p>
                  <p className="text-xs text-slate-600">Unknown</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl opacity-30">
              <p className="text-sm text-slate-400 mb-2">Partner AE</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
                  <UserIcon className="w-5 h-5 text-slate-500" />
                </div>
                <div>
                  <p className="text-base font-semibold text-slate-500">???</p>
                  <p className="text-xs text-slate-600">Unknown</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-700">
            <p className="text-sm text-slate-500 italic">
              "Who owns this account at the partner? I need to find someone..."
            </p>
          </div>
        </div>

        {/* After - Clear */}
        <div className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 border-2 border-orange-500/50 rounded-2xl p-8 space-y-6 shadow-2xl shadow-orange-500/20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-green-500/20 border border-green-500/50 flex items-center justify-center">
              <CheckCircleIcon className="w-5 h-5 text-green-400" />
            </div>
            <h3 className="text-xl font-bold text-white">With Hyvara</h3>
          </div>

          <div className="space-y-4">
            <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-xl">
              <p className="text-sm text-slate-400 mb-2">Account</p>
              <div className="flex items-center justify-between">
                <p className="text-lg font-bold text-white">GlobalRetail Corp</p>
                <Badge className="bg-orange-500/20 text-orange-300 border-orange-500/50">
                  $2.5M Opportunity
                </Badge>
              </div>
              <div className="flex items-center gap-4 mt-3 text-sm text-slate-400">
                <div className="flex items-center gap-1">
                  <BuildingIcon className="w-4 h-4" />
                  <span>Retail</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>North America</span>
                </div>
                <div className="flex items-center gap-1">
                  <span>5,000+ employees</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-br from-orange-500/10 to-orange-600/5 border border-orange-500/30 rounded-xl">
              <p className="text-sm text-orange-300 mb-3 font-semibold">Brand AE (You)</p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold shadow-lg shadow-orange-500/40">
                  SM
                </div>
                <div>
                  <p className="text-base font-bold text-white">Sarah Mitchell</p>
                  <p className="text-xs text-slate-400">Adobe Account Executive</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-br from-blue-500/10 to-blue-600/5 border border-blue-500/30 rounded-xl">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-blue-300 font-semibold">Partner AE</p>
                <HyvaraTrustBadge tier="high" score={94} size="sm" showLabel={false} />
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/40">
                  MR
                </div>
                <div>
                  <p className="text-base font-bold text-white">Marcus Rodriguez</p>
                  <p className="text-xs text-slate-400">Accenture Partner AE</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <Badge className="bg-green-500/20 text-green-300 border-green-500/50 text-xs">
                  MSA Active
                </Badge>
                <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/50 text-xs">
                  Previously Delivered
                </Badge>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-700">
            <Button className="w-full bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:via-amber-600 hover:to-orange-700 shadow-sm shadow-orange-500/20">
              Request Introduction
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>

      {/* Value Proposition */}
      <div className="bg-gradient-to-r from-orange-950/40 via-orange-900/30 to-orange-950/40 border border-orange-500/30 rounded-2xl p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center">
              <ShieldCheckIcon className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white mb-2">
                Verified Ownership
              </h4>
              <p className="text-sm text-slate-400">
                See who owns the account on both sides with trust verification
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center">
              <UsersIcon className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white mb-2">
                Clear Connection Path
              </h4>
              <p className="text-sm text-slate-400">
                Request introductions directly through verified channels
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center">
              <CheckCircleIcon className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white mb-2">
                Trust Signals
              </h4>
              <p className="text-sm text-slate-400">
                See MSA status, delivery history, and partner capabilities
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Message */}
      <div className="text-center">
        <p className="text-lg text-orange-400 font-semibold">
          No more hunting for the right contact. Ownership is clear.
        </p>
      </div>
    </div>
  );
}
