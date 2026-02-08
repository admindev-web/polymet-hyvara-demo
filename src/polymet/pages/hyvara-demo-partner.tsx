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
  partnerDemoSteps,
} from "@/polymet/components/hyvara-demo-stepper";
import { HyvaraDemoStepIngestion } from "@/polymet/components/hyvara-demo-step-ingestion";
import { HyvaraDemoStepProblemPartner } from "@/polymet/components/hyvara-demo-step-problem-partner";
import { HyvaraDemoStepOwnership } from "@/polymet/components/hyvara-demo-step-ownership";
import { HyvaraDemoStepTrust } from "@/polymet/components/hyvara-demo-step-trust";
import { HyvaraDemoStepDecisionPartner } from "@/polymet/components/hyvara-demo-step-decision-partner";
import { HyvaraDemoStepConnectionPartner } from "@/polymet/components/hyvara-demo-step-connection-partner";
import { HyvaraDemoStepPortfolio } from "@/polymet/components/hyvara-demo-step-portfolio";
import { HyvaraDemoStepPartnerRecap } from "@/polymet/components/hyvara-demo-step-partner-recap";

// Polymet usage anchor - ensures static analysis detects component usage
const _polymetUsageAnchor = HyvaraDemoStepConnectionPartner;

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
      case 7:
        return (
          <HyvaraDemoStepPartnerRecap
            onActivate={() => setShowActivationModal(true)}
            onViewPricing={() => setShowActivationModal(true)}
          />
        );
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
            <div className="flex items-center gap-2 px-3 py-1.5 bg-popover border border-border rounded-lg">
              <UsersIcon className="w-4 h-4 text-orange-400" />
              <span className="text-sm font-medium text-foreground">
                Partner Account Executive
              </span>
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

        {/* Navigation - Hidden for Decision and Recap steps */}
        {currentStep !== 4 && currentStep !== 7 && (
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

            <Button
              onClick={handleNext}
              className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:via-amber-600 hover:to-orange-700 shadow-sm shadow-orange-500/20"
            >
              Next
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}

        {/* Recap Step - Previous Only */}
        {currentStep === 7 && (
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

            <Button
              onClick={() => setShowActivationModal(true)}
              className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:via-amber-600 hover:to-orange-700 shadow-sm shadow-orange-500/20"
            >
              Finish Demo
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Button>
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

      {/* Activation Modal - Pricing & Signup Focus */}
      <Dialog open={showActivationModal} onOpenChange={setShowActivationModal}>
        <DialogContent className="sm:max-w-[580px] bg-slate-950 border-slate-800">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-white">
              Start your 30-day pilot
            </DialogTitle>
            <DialogDescription className="text-slate-400 text-base mt-3">
              Trade access and proof for revenue — activate your Partner Advantage today.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-6">
            {/* Pricing Highlight */}
            <div className="p-6 bg-gradient-to-br from-orange-950/30 to-amber-950/20 border border-orange-500/30 rounded-xl">
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-3xl font-bold text-white">$499</span>
                <span className="text-slate-400">/month per partner org</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <CheckCircleIcon className="w-4 h-4 text-orange-400" />
                  <span>Unlimited Brand AE connections</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <CheckCircleIcon className="w-4 h-4 text-orange-400" />
                  <span>Multi-brand coordination</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <CheckCircleIcon className="w-4 h-4 text-orange-400" />
                  <span>Trust verification & memory</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-300">
                  <CheckCircleIcon className="w-4 h-4 text-orange-400" />
                  <span>SOC 2 Type II security</span>
                </div>
              </div>
            </div>

            {/* What Happens Next */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-white">What happens next:</h4>
              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-xs font-semibold text-orange-400">
                    1
                  </div>
                  <p className="text-sm text-slate-300 pt-0.5">
                    Create your partner account (no credit card required)
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-xs font-semibold text-orange-400">
                    2
                  </div>
                  <p className="text-sm text-slate-300 pt-0.5">
                    Connect your first Brand AE relationships
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-orange-500/20 border border-orange-500/30 flex items-center justify-center text-xs font-semibold text-orange-400">
                    3
                  </div>
                  <p className="text-sm text-slate-300 pt-0.5">
                    Start receiving inbound opportunities
                  </p>
                </div>
              </div>
            </div>

            {/* Trust Badge */}
            <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg">
              <div className="flex items-center gap-3">
                <ShieldCheckIcon className="w-5 h-5 text-orange-400" />
                <p className="text-xs text-slate-400">
                  30-day pilot • Cancel anytime • Enterprise security (SOC 2 Type II)
                </p>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-3 sm:gap-3">
            <Button
              variant="outline"
              onClick={() => setShowActivationModal(false)}
              className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
            >
              Return to Demo
            </Button>
            <Button
              onClick={() => window.open('https://hyvara.com/signup?role=partner', '_blank')}
              className="flex-1 sm:flex-initial bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:via-amber-600 hover:to-orange-700 shadow-lg shadow-orange-500/30"
            >
              Start 30-day pilot
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
