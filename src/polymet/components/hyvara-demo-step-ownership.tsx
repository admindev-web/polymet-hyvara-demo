import {
  CheckCircleIcon,
  UserIcon,
  UsersIcon,
  XCircleIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { HyvaraTrustBadge } from "@/polymet/components/hyvara-trust-badge";

export function HyvaraDemoStepOwnership() {
  return (
    <div className="space-y-8">
      {/* Headline */}
      <div className="text-center space-y-4 relative">
        {/* Subtle spotlight glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <div className="w-[500px] h-[200px] bg-orange-500/8 blur-[80px] rounded-full" />
        </div>
        <h2 className="relative text-4xl font-bold text-foreground">
          Ownership clarity unlocks action.
        </h2>
        <p className="relative text-xl text-muted-foreground max-w-3xl mx-auto">
          The first breakthrough: knowing who owns the account on both sides.
        </p>
      </div>

      {/* Side-by-Side Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {/* Before - Hidden Ownership */}
        <Card className="bg-card border-border p-8 space-y-6 shadow-lg">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <XCircleIcon className="w-5 h-5 text-red-400" />
              <h3 className="text-2xl font-bold text-foreground">Before</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Traditional overlap systems
            </p>
          </div>

          {/* Account Card - Before */}
          <div className="bg-background border border-border rounded-xl p-6 space-y-4">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h4 className="text-lg font-semibold text-foreground">
                  GlobalRetail Corp
                </h4>
                <p className="text-sm text-muted-foreground">
                  Retail • North America • 5,000+ employees
                </p>
              </div>
              <Badge
                variant="outline"
                className="border-border text-muted-foreground"
              >
                Matched
              </Badge>
            </div>

            <div className="h-px bg-border" />

            {/* Hidden Ownership */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-card border border-border rounded-lg">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                  <UserIcon className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    Brand Account Owner
                  </p>
                  <p className="text-xs text-muted-foreground/60">Hidden</p>
                </div>
                <XCircleIcon className="w-4 h-4 text-red-400" />
              </div>

              <div className="flex items-center gap-3 p-3 bg-card border border-border rounded-lg">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                  <UserIcon className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    Partner Account Owner
                  </p>
                  <p className="text-xs text-muted-foreground/60">Hidden</p>
                </div>
                <XCircleIcon className="w-4 h-4 text-red-400" />
              </div>

              <div className="flex items-center gap-3 p-3 bg-card border border-border rounded-lg opacity-50">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                  <UsersIcon className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-muted-foreground">
                    Presales Resources
                  </p>
                  <p className="text-xs text-muted-foreground/60">Unknown</p>
                </div>
                <XCircleIcon className="w-4 h-4 text-red-400" />
              </div>
            </div>

            {/* No Action Path */}
            <div className="pt-4 border-t border-border">
              <div className="flex items-center gap-2 text-muted-foreground">
                <XCircleIcon className="w-4 h-4" />
                <p className="text-sm">No clear contact path</p>
              </div>
            </div>
          </div>

          {/* Problems List */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              The Problem
            </p>
            <ul className="space-y-2 text-sm text-muted-foreground">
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
        <Card className="bg-card border-orange-500/30 p-8 space-y-6 relative overflow-hidden shadow-lg shadow-orange-500/10">
          {/* Subtle glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/8 via-amber-500/5 to-transparent pointer-events-none" />
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-orange-500/40 via-amber-500/40 to-transparent" />

          <div className="relative space-y-2">
            <div className="flex items-center gap-2">
              <CheckCircleIcon className="w-5 h-5 text-orange-400" />
              <h3 className="text-2xl font-bold text-foreground">With Hyvara</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Identity and ownership revealed
            </p>
          </div>

          {/* Account Card - After */}
          <div className="relative bg-popover border border-orange-500/30 rounded-xl p-6 space-y-4 shadow-md">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h4 className="text-lg font-semibold text-foreground">
                  GlobalRetail Corp
                </h4>
                <p className="text-sm text-muted-foreground">
                  Retail • North America • 5,000+ employees
                </p>
              </div>
              <HyvaraTrustBadge tier="high" score={87} size="md" showLabel />
            </div>

            <div className="h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />

            {/* Revealed Ownership */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-orange-500/10 to-card border border-orange-500/30 rounded-lg shadow-sm">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-semibold text-sm shadow-md">
                  SM
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">
                    Sarah Mitchell
                  </p>
                  <p className="text-xs text-orange-400">
                    Brand Account Executive
                  </p>
                </div>
                <CheckCircleIcon className="w-4 h-4 text-orange-400" />
              </div>

              <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-orange-500/10 to-card border border-orange-500/30 rounded-lg shadow-sm">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-semibold text-sm shadow-md">
                  RC
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">Robert Chen</p>
                  <p className="text-xs text-orange-400">
                    Partner Account Executive
                  </p>
                </div>
                <CheckCircleIcon className="w-4 h-4 text-orange-400" />
              </div>

              <div className="flex items-center gap-3 p-3 bg-gradient-to-r from-orange-500/10 to-card border border-orange-500/30 rounded-lg shadow-sm">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-muted to-muted/80 flex items-center justify-center">
                  <UsersIcon className="w-5 h-5 text-foreground" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">
                    Presales Team
                  </p>
                  <p className="text-xs text-muted-foreground">
                    2 Solutions Architects • 1 Sales Engineer
                  </p>
                </div>
                <CheckCircleIcon className="w-4 h-4 text-orange-400" />
              </div>
            </div>

            {/* Clear Action Path */}
            <div className="pt-4 border-t border-orange-500/30">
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
            <ul className="space-y-2 text-sm text-foreground">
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
        <Card className="bg-card border-border p-6 shadow-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-500/5 to-transparent pointer-events-none" />
          <p className="relative text-center text-foreground leading-relaxed">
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
