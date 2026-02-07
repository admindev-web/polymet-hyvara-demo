import { BrowserRouter } from "react-router-dom";
import { HyvaraDemoStepProblemPartner } from "@/polymet/components/hyvara-demo-step-problem-partner";

export default function HyvaraDemoStepProblemPartnerRender() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 p-8">
        <div className="max-w-6xl mx-auto">
          <HyvaraDemoStepProblemPartner />
        </div>
      </div>
    </BrowserRouter>
  );
}