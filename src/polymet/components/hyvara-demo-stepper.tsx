import { CheckIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface DemoStep {
  id: number;
  title: string;
  subtitle: string;
}

export const demoSteps: DemoStep[] = [
  {
    id: 0,
    title: "Problem",
    subtitle: "Partner overload without trust signals",
  },
  {
    id: 1,
    title: "Ownership",
    subtitle: "Identity revealed, action unlocked",
  },
  {
    id: 2,
    title: "Foundation",
    subtitle: "Data ingestion and neural network",
  },
  {
    id: 3,
    title: "Trust Moment",
    subtitle: "Filtered by trust, not just overlap",
  },
  {
    id: 4,
    title: "Decision",
    subtitle: "Clear explanations, confident choice",
  },
  {
    id: 5,
    title: "Connection",
    subtitle: "Secure communication and ownership",
  },
  {
    id: 6,
    title: "Memory",
    subtitle: "Context preserved, relationships intact",
  },
  {
    id: 7,
    title: "Portfolio",
    subtitle: "Unified view of all opportunities",
  },
  {
    id: 8,
    title: "Recap",
    subtitle: "Value summary and next steps",
  },
];

export const brandDemoSteps: DemoStep[] = [
  {
    id: 0,
    title: "Problem",
    subtitle: "Partner overload without trust signals",
  },
  {
    id: 1,
    title: "Ownership",
    subtitle: "Identity revealed, action unlocked",
  },
  {
    id: 2,
    title: "Foundation",
    subtitle: "Data ingestion and neural network",
  },
  {
    id: 3,
    title: "Trust Moment",
    subtitle: "Filtered by trust, not just overlap",
  },
  {
    id: 4,
    title: "Decision",
    subtitle: "Clear explanations, confident choice",
  },
  {
    id: 5,
    title: "Connection",
    subtitle: "Secure communication and ownership",
  },
  {
    id: 6,
    title: "Memory",
    subtitle: "Context preserved, relationships intact",
  },
  {
    id: 7,
    title: "Portfolio",
    subtitle: "Unified view of all opportunities",
  },
  {
    id: 8,
    title: "Recap",
    subtitle: "Value summary and next steps",
  },
];

export const partnerDemoSteps: DemoStep[] = [
  {
    id: 0,
    title: "Problem",
    subtitle: "Partner overload without trust signals",
  },
  {
    id: 1,
    title: "Ownership",
    subtitle: "Identity revealed, action unlocked",
  },
  {
    id: 2,
    title: "Foundation",
    subtitle: "Data ingestion and neural network",
  },
  {
    id: 3,
    title: "Trust Moment",
    subtitle: "Filtered by trust, not just overlap",
  },
  {
    id: 4,
    title: "Decision",
    subtitle: "Clear explanations, confident choice",
  },
  {
    id: 5,
    title: "Connection",
    subtitle: "Secure communication and ownership",
  },
  {
    id: 6,
    title: "Portfolio",
    subtitle: "Unified view of all opportunities",
  },
  {
    id: 7,
    title: "Recap",
    subtitle: "Value summary and next steps",
  },
];

interface HyvaraDemoStepperProps {
  currentStep: number;
  onStepClick?: (step: number) => void;
  className?: string;
  steps?: DemoStep[]; // Optional custom steps array (defaults to demoSteps)
}

export function HyvaraDemoStepper({
  currentStep,
  onStepClick,
  className,
  steps = demoSteps,
}: HyvaraDemoStepperProps) {
  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1">
            {/* Step Circle */}
            <button
              onClick={() => onStepClick?.(step.id)}
              disabled={!onStepClick}
              className={cn(
                "flex flex-col items-center gap-2 group",
                onStepClick &&
                  "cursor-pointer hover:opacity-80 transition-opacity"
              )}
            >
              <div
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center border transition-all",
                  step.id < currentStep &&
                    "bg-gradient-to-br from-orange-500 via-amber-500 to-orange-600 border-orange-500 shadow-sm shadow-orange-500/20",
                  step.id === currentStep &&
                    "bg-gradient-to-br from-orange-500 via-amber-500 to-orange-600 border-orange-500 ring-2 ring-orange-500/30 shadow-md shadow-orange-500/30",
                  step.id > currentStep && "bg-slate-900 border-slate-700"
                )}
              >
                {step.id < currentStep ? (
                  <CheckIcon className="w-4 h-4 text-white" />
                ) : (
                  <span
                    className={cn(
                      "text-xs font-semibold",
                      step.id === currentStep ? "text-white" : "text-slate-500"
                    )}
                  >
                    {step.id}
                  </span>
                )}
              </div>
              <div className="text-center">
                <div
                  className={cn(
                    "text-sm font-semibold whitespace-nowrap",
                    step.id === currentStep
                      ? "text-orange-400"
                      : step.id < currentStep
                        ? "text-slate-400"
                        : "text-slate-600"
                  )}
                >
                  {step.title}
                </div>
                <div
                  className={cn(
                    "text-xs max-w-[140px] mt-1 leading-tight",
                    step.id === currentStep
                      ? "text-slate-400"
                      : "text-slate-600"
                  )}
                >
                  {step.subtitle}
                </div>
              </div>
            </button>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "h-[1px] flex-1 mx-2 transition-all",
                  step.id < currentStep
                    ? "bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600"
                    : "bg-slate-800"
                )}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
