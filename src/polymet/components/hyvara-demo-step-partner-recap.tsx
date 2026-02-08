import {
  HandshakeIcon,
  TrendingUpIcon,
  RepeatIcon,
  DatabaseIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface HyvaraDemoStepPartnerRecapProps {
  onActivate?: () => void;
  onViewPricing?: () => void;
}

export function HyvaraDemoStepPartnerRecap({
  onActivate,
  onViewPricing,
}: HyvaraDemoStepPartnerRecapProps) {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold text-white">
          Your Partner Advantage
        </h1>
        <p className="text-xl text-slate-300 font-medium">
          You don't sell harder. You trade smarter.
        </p>
        <p className="text-base text-slate-400 max-w-2xl mx-auto">
          Hyvara turns partner access, proof, and delivery history into deal momentum.
        </p>
      </div>

      {/* Value Tiles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {/* Tile 1 - Access is the currency */}
        <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-orange-500/30 transition-all duration-300 group">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <HandshakeIcon className="w-6 h-6 text-orange-400" />
            </div>
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-white">
                Access is the currency
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Inbound engagement from Brand AEs — not cold outreach.
                You engage when you reduce their risk.
              </p>
            </div>
          </div>
        </div>

        {/* Tile 2 - You trade proof for momentum */}
        <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-orange-500/30 transition-all duration-300 group">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <TrendingUpIcon className="w-6 h-6 text-orange-400" />
            </div>
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-white">
                You trade proof for momentum
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                SME readiness, references, and prior delivery unlock faster decisions.
              </p>
            </div>
          </div>
        </div>

        {/* Tile 3 - One relationship, multiple sales cycles */}
        <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-orange-500/30 transition-all duration-300 group">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <RepeatIcon className="w-6 h-6 text-orange-400" />
            </div>
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-white">
                One relationship, multiple sales cycles
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                The same customer relationship fuels Adobe, Microsoft, and ServiceNow motions in parallel.
              </p>
            </div>
          </div>
        </div>

        {/* Tile 4 - Institutional memory works for you */}
        <div className="p-8 bg-slate-900/50 border border-slate-800 rounded-xl hover:border-orange-500/30 transition-all duration-300 group">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/20 border border-orange-500/30 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <DatabaseIcon className="w-6 h-6 text-orange-400" />
            </div>
            <div className="space-y-3">
              <h3 className="text-lg font-bold text-white">
                Institutional memory works for you
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Your delivery history and trust compound across teams and time.
                No more starting from zero.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Partner Give / Get Framing */}
      <div className="max-w-3xl mx-auto p-8 bg-gradient-to-br from-slate-900/80 to-slate-900/40 border border-slate-800 rounded-xl">
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
          <ShieldCheckIcon className="w-6 h-6 text-orange-400" />
          Why Brand AEs say yes
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-start gap-3">
            <CheckCircleIcon className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
            <span className="text-sm text-slate-300">Faster discovery</span>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircleIcon className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
            <span className="text-sm text-slate-300">Fewer internal escalations</span>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircleIcon className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
            <span className="text-sm text-slate-300">Confident deal registration</span>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircleIcon className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
            <span className="text-sm text-slate-300">Professional services pull-through</span>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-2xl mx-auto text-center space-y-6 p-8 bg-gradient-to-br from-orange-950/30 to-amber-950/20 border border-orange-500/20 rounded-xl">
        <div className="space-y-4">
          <Button
            onClick={onActivate}
            size="lg"
            className="w-full sm:w-auto px-8 py-6 text-lg font-semibold bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:via-amber-600 hover:to-orange-700 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/40 transition-all duration-300"
          >
            Activate your Partner Advantage
          </Button>
          
          <Button
            onClick={onViewPricing}
            variant="outline"
            size="lg"
            className="w-full sm:w-auto px-8 border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white hover:border-slate-600"
          >
            View pricing
          </Button>
        </div>

        <p className="text-sm text-slate-400">
          30-day pilot • No credit card required • Enterprise security (SOC 2 Type II)
        </p>
      </div>
    </div>
  );
}
