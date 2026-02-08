import { CheckCircleIcon, ShieldCheckIcon, TrendingUpIcon, ZapIcon, ClockIcon, DatabaseIcon, UsersIcon, ArrowRightIcon, ShareIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";

export interface HyvaraDemoStepValueRecapProps {
  role?: "brand" | "partner";
  onStartTrial?: () => void;
  onViewPricing?: () => void;
}

export function HyvaraDemoStepValueRecap({
  role = "brand",
  onStartTrial,
  onViewPricing,
}: HyvaraDemoStepValueRecapProps) {
  const brandValueCards = [
    {
      icon: ShieldCheckIcon,
      title: "Control partner risk",
      description:
        "Verified trust signals eliminate guesswork. Know which partners can actually deliver before you commit.",
      gradient: "from-orange-500/20 to-orange-600/10",
      iconBg: "bg-orange-500/10",
      iconColor: "text-orange-400",
    },
    {
      icon: ZapIcon,
      title: "Accelerate deal velocity",
      description:
        "Stop wasting weeks vetting partners. Pre-verified capabilities mean faster activation and shorter sales cycles.",
      gradient: "from-blue-500/20 to-blue-600/10",
      iconBg: "bg-blue-500/10",
      iconColor: "text-blue-400",
    },
    {
      icon: DatabaseIcon,
      title: "Preserve institutional memory",
      description:
        "Partner relationships survive team transitions. Your trust decisions become organizational assets, not personal knowledge.",
      gradient: "from-green-500/20 to-green-600/10",
      iconBg: "bg-green-500/10",
      iconColor: "text-green-400",
    },
  ];

  const partnerValueCards = [
    {
      icon: CheckCircleIcon,
      title: "Know who owns the account",
      description:
        "No more guessing. See Brand AE identity and ownership clarity before you invest time.",
      gradient: "from-orange-500/20 to-orange-600/10",
    },
    {
      icon: ShieldCheckIcon,
      title: "Engage safely with trust",
      description:
        "Trust scores protect you from wasting presales on low-intent accounts.",
      gradient: "from-blue-500/20 to-blue-600/10",
    },
    {
      icon: TrendingUpIcon,
      title: "Earn presales credibility early",
      description:
        "Your effort is recorded. Your intent is remembered. Build reputation that survives transitions.",
      gradient: "from-green-500/20 to-green-600/10",
    },
  ];

  const valueCards = role === "brand" ? brandValueCards : partnerValueCards;

  return (
    <div className="w-full max-w-5xl mx-auto space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        {role === "brand" ? (
          <>
            <Badge className="bg-orange-500/10 text-orange-400 border-orange-500/20 text-sm px-4 py-1.5">
              Risk Control • Deal Acceleration • Institutional Memory
            </Badge>
            <h2 className="text-4xl font-bold text-white">
              Hyvara is your partner selection layer
            </h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Not a marketplace. Not a PRM. A defensible system of record for partner trust and choice decisions.
            </p>
          </>
        ) : (
          <>
            <h2 className="text-4xl font-bold text-white">Your Partner AE Advantage</h2>
            <p className="text-xl text-slate-400">Stop guessing. Start earning trust.</p>
          </>
        )}
      </div>

      {/* Value Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {valueCards.map((card, index) => (
          <Card
            key={index}
            className={`relative overflow-hidden bg-gradient-to-br ${card.gradient} border-slate-700 p-6 space-y-4 hover:border-orange-500/50 transition-all duration-300`}
          >
            {/* Icon */}
            <div className={`flex items-center justify-center w-12 h-12 rounded-lg ${role === 'brand' ? card.iconBg : 'bg-slate-800/50'} border border-slate-700`}>
              <card.icon className={`w-6 h-6 ${role === 'brand' ? card.iconColor : 'text-orange-500'}`} />
            </div>

            {/* Content */}
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-white">{card.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                {card.description}
              </p>
            </div>

            {/* Decorative gradient overlay */}
            <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-gradient-to-br from-orange-500/10 to-transparent rounded-full blur-2xl" />
          </Card>
        ))}
      </div>

      {/* Why Leadership Says Yes */}
      {role === "brand" && (
        <Card className="bg-slate-900/50 border-slate-800 p-8">
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-bold text-white">Why leadership says yes</h3>
              <p className="text-slate-400">Hyvara solves problems that cost you deals and credibility</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20">
                    <ShieldCheckIcon className="w-5 h-5 text-red-400" />
                  </div>
                  <h4 className="font-semibold text-white">Risk reduction</h4>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Bad partner choices kill deals and damage customer relationships. Verified trust signals eliminate blind spots.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-green-500/10 border border-green-500/20">
                    <ClockIcon className="w-5 h-5 text-green-400" />
                  </div>
                  <h4 className="font-semibold text-white">Revenue acceleration</h4>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Every week spent vetting partners is a week your competitor moves faster. Pre-verified readiness shortens cycles.
                </p>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20">
                    <UsersIcon className="w-5 h-5 text-blue-400" />
                  </div>
                  <h4 className="font-semibold text-white">Institutional memory</h4>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  When AEs leave, partner knowledge walks out the door. Hyvara captures trust decisions as organizational assets.
                </p>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Closing Statement */}
      <div className="text-center space-y-2">
        <p className="text-2xl font-medium text-white">
          {role === "brand" 
            ? "Stop guessing. Start controlling partner risk."
            : "Hyvara turns overlap into opportunity — without burning trust."}
        </p>
      </div>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        {/* Primary CTA with pulse animation */}
        <Button
          size="lg"
          className="relative bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:via-amber-600 hover:to-orange-700 text-white px-8 py-6 text-lg font-semibold rounded-lg shadow-lg shadow-orange-500/20 overflow-hidden group"
          onClick={onStartTrial}
          asChild={!onStartTrial}
        >
          {onStartTrial ? (
            <>
              {/* Pulse animation */}
              <span className="absolute inset-0 rounded-lg bg-orange-500 animate-ping opacity-20" />
              <span className="relative z-10 flex items-center gap-2">
                {role === "brand" ? "Activate trusted partner selection" : "Start your 30-day access"}
                <ArrowRightIcon className="w-5 h-5" />
              </span>
            </>
          ) : (
            <Link to="/plan-selection" className="flex items-center gap-2">
              {/* Pulse animation */}
              <span className="absolute inset-0 rounded-lg bg-orange-500 animate-ping opacity-20" />
              <span className="relative z-10 flex items-center gap-2">
                {role === "brand" ? "Activate trusted partner selection" : "Start your 30-day access"}
                <ArrowRightIcon className="w-5 h-5" />
              </span>
            </Link>
          )}
        </Button>

        {/* Secondary CTA */}
        <Button
          size="lg"
          variant="outline"
          className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white hover:border-slate-600 px-8 py-6 text-lg font-semibold rounded-lg"
          onClick={onViewPricing}
          asChild={!onViewPricing}
        >
          {onViewPricing ? (
            <span className="flex items-center gap-2">
              <ShareIcon className="w-5 h-5" />
              {role === "brand" ? "Share with leadership" : "View pricing"}
            </span>
          ) : (
            <Link to="/plan-selection" className="flex items-center gap-2">
              <ShareIcon className="w-5 h-5" />
              {role === "brand" ? "Share with leadership" : "View pricing"}
            </Link>
          )}
        </Button>
      </div>

      {/* Trust Badge */}
      <div className="text-center">
        <p className="text-sm text-slate-500">
          {role === "brand" 
            ? "30-day pilot program • No credit card required • Enterprise security (SOC 2 Type II)"
            : "No credit card required • Cancel anytime • SOC 2 Type II compliant"}
        </p>
      </div>
    </div>
  );
}
