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
  BuildingIcon,
  CheckCircleIcon,
  ShieldCheckIcon,
  ZapIcon,
  CreditCardIcon,
  UsersIcon,
} from "lucide-react";
import {
  HyvaraDemoStepper,
  brandDemoSteps,
} from "@/polymet/components/hyvara-demo-stepper";
import { HyvaraDemoStepIngestion } from "@/polymet/components/hyvara-demo-step-ingestion";
import { HyvaraDemoStepProblem } from "@/polymet/components/hyvara-demo-step-problem";
import { HyvaraDemoStepOwnership } from "@/polymet/components/hyvara-demo-step-ownership-copied";
import { HyvaraDemoStepTrust } from "@/polymet/components/hyvara-demo-step-trust-copied";
import { HyvaraDemoStepDecision } from "@/polymet/components/hyvara-demo-step-decision";
import { HyvaraDemoStepConnection } from "@/polymet/components/hyvara-demo-step-connection";
import { HyvaraDemoStepMemory } from "@/polymet/components/hyvara-demo-step-memory-copied";
import { HyvaraDemoStepPortfolio } from "@/polymet/components/hyvara-demo-step-portfolio-copied";
import { HyvaraDemoStepValueRecap } from "@/polymet/components/hyvara-demo-step-value-recap";

export function HyvaraDemoBrand() {
  const [currentStep, setCurrentStep] = useState(0);
  const [showActivationModal, setShowActivationModal] = useState(false);

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return <HyvaraDemoStepProblem userRole="brand" />;
      case 1:
        return <HyvaraDemoStepOwnership />;
      case 2:
        return <HyvaraDemoStepIngestion />;
      case 3:
        return <HyvaraDemoStepTrust />;
      case 4:
        return <HyvaraDemoStepDecision />;
      case 5:
        return <HyvaraDemoStepConnection />;
      case 6:
        return <HyvaraDemoStepMemory />;
      case 7:
        return <HyvaraDemoStepPortfolio />;
      case 8:
        return (
          <HyvaraDemoStepValueRecap
            role="brand"
            onActivate={() => setShowActivationModal(true)}
            onShareWithLeadership={() => setShowActivationModal(true)}
          />
        );
      default:
        return null;
    }
  };

  const handleNext = () => {
    if (currentStep < brandDemoSteps.length - 1) {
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

  const handleStepClick = (step: number) => {
    setCurrentStep(step);
    window.scrollTo({ top: 0, behavior: "smooth" });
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
              <BuildingIcon className="w-4 h-4 text-orange-400" />
              <span className="text-sm font-medium text-foreground">
                Brand Account Executive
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
            currentStep={currentStep}
            onStepClick={handleStepClick}
            steps={brandDemoSteps}
          />
        </div>

        {/* Step Content */}
        <div className="mb-8">{renderStep()}</div>

        {/* Navigation */}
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
            Step {currentStep + 1} of {brandDemoSteps.length}
          </div>

          {currentStep < brandDemoSteps.length - 1 ? (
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
      </div>

      {/* Pricing & Activation Modal */}
      <Dialog open={showActivationModal} onOpenChange={setShowActivationModal}>
        <DialogContent className="sm:max-w-[600px] bg-slate-950 border-slate-800">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-white">
              Activate trusted partner selection
            </DialogTitle>
            <DialogDescription className="text-slate-400 text-base mt-3">
              Choose your plan and create your account to start controlling partner risk.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-6">
            {/* Pricing Overview */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-white">Starter</h4>
                  <Badge className="bg-slate-800 text-slate-300 border-slate-700">
                    Individual
                  </Badge>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-white">$99</p>
                  <p className="text-xs text-slate-400">per user/month</p>
                </div>
                <ul className="space-y-2 text-xs text-slate-400">
                  <li className="flex items-start gap-2">
                    <CheckCircleIcon className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>Verified trust signals</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircleIcon className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>Partner selection layer</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircleIcon className="w-4 h-4 text-green-400 flex-shrink-0 mt-0.5" />
                    <span>Basic coordination</span>
                  </li>
                </ul>
              </div>

              <div className="p-4 bg-gradient-to-br from-orange-500/10 to-amber-500/5 border border-orange-500/30 rounded-lg space-y-3 relative">
                <Badge className="absolute -top-2 -right-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white border-0">
                  Recommended
                </Badge>
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-semibold text-white">Enterprise</h4>
                  <Badge className="bg-orange-500/20 text-orange-300 border-orange-500/30">
                    Team
                  </Badge>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-bold text-white">Custom</p>
                  <p className="text-xs text-slate-400">volume pricing</p>
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  <li className="flex items-start gap-2">
                    <CheckCircleIcon className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                    <span>Everything in Starter</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircleIcon className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                    <span>Institutional memory</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircleIcon className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                    <span>Team collaboration</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircleIcon className="w-4 h-4 text-orange-400 flex-shrink-0 mt-0.5" />
                    <span>Advanced analytics</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* What happens next */}
            <div className="space-y-3 pt-2">
              <h4 className="text-sm font-semibold text-white">What happens next:</h4>
              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                    <CreditCardIcon className="w-4 h-4 text-orange-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">View full pricing details</p>
                    <p className="text-xs text-slate-400">Compare plans and select what fits your team</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                    <UsersIcon className="w-4 h-4 text-orange-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Create your account</p>
                    <p className="text-xs text-slate-400">30-day pilot program with no credit card required</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg">
            <p className="text-xs text-slate-400">
              <strong className="text-slate-300">Enterprise security:</strong> SOC 2 Type II compliant • SSO available • Dedicated support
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
            <Button
              onClick={() => window.open('https://hyvara.com/pricing', '_blank')}
              className="flex-1 sm:flex-initial bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:via-amber-600 hover:to-orange-700 shadow-sm shadow-orange-500/20"
            >
              View Pricing & Sign Up
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
