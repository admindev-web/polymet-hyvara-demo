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
    title: "The Problem",
    subtitle: "Too many partners, no trust signal",
  },
  {
    id: 1,
    title: "The Ownership",
    subtitle: "Identity revealed, action unlocked",
  },
  {
    id: 2,
    title: "The Foundation",
    subtitle: "Data ingestion & neural network",
  },
  {
    id: 3,
    title: "The Trust Moment",
    subtitle: "Narrowed by trust, not just overlap",
  },
  {
    id: 4,
    title: "The Decision",
    subtitle: "Clear explanations, confident choice",
  },
  {
    id: 5,
    title: "The Connection",
    subtitle: "Secure communication, clear ownership",
  },
  {
    id: 6,
    title: "The Memory",
    subtitle: "Context preserved, relationships maintained",
  },
  {
    id: 7,
    title: "The Portfolio",
    subtitle: "Unified view of all opportunities",
  },
  { id: 8, title: "The Recap", subtitle: "Value summary & next steps" },
];

export const brandDemoSteps: DemoStep[] = [
  {
    id: 0,
    title: "The Problem",
    subtitle: "Too many partners, no trust signal",
  },
  {
    id: 1,
    title: "The Ownership",
    subtitle: "Identity revealed, action unlocked",
  },
  {
    id: 2,
    title: "The Foundation",
    subtitle: "Data ingestion & neural network",
  },
  {
    id: 3,
    title: "The Trust Moment",
    subtitle: "Narrowed by trust, not just overlap",
  },
  {
    id: 4,
    title: "The Decision",
    subtitle: "Clear explanations, confident choice",
  },
  {
    id: 5,
    title: "The Connection",
    subtitle: "Secure communication, clear ownership",
  },
  {
    id: 6,
    title: "The Memory",
    subtitle: "Context preserved, relationships maintained",
  },
  {
    id: 7,
    title: "The Portfolio",
    subtitle: "Unified view of all opportunities",
  },
  { id: 8, title: "The Recap", subtitle: "Value summary & next steps" },
];

export const partnerDemoSteps: DemoStep[] = [
  {
    id: 0,
    title: "The Problem",
    subtitle: "Too many partners, no trust signal",
  },
  {
    id: 1,
    title: "The Ownership",
    subtitle: "Identity revealed, action unlocked",
  },
  {
    id: 2,
    title: "The Foundation",
    subtitle: "Data ingestion & neural network",
  },
  {
    id: 3,
    title: "The Trust Moment",
    subtitle: "Narrowed by trust, not just overlap",
  },
  {
    id: 4,
    title: "The Decision",
    subtitle: "Clear explanations, confident choice",
  },
  {
    id: 5,
    title: "The Connection",
    subtitle: "Secure communication, clear ownership",
  },
  {
    id: 6,
    title: "The Portfolio",
    subtitle: "Unified view of all opportunities",
  },
  { id: 7, title: "The Recap", subtitle: "Value summary & next steps" },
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
                    "text-base font-semibold",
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
                    "text-xs max-w-[140px]",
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
