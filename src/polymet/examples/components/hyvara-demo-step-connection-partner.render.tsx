import { BrowserRouter } from "react-router-dom";
import { useEffect } from "react";
import { HyvaraDemoStepConnectionPartner } from "@/polymet/components/hyvara-demo-step-connection-partner";

export default function HyvaraDemoStepConnectionPartnerRender() {
  // FORCE DARK MODE
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
  }, []);

  return (
    <BrowserRouter>
      <div className="p-8 bg-slate-950 min-h-screen">
        <div className="max-w-6xl mx-auto">
          <HyvaraDemoStepConnectionPartner />
        </div>
      </div>
    </BrowserRouter>
  );
}
