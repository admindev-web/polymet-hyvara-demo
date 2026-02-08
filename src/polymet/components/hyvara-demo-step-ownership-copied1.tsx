import {
  CheckCircleIcon,
  UserIcon,
  UsersIcon,
  XCircleIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { HyvaraTrustBadge } from "@/polymet/components/hyvara-trust-badge-copied3";

export function HyvaraDemoStepOwnership() {
  return (
    <div className="space-y-8">
      {/* Headline */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl font-bold text-white">
          Ownership clarity unlocks action.
        </h2>
        <p className="text-xl text-slate-400 max-w-3xl mx-auto">
          The first breakthrough: knowing who owns the account on both sides.
        </p>
      </div>

      {/* Side-by-Side Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Before - Hidden Ownership */}
        <Card className="bg-slate-900/50 border-slate-800 p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <XCircleIcon className="w-5 h-5 text-red-400" />
              <h3 className="text-2xl font-bold text-white">Before</h3>
            </div>
            <p className="text-sm text-slate-400">
              Traditional overlap systems
            </p>
          </div>

          {/* Account Card - Before */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h4 className="text-lg font-semibold text-white">
                  GlobalRetail Corp
                </h4>
                <p className="text-sm text-slate-400">
                  Retail • North America • 5,000+ employees
                </p>
              </div>
              <Badge
                variant="outline"
                className="border-slate-700 text-slate-400"
              >
                Matched
              </Badge>
            </div>

            <div className="h-px bg-slate-800" />

            {/* Hidden Ownership */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
                  <UserIcon className="w-5 h-5 text-slate-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-500">
                    Brand Account Owner
                  </p>
                  <p className="text-xs text-slate-600">Hidden</p>
                </div>
                <XCircleIcon className="w-4 h-4 text-red-400" />
              </div>

              <div className="flex items-center gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
                  <UserIcon className="w-5 h-5 text-slate-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-500">
                    Partner Account Owner
                  </p>
                  <p className="text-xs text-slate-600">Hidden</p>
                </div>
                <XCircleIcon className="w-4 h-4 text-red-400" />
              </div>

              <div className="flex items-center gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded-lg opacity-50">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
                  <UsersIcon className="w-5 h-5 text-slate-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-500">
                    Presales Resources
                  </p>
                  <p className="text-xs text-slate-600">Unknown</p>
                </div>
                <XCircleIcon className="w-4 h-4 text-red-400" />
              </div>
            </div>

            {/* No Action Path */}
            <div className="pt-4 border-t border-slate-800">
              <div className="flex items-center gap-2 text-slate-500">
                <XCircleIcon className="w-4 h-4" />
                <p className="text-sm">No clear contact path</p>
              </div>
            </div>
          </div>

          {/* Problems List */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              The Problem
            </p>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5">•</span>
                <span>Can't reach the right person</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5">•</span>
                <span>No trust signal to act on</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400 mt-0.5">•</span>
                <span>Overlap becomes noise</span>
              </li>
            </ul>
          </div>
        </Card>

        {/* After - With Hyvara */}
        <Card className="bg-gradient-to-br from-slate-900 via-slate-900 to-orange-950/20 border-orange-900/30 p-8 space-y-6 relative overflow-hidden">
          {/* Subtle glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent pointer-events-none" />

          <div className="relative space-y-2">
            <div className="flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-orange-400" />
              <h3 className="text-2xl font-bold text-white">With Hyvara</h3>
            </div>
            <p className="text-sm text-slate-400">
              Identity and ownership revealed
            </p>
          </div>

          {/* Account Card - After */}
          <div className="relative bg-slate-950 border border-orange-900/30 rounded-xl p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h4 className="text-lg font-semibold text-white">
                  GlobalRetail Corp
                </h4>
                <p className="text-sm text-slate-400">
                  Retail • North America • 5,000+ employees
                </p>
              </div>
              <HyvaraTrustBadge tier="high" score={87} size="md" showLabel />
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-orange-900/30 to-transparent" />

            {/* Revealed Ownership */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-orange-950/20 to-slate-900/50 border border-orange-900/30 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-semibold text-sm">
                  SM
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">
                    Sarah Mitchell
                  </p>
                  <p className="text-xs text-orange-400">
                    Brand Account Executive
                  </p>
                </div>
                <CheckCircleIcon className="w-4 h-4 text-orange-400" />
              </div>

              <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-orange-950/20 to-slate-900/50 border border-orange-900/30 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-semibold text-sm">
                  RC
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">Robert Chen</p>
                  <p className="text-xs text-orange-400">
                    Partner Account Executive
                  </p>
                </div>
                <CheckCircleIcon className="w-4 h-4 text-orange-400" />
              </div>

              <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-orange-950/20 to-slate-900/50 border border-orange-900/30 rounded-lg">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center">
                  <UsersIcon className="w-5 h-5 text-slate-300" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-white">
                    Presales Team
                  </p>
                  <p className="text-xs text-slate-400">
                    2 Solutions Architects • 1 Sales Engineer
                  </p>
                </div>
                <CheckCircleIcon className="w-4 h-4 text-orange-400" />
              </div>
            </div>

            {/* Clear Action Path */}
            <div className="pt-4 border-t border-orange-900/30">
              <div className="flex items-center gap-2 text-orange-400">
                <CheckCircleIcon className="w-4 h-4" />
                <p className="text-sm font-medium">
                  Clear contact path established
                </p>
              </div>
            </div>
          </div>

          {/* Benefits List */}
          <div className="relative space-y-2">
            <p className="text-xs font-semibold text-orange-400 uppercase tracking-wider">
              The Breakthrough
            </p>
            <ul className="space-y-2 text-sm text-slate-300">
              <li className="flex items-start gap-2">
                <span className="text-orange-400 mt-0.5">•</span>
                <span>Know exactly who to contact</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-400 mt-0.5">•</span>
                <span>Trust signal guides prioritization</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-orange-400 mt-0.5">•</span>
                <span>Presales resources visible upfront</span>
              </li>
            </ul>
          </div>
        </Card>
      </div>

      {/* Bottom Insight */}
      <div className="max-w-3xl mx-auto">
        <Card className="bg-slate-900/30 border-slate-800 p-6">
          <p className="text-center text-slate-300 leading-relaxed">
            <span className="text-orange-400 font-semibold">
              For Partner AEs:
            </span>{" "}
            This is the moment overlap becomes actionable. You see the Brand
            AE's name, their trust tier, and can reach out with confidence—no
            more guessing who owns the account.
          </p>
        </Card>
      </div>
    </div>
  );
}
