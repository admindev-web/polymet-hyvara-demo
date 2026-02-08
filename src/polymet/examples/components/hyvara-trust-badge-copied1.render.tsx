import { BrowserRouter } from "react-router-dom";
import { HyvaraTrustBadge } from "@/polymet/components/hyvara-trust-badge-copied1";

export default function HyvaraTrustBadgeRender() {
  return (
    <BrowserRouter>
      <div className="p-8 space-y-8 bg-slate-950 min-h-screen">
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white">Trust Badge Variants</h2>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-medium text-slate-400 mb-2">
                High Trust
              </h3>
              <div className="flex items-center gap-4">
                <HyvaraTrustBadge tier="high" score={92} size="sm" />
                <HyvaraTrustBadge tier="high" score={92} size="md" />
                <HyvaraTrustBadge tier="high" score={92} size="lg" />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-slate-400 mb-2">
                Medium Trust
              </h3>
              <div className="flex items-center gap-4">
                <HyvaraTrustBadge tier="medium" score={68} size="sm" />
                <HyvaraTrustBadge tier="medium" score={68} size="md" />
                <HyvaraTrustBadge tier="medium" score={68} size="lg" />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-slate-400 mb-2">
                Low Trust
              </h3>
              <div className="flex items-center gap-4">
                <HyvaraTrustBadge tier="low" score={42} size="sm" />
                <HyvaraTrustBadge tier="low" score={42} size="md" />
                <HyvaraTrustBadge tier="low" score={42} size="lg" />
              </div>
            </div>

            <div>
              <h3 className="text-sm font-medium text-slate-400 mb-2">
                Without Label
              </h3>
              <div className="flex items-center gap-4">
                <HyvaraTrustBadge
                  tier="high"
                  score={92}
                  size="md"
                  showLabel={false}
                />
                <HyvaraTrustBadge
                  tier="medium"
                  score={68}
                  size="md"
                  showLabel={false}
                />
                <HyvaraTrustBadge
                  tier="low"
                  score={42}
                  size="md"
                  showLabel={false}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}
