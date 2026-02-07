import {
  CheckCircleIcon,
  UnlockIcon,
  ArrowRightIcon,
  UsersIcon,
  ZapIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { HyvaraTrustBadge } from "@/polymet/components/hyvara-trust-badge";

export function HyvaraDemoStepOwnership() {
  return (
    <div className="space-y-12">
      {/* Headline - Lock Opening Moment */}
      <div className="text-center space-y-6 relative">
        {/* Dramatic spotlight glow */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <div className="w-[800px] h-[300px] bg-orange-500/12 blur-[120px] rounded-full" />
        </div>
        
        {/* Unlock Icon Badge */}
        <div className="relative flex justify-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-orange-500/20 to-orange-600/20 border border-orange-500/30 shadow-lg shadow-orange-500/20">
            <UnlockIcon className="w-8 h-8 text-orange-400" />
          </div>
        </div>

        <div className="relative space-y-4">
          <h2 className="text-5xl font-bold text-foreground tracking-tight">
            Overlap becomes leverage.
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real names. Real trust. Real access. Act immediately.
          </p>
        </div>
      </div>

      {/* Single Revelation Card - Centered */}
      <div className="max-w-3xl mx-auto">
        <Card className="bg-card border-orange-500/40 p-10 space-y-8 relative overflow-hidden shadow-2xl shadow-orange-500/20">
          {/* Dramatic glow effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-amber-500/5 to-transparent pointer-events-none" />
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-orange-500/60 to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-orange-500/60 to-transparent" />

          {/* Account Header */}
          <div className="relative">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-foreground">
                  GlobalRetail Corp
                </h3>
                <p className="text-sm text-muted-foreground">
                  Retail • North America • 5,000+ employees
                </p>
              </div>
              <HyvaraTrustBadge tier="high" score={87} size="lg" showLabel />
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />

          {/* Ownership Chain - The Revelation */}
          <div className="relative space-y-4">
            <div className="flex items-center gap-2 mb-6">
              <ZapIcon className="w-5 h-5 text-orange-400" />
              <h4 className="text-lg font-semibold text-foreground">
                Your Direct Path
              </h4>
            </div>

            {/* Brand AE */}
            <div className="group relative">
              <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-orange-500/15 via-orange-500/10 to-transparent border border-orange-500/40 rounded-xl shadow-lg shadow-orange-500/10 transition-all hover:shadow-orange-500/20 hover:border-orange-500/60">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-orange-500/30">
                  SM
                </div>
                <div className="flex-1">
                  <p className="text-base font-semibold text-foreground">
                    Sarah Mitchell
                  </p>
                  <p className="text-sm text-orange-400 font-medium">
                    Brand Account Executive
                  </p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-orange-500/20 border border-orange-500/30 rounded-lg">
                  <CheckCircleIcon className="w-4 h-4 text-orange-400" />
                  <span className="text-xs font-medium text-orange-400">Verified</span>
                </div>
              </div>
              
              {/* Connection Arrow */}
              <div className="flex justify-center py-2">
                <ArrowRightIcon className="w-5 h-5 text-orange-400 rotate-90" />
              </div>
            </div>

            {/* Partner AE */}
            <div className="group relative">
              <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-orange-500/15 via-orange-500/10 to-transparent border border-orange-500/40 rounded-xl shadow-lg shadow-orange-500/10 transition-all hover:shadow-orange-500/20 hover:border-orange-500/60">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-orange-500/30">
                  RC
                </div>
                <div className="flex-1">
                  <p className="text-base font-semibold text-foreground">
                    Robert Chen
                  </p>
                  <p className="text-sm text-orange-400 font-medium">
                    Partner Account Executive
                  </p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-orange-500/20 border border-orange-500/30 rounded-lg">
                  <CheckCircleIcon className="w-4 h-4 text-orange-400" />
                  <span className="text-xs font-medium text-orange-400">Verified</span>
                </div>
              </div>
              
              {/* Connection Arrow */}
              <div className="flex justify-center py-2">
                <ArrowRightIcon className="w-5 h-5 text-orange-400 rotate-90" />
              </div>
            </div>

            {/* Presales Team */}
            <div className="group relative">
              <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-orange-500/15 via-orange-500/10 to-transparent border border-orange-500/40 rounded-xl shadow-lg shadow-orange-500/10 transition-all hover:shadow-orange-500/20 hover:border-orange-500/60">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-popover to-popover/80 border-2 border-orange-500/30 flex items-center justify-center shadow-lg">
                  <UsersIcon className="w-7 h-7 text-foreground" />
                </div>
                <div className="flex-1">
                  <p className="text-base font-semibold text-foreground">
                    Presales Team
                  </p>
                  <p className="text-sm text-muted-foreground">
                    2 Solutions Architects • 1 Sales Engineer
                  </p>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-orange-500/20 border border-orange-500/30 rounded-lg">
                  <CheckCircleIcon className="w-4 h-4 text-orange-400" />
                  <span className="text-xs font-medium text-orange-400">Ready</span>
                </div>
              </div>
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-orange-500/40 to-transparent" />

          {/* Action Enablement Message */}
          <div className="relative bg-gradient-to-r from-orange-500/10 to-transparent border border-orange-500/30 rounded-xl p-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center">
                <ZapIcon className="w-5 h-5 text-orange-400" />
              </div>
              <div className="space-y-2">
                <p className="text-base font-semibold text-foreground">
                  Why this removes hesitation
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  You know Sarah owns this account. Her trust score is high. You can reach out directly with confidence—no cold outreach, no guessing, no friction. The path is clear.
                </p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Bottom Impact Statement */}
      <div className="max-w-2xl mx-auto">
        <div className="text-center space-y-4 p-8 bg-gradient-to-r from-transparent via-orange-500/5 to-transparent border-y border-orange-500/20">
          <p className="text-lg text-foreground leading-relaxed">
            <span className="text-orange-400 font-bold">This is the shortcut.</span>{" "}
            Overlap that was noise becomes a clear signal to act. Speed replaces uncertainty.
          </p>
        </div>
      </div>
    </div>
  );
}
