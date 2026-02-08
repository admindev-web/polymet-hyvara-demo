import { BrowserRouter } from "react-router-dom";
import { HyvaraDemoStepTrust } from "@/polymet/components/hyvara-demo-step-trust-copied";

export default function HyvaraDemoStepTrustRender() {
  return (
    <BrowserRouter>
      <div className="p-8 bg-slate-950 min-h-screen">
        <div className="max-w-5xl mx-auto">
          <HyvaraDemoStepTrust />
        </div>
      </div>
    </BrowserRouter>
  );
}
