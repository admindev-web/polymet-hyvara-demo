import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  XIcon,
  PlayIcon,
  UsersIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  ZapIcon,
} from "lucide-react";
import {
  HyvaraDemoStepper,
  demoSteps,
  type DemoStep,
} from "@/polymet/components/hyvara-demo-stepper";
import { HyvaraDemoStepIngestion } from "@/polymet/components/hyvara-demo-step-ingestion";
import { HyvaraDemoStepProblemPartner } from "@/polymet/components/hyvara-demo-step-problem-partner";
import { HyvaraDemoStepOwnership } from "@/polymet/components/hyvara-demo-step-ownership";
import { HyvaraDemoStepTrust } from "@/polymet/components/hyvara-demo-step-trust";
import { HyvaraDemoStepDecisionPartner } from "@/polymet/components/hyvara-demo-step-decision-partner";
import { HyvaraDemoStepConnectionPartner } from "@/polymet/components/hyvara-demo-step-connection-partner";
import { HyvaraDemoStepPortfolio } from "@/polymet/components/hyvara-demo-step-portfolio";

// Polymet usage anchor - ensures static analysis detects component usage
const _polymetUsageAnchor = HyvaraDemoStepConnectionPartner;

// Partner-specific steps (excluding Memory at position 6 and Recap at position 8)
// Partner flow ends at "The Partner Advantage" (step 7)
const partnerDemoSteps: DemoStep[] = demoSteps.filter((step) => step.id !== 6 && step.id !== 8);

export function HyvaraDemoPartner() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showActivationModal, setShowActivationModal] = useState(false);

  const handleDecisionAction = () => {
    handleNext();
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <HyvaraDemoStepProblemPartner />;
      case 1:
        return <HyvaraDemoStepOwnership />;
      case 2:
        return <HyvaraDemoStepIngestion />;
      case 3:
        return <HyvaraDemoStepTrust role="partner" />;
      case 4:
        return (
          <HyvaraDemoStepDecisionPartner
            onActivateNow={handleDecisionAction}
            onParallelPlays={handleDecisionAction}
            onWarmUp={handleDecisionAction}
          />
        );
      case 5:
        return <HyvaraDemoStepConnectionPartner />;
      case 6:
        return <HyvaraDemoStepPortfolio />;
      default:
        return null;
    }
  };

  const handleNext = () => {
    if (currentStep < partnerDemoSteps.length - 1) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleStepClick = (stepId: number) => {
    // Find the array index for the given step ID
    const stepIndex = partnerDemoSteps.findIndex((s) => s.id === stepId);
    if (stepIndex !== -1) {
      setCurrentStep(stepIndex);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Demo Mode Header */}
      <div className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/demo">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-muted-foreground hover:text-foreground hover:bg-popover"
                >
                  <XIcon className="w-4 h-4 mr-2" />
                  Exit Demo
                </Button>
              </Link>
              <div className="h-6 w-px bg-border" />
              <Badge className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-white border-0 shadow-sm shadow-orange-500/20">
                <PlayIcon className="w-3 h-3 mr-1" />
                Demo Mode
              </Badge>
              <span className="text-sm text-muted-foreground">
                Read-only experience • Sample data
              </span>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/partner/dashboard">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-orange-500/30 text-orange-400 hover:bg-orange-500/10 hover:border-orange-500/50"
                >
                  View Dashboard
                </Button>
              </Link>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-popover border border-border rounded-lg">
                <UsersIcon className="w-4 h-4 text-orange-400" />
                <span className="text-sm font-medium text-foreground">
                  Partner Account Executive
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Progress Stepper */}
        <div className="mb-12">
          <HyvaraDemoStepper
            currentStep={partnerDemoSteps[currentStep]?.id ?? 0}
            onStepClick={handleStepClick}
            steps={partnerDemoSteps}
          />
        </div>

        {/* Step Content */}
        <div className="mb-8">{renderStep()}</div>

        {/* Navigation - Hidden for Decision step */}
        {currentStep !== 4 && (
          <div className="flex items-center justify-between pt-8 border-t border-border">
            <Button
              onClick={handlePrevious}
              disabled={currentStep === 0}
              variant="outline"
              className="border-border bg-card text-foreground hover:bg-popover hover:text-foreground hover:border-border disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ArrowLeftIcon className="w-4 h-4 mr-2" />
              Previous
            </Button>

            <div className="text-sm text-muted-foreground">
              Step {currentStep + 1} of {partnerDemoSteps.length}
            </div>

            {currentStep < partnerDemoSteps.length - 1 ? (
              <Button
                onClick={handleNext}
                className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:via-amber-600 hover:to-orange-700 shadow-sm shadow-orange-500/20"
              >
                Next
                <ArrowRightIcon className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Button
                onClick={() => setShowActivationModal(true)}
                className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:via-amber-600 hover:to-orange-700 shadow-sm shadow-orange-500/20"
              >
                Finish Demo
                <ArrowRightIcon className="w-4 h-4 ml-2" />
              </Button>
            )}
          </div>
        )}

        {/* Decision Step - Previous Only */}
        {currentStep === 4 && (
          <div className="flex items-center justify-between pt-8 border-t border-border">
            <Button
              onClick={handlePrevious}
              variant="outline"
              className="border-border bg-card text-foreground hover:bg-popover hover:text-foreground hover:border-border"
            >
              <ArrowLeftIcon className="w-4 h-4 mr-2" />
              Previous
            </Button>

            <div className="text-sm text-muted-foreground">
              Step {currentStep + 1} of {partnerDemoSteps.length}
            </div>

            <div className="w-[100px]" />
          </div>
        )}
      </div>

      {/* Activation Modal */}
      <Dialog open={showActivationModal} onOpenChange={setShowActivationModal}>
        <DialogContent className="sm:max-w-[540px] bg-slate-950 border-slate-800">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-white">
              Ready to activate your Partner Advantage?
            </DialogTitle>
            <DialogDescription className="text-slate-400 text-base mt-3">
              Continuing requires login or signup to create your real partner workspace.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-6">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                <CheckCircleIcon className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white mb-1">
                  Access to Brand AEs
                </p>
                <p className="text-xs text-slate-400">
                  Get inbound requests from Brand AEs who need your expertise
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                <ShieldCheckIcon className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white mb-1">
                  Trust & Ownership
                </p>
                <p className="text-xs text-slate-400">
                  Clear account ownership with verified trust signals
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                <ZapIcon className="w-5 h-5 text-orange-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white mb-1">
                  Coordinated Execution
                </p>
                <p className="text-xs text-slate-400">
                  Multi-brand leverage without channel conflict
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg">
            <p className="text-xs text-slate-400">
              This will create a real partner workspace where you can manage accounts,
              coordinate with Brand AEs, and track your multi-brand opportunities.
            </p>
          </div>

          <DialogFooter className="gap-3 sm:gap-3">
            <Button
              variant="outline"
              onClick={() => setShowActivationModal(false)}
              className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              Return to Demo
            </Button>
            <Link to="/login" className="flex-1 sm:flex-initial">
              <Button
                className="w-full bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:via-amber-600 hover:to-orange-700 shadow-sm shadow-orange-500/20"
              >
                Continue to Login / Signup
              </Button>
            </Link>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
