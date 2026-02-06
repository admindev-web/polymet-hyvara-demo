import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  XIcon,
  PlayIcon,
  BuildingIcon,
  UsersIcon,
  CheckIcon,
} from "lucide-react";
import {
  HyvaraDemoStepper,
  demoSteps,
} from "@/polymet/components/hyvara-demo-stepper";
import { cn } from "@/lib/utils";
import { HyvaraDemoStepIngestion } from "@/polymet/components/hyvara-demo-step-ingestion";
import { HyvaraDemoStepProblem } from "@/polymet/components/hyvara-demo-step-problem";
import { HyvaraDemoStepOwnership } from "@/polymet/components/hyvara-demo-step-ownership";
import { HyvaraDemoStepTrust } from "@/polymet/components/hyvara-demo-step-trust";
import { HyvaraDemoStepDecision } from "@/polymet/components/hyvara-demo-step-decision";
import { HyvaraDemoStepConnection } from "@/polymet/components/hyvara-demo-step-connection";
import { HyvaraDemoStepMemory } from "@/polymet/components/hyvara-demo-step-memory";
import { HyvaraDemoStepPortfolio } from "@/polymet/components/hyvara-demo-step-portfolio";
import { HyvaraDemoStepValueRecap } from "@/polymet/components/hyvara-demo-step-value-recap";
import { HyvaraRoleSwitcher } from "@/polymet/components/hyvara-role-switcher";
import { HyvaraLogo } from "@/polymet/components/hyvara-logo";
import type { UserRole } from "@/polymet/data/hyvara-mock-data";

