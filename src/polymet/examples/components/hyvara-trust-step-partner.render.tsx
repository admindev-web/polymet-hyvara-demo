import { BrowserRouter } from "react-router-dom";
import { useEffect } from "react";
import { HyvaraTrustStepPartner } from "@/polymet/components/hyvara-trust-step-partner";

export default function HyvaraTrustStepPartnerRender() {
  // FORCE DARK MODE
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
  }, []);

  return (
    <BrowserRouter>
      <div className="p-8 bg-slate-950 min-h-screen">
        <div className="max-w-6xl mx-auto">
          <HyvaraTrustStepPartner />
        </div>
      </div>
    </BrowserRouter>
  );
}