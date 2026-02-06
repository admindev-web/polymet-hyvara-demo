import { BrowserRouter } from "react-router-dom";
import { HyvaraDemoStepDecision } from "@/polymet/components/hyvara-demo-step-decision";

export default function HyvaraDemoStepDecisionRender() {
  return (
    <BrowserRouter>
      <div className="p-8 bg-slate-950 min-h-screen">
        <div className="max-w-6xl mx-auto">
          <HyvaraDemoStepDecision />
        </div>
      </div>
    </BrowserRouter>
  );
}
