import {
  ArchiveIcon,
  ShieldCheckIcon,
  FileTextIcon,
  ClockIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { HyvaraTrustBadge } from "@/polymet/components/hyvara-trust-badge-copied2";

export function HyvaraDemoStepMemory() {
  return (
    <div className="space-y-8">
      {/* Narrative Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-purple-500/10 border border-purple-500/20 rounded-full">
          <ArchiveIcon className="w-6 h-6 text-purple-400" />
          <span className="text-4xl font-bold text-purple-400">The Memory</span>
        </div>
        <h2 className="text-2xl font-semibold text-white">
          Context Preserved, Relationships Maintained
        </h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Hyvara remembers the relationship, even when people change.
          <br />
          Trust snapshots and decision context survive AE transitions.
        </p>
      </div>

      {/* Trust Snapshot */}
      <Card className="bg-slate-900/50 border-slate-800 p-6">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <ShieldCheckIcon className="w-5 h-5 text-purple-400" />
              <h3 className="text-lg font-semibold text-white">
                Trust Snapshot (Frozen)
              </h3>
            </div>
            <p className="text-sm text-slate-400">
              Captured at match creation - immutable record of why this partner
              was selected
            </p>
          </div>
          <Badge
            variant="outline"
            className="border-purple-500/30 text-purple-400 bg-purple-500/5"
          >
            Jan 15, 2024
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Trust Score at Match */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="https://github.com/yusufhilmi.png"
                alt="Marcus Rodriguez"
                className="w-12 h-12 rounded-full"
              />

              <div>
                <div className="font-semibold text-white">Marcus Rodriguez</div>
                <div className="text-sm text-slate-400">Accenture</div>
              </div>
            </div>
            <HyvaraTrustBadge
              tier="high"
              score={92}
              size="lg"
              showLabel={true}
            />
          </div>

          {/* Trust Dimensions */}
          <div className="space-y-3">
            <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">
              Trust Dimensions at Match
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Account Strength</span>
                <span className="text-white font-medium">95/100</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Partner Reputation</span>
                <span className="text-white font-medium">92/100</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Engagement Depth</span>
                <span className="text-white font-medium">88/100</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">Verification Confidence</span>
                <span className="text-white font-medium">94/100</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Decision Context */}
      <Card className="bg-slate-900/50 border-slate-800 p-6">
        <div className="flex items-center gap-2 mb-4">
          <FileTextIcon className="w-5 h-5 text-purple-400" />
          <h3 className="text-lg font-semibold text-white">Decision Context</h3>
        </div>

        <div className="space-y-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
            <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2">
              Selection Rationale
            </div>
            <p className="text-sm text-slate-300">
              "Selected Marcus Rodriguez (Accenture) as Primary Partner for
              GlobalRetail Corp AEM implementation based on longest Adobe tenure
              (8 years), highest verified delivery success in Retail sector,
              existing MSA reducing legal friction, and 45 certified AEM
              architects providing deep technical expertise."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
              <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2">
                Selected By
              </div>
              <div className="flex items-center gap-2">
                <img
                  src="https://github.com/kdrnp.png"
                  alt="Sarah Chen"
                  className="w-8 h-8 rounded-full"
                />

                <div>
                  <div className="text-sm font-medium text-white">
                    Sarah Chen
                  </div>
                  <div className="text-xs text-slate-400">
                    Brand Account Executive
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
              <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2">
                Account Context
              </div>
              <div className="text-sm text-slate-300">GlobalRetail Corp</div>
              <div className="text-xs text-slate-400">
                $2.5M AEM Implementation
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Relationship Timeline */}
      <Card className="bg-slate-900/50 border-slate-800 p-6">
        <div className="flex items-center gap-2 mb-4">
          <ClockIcon className="w-5 h-5 text-purple-400" />
          <h3 className="text-lg font-semibold text-white">
            Relationship Timeline
          </h3>
        </div>

        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-purple-600" />
              <div className="w-0.5 h-full bg-slate-800" />
            </div>
            <div className="flex-1 pb-6">
              <div className="text-sm font-medium text-white mb-1">
                Match Established
              </div>
              <div className="text-xs text-slate-400 mb-2">Jan 15, 2024</div>
              <div className="text-xs text-slate-500">
                Trust Score: 92 (High)
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-purple-600" />
              <div className="w-0.5 h-full bg-slate-800" />
            </div>
            <div className="flex-1 pb-6">
              <div className="text-sm font-medium text-white mb-1">
                Account Assigned
              </div>
              <div className="text-xs text-slate-400 mb-2">Jan 15, 2024</div>
              <div className="text-xs text-slate-500">
                GlobalRetail Corp - Primary Lead
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-purple-600" />
              <div className="w-0.5 h-full bg-slate-800" />
            </div>
            <div className="flex-1 pb-6">
              <div className="text-sm font-medium text-white mb-1">
                First Meeting
              </div>
              <div className="text-xs text-slate-400 mb-2">Jan 16, 2024</div>
              <div className="text-xs text-slate-500">
                Discovery call completed
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-orange-500 to-orange-600" />
            </div>
            <div className="flex-1">
              <div className="text-sm font-medium text-white mb-1">
                Active Coordination
              </div>
              <div className="text-xs text-slate-400 mb-2">Ongoing</div>
              <div className="text-xs text-slate-500">
                Last touch: 2 days ago
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Value Statement */}
      <Card className="bg-white border-slate-300 p-6">
        <div className="flex items-start gap-3">
          <ArchiveIcon className="w-5 h-5 text-purple-600 mt-0.5" />
          <div className="space-y-2">
            <h4 className="font-semibold text-slate-900">What This Enables</h4>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>
                • Trust snapshot frozen at match creation - immutable record
              </li>
              <li>
                • Decision context preserved - new AEs understand "why this
                partner"
              </li>
              <li>
                • Relationship timeline maintained - continuity across AE
                transitions
              </li>
              <li>
                • No institutional knowledge loss when people change roles
              </li>
              <li>• Partners maintain relationship even as Brand AEs rotate</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
