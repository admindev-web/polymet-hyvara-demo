import type {
  MSAStatus,
  VerificationState,
} from "@/polymet/data/hyvara-mock-data-copied1";

export interface HyvaraMSABadgeProps {
  status: MSAStatus;
  verificationState?: VerificationState;
  effectiveDate?: string;
  expirationDate?: string;
  notes?: string;
  size?: "sm" | "md" | "lg";
  showDetails?: boolean;
  className?: string;
}

export function HyvaraMSABadge({
  status,
  verificationState = "self-asserted",
  effectiveDate,
  expirationDate,
  notes,
  size = "md",
  showDetails = false,
  className = "",
}: HyvaraMSABadgeProps) {
  const statusConfig = {
    active: {
      label: "MSA Active",
      bgColor: "bg-emerald-500/10",
      textColor: "text-emerald-400",
      borderColor: "border-emerald-500/30",
      dotColor: "bg-emerald-500",
    },
    "in-progress": {
      label: "MSA In Progress",
      bgColor: "bg-amber-500/10",
      textColor: "text-amber-400",
      borderColor: "border-amber-500/30",
      dotColor: "bg-amber-500",
    },
    none: {
      label: "No MSA",
      bgColor: "bg-slate-800/50",
      textColor: "text-slate-500",
      borderColor: "border-slate-700",
      dotColor: "bg-slate-600",
    },
  };

  const verificationConfig = {
    "artifact-backed": {
      label: "Verified",
      icon: "✓",
      color: "text-emerald-400",
    },
    "admin-approved": {
      label: "Approved",
      icon: "✓",
      color: "text-blue-400",
    },
    "system-derived": {
      label: "System",
      icon: "◆",
      color: "text-cyan-400",
    },
    "self-asserted": {
      label: "Self-Reported",
      icon: "○",
      color: "text-slate-500",
    },
  };

  const config = statusConfig[status];
  const verification = verificationConfig[verificationState];

  const sizeClasses = {
    sm: "text-xs px-2 py-1",
    md: "text-sm px-3 py-1.5",
    lg: "text-base px-4 py-2",
  };

  if (status === "none" && !showDetails) {
    return null;
  }

  return (
    <div className={`inline-flex flex-col gap-2 ${className}`}>
      <div
        className={`
          inline-flex items-center gap-2 rounded-lg border
          ${config.bgColor} ${config.borderColor} ${sizeClasses[size]}
        `}
      >
        <div className={`w-1.5 h-1.5 rounded-full ${config.dotColor}`} />
        <span className={`font-medium ${config.textColor}`}>
          {config.label}
        </span>
        {verificationState !== "self-asserted" && (
          <span
            className={`text-xs ${verification.color}`}
            title={verification.label}
          >
            {verification.icon}
          </span>
        )}
      </div>

      {showDetails && (status === "active" || status === "in-progress") && (
        <div className="text-xs text-slate-400 space-y-1">
          {effectiveDate && (
            <div>
              <span className="text-slate-500">Effective:</span>{" "}
              {new Date(effectiveDate).toLocaleDateString()}
            </div>
          )}
          {expirationDate && (
            <div>
              <span className="text-slate-500">Expires:</span>{" "}
              {new Date(expirationDate).toLocaleDateString()}
            </div>
          )}
          {notes && <div className="text-slate-500 italic">{notes}</div>}
        </div>
      )}
    </div>
  );
}
