import { BrowserRouter } from "react-router-dom";
import { useEffect } from "react";
import { HyvaraDemoStepProblemPartner } from "@/polymet/components/hyvara-demo-step-problem-partner";

export default function HyvaraDemoStepProblemPartnerRender() {
  // FORCE DARK MODE
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background p-8">
        <div className="max-w-6xl mx-auto">
          <HyvaraDemoStepProblemPartner />
        </div>
      </div>
    </BrowserRouter>
  );
}