import { BrowserRouter } from "react-router-dom";
import { useEffect } from "react";
import { HyvaraDemoStepDecisionPartner } from "@/polymet/components/hyvara-demo-step-decision-partner";

export default function HyvaraDemoStepDecisionPartnerRender() {
  // FORCE DARK MODE
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
  }, []);

  return (
    <BrowserRouter>
      <div className="p-8 bg-slate-950 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <HyvaraDemoStepDecisionPartner />
        </div>
      </div>
    </BrowserRouter>
  );
}
