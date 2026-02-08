import { CheckCircleIcon, ShieldCheckIcon, TrendingUpIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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
      title: "See who's trusted (with proof)",
      description:
        "Trust scores backed by verified signals. No more guessing which partner can deliver.",
      gradient: "from-orange-500/20 to-orange-600/10",
    },
    {
      icon: CheckCircleIcon,
      title: "Pick the right partner for this deal",
      description:
        "Clear explanations of partner fit. Make confident selections based on verified capabilities.",
      gradient: "from-blue-500/20 to-blue-600/10",
    },
    {
      icon: TrendingUpIcon,
      title: "Activate faster with verified readiness",
      description:
        "Partners with proven track records. Reduce risk and accelerate deal execution.",
      gradient: "from-green-500/20 to-green-600/10",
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
        <h2 className="text-4xl font-bold text-white">
          {role === "brand" ? "Your Brand Advantage" : "Your Partner AE Advantage"}
        </h2>
        <p className="text-xl text-slate-400">
          {role === "brand"
            ? "Choose partners with confidence. Reduce risk. Accelerate delivery."
            : "Stop guessing. Start earning trust."}
        </p>
      </div>

      {/* Value Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {valueCards.map((card, index) => (
          <Card
            key={index}
            className={`relative overflow-hidden bg-gradient-to-br ${card.gradient} border-slate-700 p-6 space-y-4 hover:border-orange-500/50 transition-all duration-300`}
          >
            {/* Icon */}
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-slate-800/50 border border-slate-700">
              <card.icon className="w-6 h-6 text-orange-500" />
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

      {/* Closing Statement */}
      <div className="text-center space-y-2">
        <p className="text-2xl font-medium text-white">
          Hyvara turns overlap into opportunity — without burning trust.
        </p>
      </div>

      {/* CTAs */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        {/* Primary CTA with pulse animation */}
        <Button
          size="lg"
          className="relative bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 text-lg font-semibold rounded-lg shadow-lg overflow-hidden group"
          onClick={onStartTrial}
          asChild={!onStartTrial}
        >
          {onStartTrial ? (
            <>
              {/* Pulse animation */}
              <span className="absolute inset-0 rounded-lg bg-orange-500 animate-ping opacity-20" />
              <span className="relative z-10">Start your 30-day access</span>
            </>
          ) : (
            <Link to="/plan-selection">
              {/* Pulse animation */}
              <span className="absolute inset-0 rounded-lg bg-orange-500 animate-ping opacity-20" />
              <span className="relative z-10">Start your 30-day access</span>
            </Link>
          )}
        </Button>

        {/* Secondary CTA */}
        <Button
          size="lg"
          variant="outline"
          className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white px-8 py-6 text-lg font-semibold rounded-lg"
          onClick={onViewPricing}
          asChild={!onViewPricing}
        >
          {onViewPricing ? (
            "View pricing"
          ) : (
            <Link to="/plan-selection">View pricing</Link>
          )}
        </Button>
      </div>

      {/* Trust Badge */}
      <div className="text-center">
        <p className="text-sm text-slate-500">
          No credit card required • Cancel anytime • SOC 2 Type II compliant
        </p>
      </div>
    </div>
  );
}
