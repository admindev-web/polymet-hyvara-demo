import { BrowserRouter } from "react-router-dom";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  HyvaraDemoStepper,
  demoSteps,
} from "@/polymet/components/hyvara-demo-stepper";

export default function HyvaraDemoStepperRender() {
  const [currentStep, setCurrentStep] = useState(1);

  return (
    <BrowserRouter>
      <div className="p-8 bg-slate-950 min-h-screen">
        <div className="max-w-6xl mx-auto space-y-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Demo Stepper</h2>
            <p className="text-slate-400">
              6-step narrative flow for executive demo
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-8">
            <HyvaraDemoStepper
              currentStep={currentStep}
              onStepClick={setCurrentStep}
            />
          </div>

          <div className="flex justify-center gap-4">
            <Button
              onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
              disabled={currentStep === 1}
              variant="outline"
              className="border-slate-700 text-slate-300 hover:bg-slate-800"
            >
              Previous
            </Button>
            <Button
              onClick={() => setCurrentStep(Math.min(6, currentStep + 1))}
              disabled={currentStep === 6}
              className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
            >
              Next
            </Button>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}
