import { cn } from "@/lib/utils";
import { ShieldCheckIcon, ShieldIcon, ShieldAlertIcon } from "lucide-react";
import type { TrustTier } from "@/polymet/data/hyvara-mock-data-copied3";

interface HyvaraTrustBadgeProps {
  tier: TrustTier;
  score: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

export function HyvaraTrustBadge({
  tier,
  score,
  size = "md",
  showLabel = true,
  className,
}: HyvaraTrustBadgeProps) {
  const tierConfig = {
    high: {
      icon: ShieldCheckIcon,
      label: "High Trust",
      bgColor: "bg-orange-500/10 dark:bg-orange-500/20",
      textColor: "text-orange-600 dark:text-orange-400",
      borderColor: "border-orange-500/30",
      glowColor: "shadow-orange-500/20",
    },
    medium: {
      icon: ShieldIcon,
      label: "Medium Trust",
      bgColor: "bg-blue-500/10 dark:bg-blue-500/20",
      textColor: "text-blue-600 dark:text-blue-400",
      borderColor: "border-blue-500/30",
      glowColor: "shadow-blue-500/20",
    },
    low: {
      icon: ShieldAlertIcon,
      label: "Low Trust",
      bgColor: "bg-slate-500/10 dark:bg-slate-500/20",
      textColor: "text-slate-600 dark:text-slate-400",
      borderColor: "border-slate-500/30",
      glowColor: "shadow-slate-500/20",
    },
  };

  const config = tierConfig[tier];
  const Icon = config.icon;

  const sizeConfig = {
    sm: {
      container: "px-2 py-1 gap-1",
      icon: "h-3 w-3",
      text: "text-xs",
      score: "text-xs",
    },
    md: {
      container: "px-3 py-1.5 gap-1.5",
      icon: "h-4 w-4",
      text: "text-sm",
      score: "text-sm",
    },
    lg: {
      container: "px-4 py-2 gap-2",
      icon: "h-5 w-5",
      text: "text-base",
      score: "text-base",
    },
  };

  const sizes = sizeConfig[size];

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border",
        config.bgColor,
        config.borderColor,
        config.textColor,
        sizes.container,
        "shadow-lg",
        config.glowColor,
        className
      )}
    >
      <Icon className={sizes.icon} />
      {showLabel && (
        <span className={cn("font-medium", sizes.text)}>{config.label}</span>
      )}
      <span className={cn("font-bold", sizes.score)}>{score}</span>
    </div>
  );
}
