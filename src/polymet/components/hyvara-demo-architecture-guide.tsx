import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRightIcon,
  BuildingIcon,
  UsersIcon,
  LayoutIcon,
  ComponentIcon,
} from "lucide-react";

export function HyvaraDemoArchitectureGuide() {
  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-white">
          Hyvara Demo Architecture
        </h2>
        <p className="text-slate-400">
          Dual-flow structure with independent Brand and Partner paths
        </p>
      </div>

      {/* Architecture Diagram */}
      <Card className="bg-slate-900/50 border-slate-800 p-8">
        <div className="space-y-8">
          {/* Entry Point */}
          <div className="flex flex-col items-center">
            <div className="px-6 py-3 bg-gradient-to-r from-orange-500/20 to-amber-500/20 border border-orange-500/30 rounded-lg">
              <div className="flex items-center gap-3">
                <LayoutIcon className="w-5 h-5 text-orange-400" />
                <div>
                  <div className="font-semibold text-white">Entry Page</div>
                  <code className="text-xs text-slate-400">/demo</code>
                </div>
              </div>
            </div>
            <div className="h-12 w-px bg-slate-700 my-2" />
            <div className="text-sm text-slate-400">Choose Your Path</div>
            <div className="h-12 w-px bg-slate-700 my-2" />
          </div>

          {/* Split Flows */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Brand AE Flow */}
            <div className="space-y-4">
              <div className="flex items-center justify-center">
                <div className="px-6 py-3 bg-slate-800/50 border-2 border-orange-500 rounded-lg">
                  <div className="flex items-center gap-3">
                    <BuildingIcon className="w-5 h-5 text-orange-400" />
                    <div>
                      <div className="font-semibold text-white">
                        Brand AE Demo
                      </div>
                      <code className="text-xs text-slate-400">
                        /demo/brand
                      </code>
                    </div>
                  </div>
                </div>
              </div>

              <Card className="bg-slate-800/30 border-slate-700 p-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <ComponentIcon className="w-4 h-4 text-orange-400" />
                    <span className="text-sm font-semibold text-white">
                      9 Step Components
                    </span>
                  </div>
                  <ul className="space-y-1 text-xs text-slate-400">
                    <li>• Problem (Brand perspective)</li>
                    <li>• Ownership</li>
                    <li>• Ingestion</li>
                    <li>• Trust</li>
                    <li>• Decision</li>
                    <li>• Connection</li>
                    <li>• Memory</li>
                    <li>• Portfolio</li>
                    <li>• Value Recap</li>
                  </ul>
                </div>
              </Card>

              <div className="text-center">
                <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                  Independent Flow
                </Badge>
              </div>
            </div>

            {/* Partner AE Flow */}
            <div className="space-y-4">
              <div className="flex items-center justify-center">
                <div className="px-6 py-3 bg-slate-800/50 border-2 border-orange-500 rounded-lg">
                  <div className="flex items-center gap-3">
                    <UsersIcon className="w-5 h-5 text-orange-400" />
                    <div>
                      <div className="font-semibold text-white">
                        Partner AE Demo
                      </div>
                      <code className="text-xs text-slate-400">
                        /demo/partner
                      </code>
                    </div>
                  </div>
                </div>
              </div>

              <Card className="bg-slate-800/30 border-slate-700 p-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <ComponentIcon className="w-4 h-4 text-orange-400" />
                    <span className="text-sm font-semibold text-white">
                      9 Step Components
                    </span>
                  </div>
                  <ul className="space-y-1 text-xs text-slate-400">
                    <li>• Problem (Partner perspective)</li>
                    <li>• Ownership</li>
                    <li>• Ingestion</li>
                    <li>• Trust</li>
                    <li>• Decision</li>
                    <li>• Connection</li>
                    <li>• Memory</li>
                    <li>• Portfolio</li>
                    <li>• Value Recap</li>
                  </ul>
                </div>
              </Card>

              <div className="text-center">
                <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30">
                  Independent Flow
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Key Principles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-slate-900/50 border-slate-800 p-6">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center border border-orange-500/30">
              <svg
                className="w-5 h-5 text-orange-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-2">
                Separation of Concerns
              </h3>
              <p className="text-sm text-slate-400">
                Each flow is independent and can evolve separately without
                affecting the other
              </p>
            </div>
          </div>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800 p-6">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center border border-orange-500/30">
              <svg
                className="w-5 h-5 text-orange-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-2">
                Shared Primitives Only
              </h3>
              <p className="text-sm text-slate-400">
                Only low-level UI components (badges, buttons, cards) are
                shared between flows
              </p>
            </div>
          </div>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800 p-6">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center border border-orange-500/30">
              <svg
                className="w-5 h-5 text-orange-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
                />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-2">
                Product Blueprint
              </h3>
              <p className="text-sm text-slate-400">
                Demo structure mirrors actual product architecture, not just a
                visual demo
              </p>
            </div>
          </div>
        </Card>
      </div>

      {/* Migration Note */}
      <Card className="bg-blue-950/20 border-blue-800 p-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-500/30 flex-shrink-0">
            <ArrowRightIcon className="w-5 h-5 text-blue-400" />
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold text-blue-400">Migration Complete</h3>
            <p className="text-sm text-slate-300">
              The original demo page with role-based conditionals has been
              replaced with three new pages:
            </p>
            <ul className="space-y-1 text-sm text-slate-400">
              <li>
                • <code className="text-blue-400">hyvara-demo-entry</code> -
                Role selection landing page
              </li>
              <li>
                • <code className="text-blue-400">hyvara-demo-brand</code> -
                Brand AE demo flow
              </li>
              <li>
                • <code className="text-blue-400">hyvara-demo-partner</code> -
                Partner AE demo flow
              </li>
            </ul>
            <p className="text-sm text-slate-400 italic mt-2">
              The role switcher is no longer used. Each flow is now a separate,
              independent experience.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