export function HyvaraDemo() {
  const [currentStep, setCurrentStep] = useState<number | null>(null); // null = landing page
  const [currentRole, setCurrentRole] = useState<UserRole>("brand");
  const [showRoleSelection, setShowRoleSelection] = useState(false);

  const renderStep = () => {
    if (currentStep === null) return null; // Landing page - no step content

    switch (currentStep) {
      case 0:
        return <HyvaraDemoStepProblem userRole={currentRole} />;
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
        return <HyvaraDemoStepValueRecap />;
      default:
        return null;
    }
  };

  const handleStartDemo = () => {
    setShowRoleSelection(true);
  };

  const handleRoleSelect = (role: UserRole) => {
    setCurrentRole(role);
    setShowRoleSelection(false);
    setCurrentStep(0); // Start from Step 0 (Foundation)
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNext = () => {
    if (currentStep === null) {
      handleStartDemo();
    } else if (currentStep < demoSteps.length) {
      setCurrentStep(currentStep + 1);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handlePrevious = () => {
    if (currentStep === null) return;
    if (currentStep === 0) {
      setCurrentStep(null); // Go back to landing page
    } else {
      setCurrentStep(currentStep - 1);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleStepClick = (step: number) => {
    setCurrentStep(step);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Demo Mode Header */}
      <div className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-sm border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/login">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-slate-400 hover:text-white hover:bg-slate-800"
                >
                  <XIcon className="w-4 h-4 mr-2" />
                  Exit Demo
                </Button>
              </Link>
              <div className="h-6 w-px bg-slate-800" />
              <Badge className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-white border-0 shadow-sm shadow-orange-500/20">
                <PlayIcon className="w-3 h-3 mr-1" />
                Demo Mode
              </Badge>
              <span className="text-sm text-slate-400">
                Read-only experience • Sample data
              </span>
            </div>
            <HyvaraRoleSwitcher
              currentRole={currentRole}
              onRoleChange={setCurrentRole}
            />
          </div>
        </div>
      </div>

      {/* Demo Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Message (Landing Page) */}
        {currentStep === null && (
          <div className="space-y-8">
            {/* Hero Section */}
            <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-12 relative overflow-hidden">
              {/* Multi-color subtle glow accents */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-amber-500/3 to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-tl from-violet-500/3 via-transparent to-transparent pointer-events-none" />
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-violet-500/30 via-orange-500/50 to-amber-500/30" />
              <div className="absolute bottom-0 right-0 w-1/3 h-[1px] bg-gradient-to-l from-orange-500/40 to-transparent" />

              <div className="relative text-center space-y-8">
                {/* Hyvara Logo */}
                <div className="flex items-center justify-center mb-2">
                  <div className="relative">
                    <div className="absolute inset-0 blur-2xl bg-gradient-to-r from-orange-500/20 via-amber-500/20 to-orange-500/20" />
                    <div className="relative">
                      <img
                        src="https://assets.polymet.ai/significant-azure-769459"
                        alt="Hyvara"
                        className="h-16 w-auto"
                      />
                    </div>
                  </div>
                </div>

                {/* Main Headline */}
                <div className="space-y-4">
                  <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                    Know exactly who to call
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500">
                      before you pick up the phone
                    </span>
                  </h1>
                  <p className="text-lg text-slate-400 max-w-3xl mx-auto">
                    Hyvara connects both sides—brand and partner account
                    teams—by matching your CRMs and targeted account lists to
                    uncover shared opportunities and reveal who has real
                    influence, turning cold outreach into warm introductions.
                  </p>
                </div>

                {/* CTA Buttons */}
                <div className="flex items-center justify-center gap-4 pt-4">
                  <Button
                    onClick={handleStartDemo}
                    size="lg"
                    className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:via-amber-600 hover:to-orange-700 text-white font-semibold px-8 shadow-lg shadow-orange-500/25"
                  >
                    Start Demo
                  </Button>
                  <Link to="/login">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-slate-700 bg-transparent text-white hover:bg-slate-800 hover:border-slate-600"
                    >
                      Sign In
                    </Button>
                  </Link>
                </div>
                <p className="text-xs text-slate-500">
                  ~3 minutes · No setup required
                </p>
              </div>
            </div>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Feature 1 */}
              <Card className="bg-slate-900/50 border-slate-800 p-6 relative overflow-hidden group hover:border-orange-500/30 transition-all">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center border border-orange-500/30">
                    <svg
                      className="w-6 h-6 text-orange-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      Surface Hidden Overlaps
                    </h3>
                    <p className="text-sm text-slate-400">
                      Find which partners share your target accounts instantly
                    </p>
                  </div>
                </div>
              </Card>

              {/* Feature 2 */}
              <Card className="bg-slate-900/50 border-slate-800 p-6 relative overflow-hidden group hover:border-orange-500/30 transition-all">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center border border-amber-500/30">
                    <svg
                      className="w-6 h-6 text-amber-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      Score Partner Influence
                    </h3>
                    <p className="text-sm text-slate-400">
                      Our Hyvara Score™ shows who has the strongest
                      relationships
                    </p>
                  </div>
                </div>
              </Card>

              {/* Feature 3 */}
              <Card className="bg-slate-900/50 border-slate-800 p-6 relative overflow-hidden group hover:border-orange-500/30 transition-all">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center border border-orange-500/30">
                    <svg
                      className="w-6 h-6 text-orange-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      Request Warm Intros
                    </h3>
                    <p className="text-sm text-slate-400">
                      Turn cold outreach into trusted referrals that close
                      faster
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Progress Stepper - Only show when in a step */}
        {currentStep !== null && (
          <div className="mb-12">
            <HyvaraDemoStepper
              currentStep={currentStep}
              onStepClick={handleStepClick}
            />
          </div>
        )}

        {/* Step Content - Only show when in a step */}
        {currentStep !== null && <div className="mb-8">{renderStep()}</div>}

        {/* Navigation - Only show when in a step */}
        {currentStep !== null && (
          <div className="flex items-center justify-between pt-8 border-t border-slate-800">
            <Button
              onClick={handlePrevious}
              variant="outline"
              className="border-slate-700 text-slate-900 dark:text-slate-300 hover:bg-slate-800"
            >
              <ArrowLeftIcon className="w-4 h-4 mr-2" />
              {currentStep === 0 ? "Back to Start" : "Previous"}
            </Button>

            <div className="text-sm text-slate-500">
              Step {currentStep} of {demoSteps.length}
            </div>

            {currentStep < demoSteps.length ? (
              <Button
                onClick={handleNext}
                className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:via-amber-600 hover:to-orange-700 shadow-sm shadow-orange-500/20"
              >
                Next
                <ArrowRightIcon className="w-4 h-4 ml-2" />
              </Button>
            ) : (
              <Link to="/login">
                <Button className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:via-amber-600 hover:to-orange-700 shadow-sm shadow-orange-500/20">
                  Start Using Hyvara
                  <ArrowRightIcon className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            )}
          </div>
        )}
      </div>

      {/* Role Selection Dialog */}
      <Dialog open={showRoleSelection} onOpenChange={setShowRoleSelection}>
        <DialogContent className="sm:max-w-2xl bg-slate-900 border-slate-800 text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center mb-2">
              Choose Your Demo Path
            </DialogTitle>
            <DialogDescription className="text-slate-400 text-center">
              Select which perspective you'd like to experience
            </DialogDescription>
          </DialogHeader>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            {/* Brand Account Executive Option */}
            <button
              onClick={() => handleRoleSelect("brand")}
              className="group relative p-6 bg-slate-800/50 border-2 border-slate-700 rounded-xl hover:border-orange-500 hover:bg-slate-800 transition-all text-left"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />

              <div className="relative space-y-4">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center border border-orange-500/30">
                    <BuildingIcon className="w-6 h-6 text-orange-400" />
                  </div>
                  <div className="w-6 h-6 rounded-full border-2 border-slate-600 group-hover:border-orange-500 group-hover:bg-orange-500 flex items-center justify-center transition-all">
                    <CheckIcon className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Brand Account Executive
                  </h3>
                  <p className="text-sm text-slate-400 mb-3">
                    Adobe Account Executive
                  </p>
                  <ul className="space-y-2 text-sm text-slate-400">
                    <li className="flex items-start gap-2">
                      <span className="text-orange-400 mt-0.5">•</span>
                      <span>Upload your target account list</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-orange-400 mt-0.5">•</span>
                      <span>Find partners with influence at your accounts</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-orange-400 mt-0.5">•</span>
                      <span>Request warm intros and presales support</span>
                    </li>
                  </ul>
                </div>
              </div>
            </button>

            {/* Partner Account Executive Option */}
            <button
              onClick={() => handleRoleSelect("partner")}
              className="group relative p-6 bg-slate-800/50 border-2 border-slate-700 rounded-xl hover:border-orange-500 hover:bg-slate-800 transition-all text-left"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />

              <div className="relative space-y-4">
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center border border-orange-500/30">
                    <UsersIcon className="w-6 h-6 text-orange-400" />
                  </div>
                  <div className="w-6 h-6 rounded-full border-2 border-slate-600 group-hover:border-orange-500 group-hover:bg-orange-500 flex items-center justify-center transition-all">
                    <CheckIcon className="w-4 h-4 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    Partner Account Executive
                  </h3>
                  <p className="text-sm text-slate-400 mb-3">
                    Partner seeking brand collaboration
                  </p>
                  <ul className="space-y-2 text-sm text-slate-400">
                    <li className="flex items-start gap-2">
                      <span className="text-orange-400 mt-0.5">•</span>
                      <span>Upload your target account list and CRM</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-orange-400 mt-0.5">•</span>
                      <span>Match with brand AEs at your target accounts</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-orange-400 mt-0.5">•</span>
                      <span>
                        Offer support and build co-selling relationships
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </button>
          </div>

          <div className="mt-6 text-center">
            <p className="text-xs text-slate-500">
              You can switch perspectives anytime using the role toggle in the
              top-right corner
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
