import { BrowserRouter } from "react-router-dom";
import { HyvaraMSABadge } from "@/polymet/components/hyvara-msa-badge-copied";

export default function HyvaraMSABadgeRender() {
  return (
    <BrowserRouter>
      <div className="p-8 bg-slate-950 min-h-screen">
        <div className="max-w-4xl mx-auto space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">
              MSA Coverage Badge
            </h2>
            <p className="text-slate-400">
              Master Services Agreement status indicator - a major partner
              differentiator
            </p>
          </div>

          <div className="space-y-6">
            <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl space-y-4">
              <h3 className="text-lg font-semibold text-white">
                Status Variants
              </h3>
              <div className="flex flex-wrap gap-4">
                <HyvaraMSABadge
                  status="active"
                  verificationState="artifact-backed"
                />
                <HyvaraMSABadge
                  status="in-progress"
                  verificationState="self-asserted"
                />
                <HyvaraMSABadge status="none" showDetails />
              </div>
            </div>

            <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl space-y-4">
              <h3 className="text-lg font-semibold text-white">Sizes</h3>
              <div className="flex flex-wrap items-center gap-4">
                <HyvaraMSABadge status="active" size="sm" />
                <HyvaraMSABadge status="active" size="md" />
                <HyvaraMSABadge status="active" size="lg" />
              </div>
            </div>

            <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl space-y-4">
              <h3 className="text-lg font-semibold text-white">With Details</h3>
              <HyvaraMSABadge
                status="active"
                verificationState="artifact-backed"
                effectiveDate="2023-06-01"
                expirationDate="2025-06-01"
                notes="Master Services Agreement for Adobe Commerce implementation and support"
                showDetails
              />
            </div>

            <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl space-y-4">
              <h3 className="text-lg font-semibold text-white">
                Verification States
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-4">
                  <HyvaraMSABadge
                    status="active"
                    verificationState="artifact-backed"
                  />
                  <span className="text-sm text-slate-400">
                    Artifact-backed (verified documents)
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <HyvaraMSABadge
                    status="active"
                    verificationState="admin-approved"
                  />
                  <span className="text-sm text-slate-400">Admin-approved</span>
                </div>
                <div className="flex items-center gap-4">
                  <HyvaraMSABadge
                    status="active"
                    verificationState="system-derived"
                  />
                  <span className="text-sm text-slate-400">System-derived</span>
                </div>
                <div className="flex items-center gap-4">
                  <HyvaraMSABadge
                    status="active"
                    verificationState="self-asserted"
                  />
                  <span className="text-sm text-slate-400">Self-reported</span>
                </div>
              </div>
            </div>

            <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
              <h3 className="text-lg font-semibold text-white mb-4">
                MSA Coverage Impact
              </h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li>• Feeds Verification & Confidence dimension only</li>
                <li>• Does NOT inflate overall trust score</li>
                <li>• Reduces perceived legal friction for Brand AEs</li>
                <li>• Major partner differentiator in selection</li>
                <li>• Visually highlighted in match cards and profiles</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}
