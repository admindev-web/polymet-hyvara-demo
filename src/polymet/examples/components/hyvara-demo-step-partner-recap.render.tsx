import { BrowserRouter } from "react-router-dom";
import { useEffect } from "react";
import { HyvaraDemoStepPartnerRecap } from "@/polymet/components/hyvara-demo-step-partner-recap";

export default function HyvaraDemoStepPartnerRecapRender() {
  // FORCE DARK MODE
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
  }, []);

  return (
    <BrowserRouter>
      <div className="p-8 bg-slate-950 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <HyvaraDemoStepPartnerRecap 
            onActivate={() => console.log("Activate clicked")}
            onViewPricing={() => console.log("View pricing clicked")}
          />
        </div>
      </div>
    </BrowserRouter>
  );
}
