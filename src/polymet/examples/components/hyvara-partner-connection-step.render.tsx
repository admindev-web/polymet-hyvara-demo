import { BrowserRouter } from "react-router-dom";
import { useEffect } from "react";
import { HyvaraPartnerConnectionStep } from "@/polymet/components/hyvara-partner-connection-step";

export default function HyvaraPartnerConnectionStepRender() {
  // FORCE DARK MODE
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.documentElement.classList.remove('light');
  }, []);

  return (
    <BrowserRouter>
      <div className="p-8 bg-slate-950 min-h-screen">
        <div className="max-w-6xl mx-auto">
          <HyvaraPartnerConnectionStep />
        </div>
      </div>
    </BrowserRouter>
  );
}
