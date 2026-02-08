import { BrowserRouter } from "react-router-dom";
import { HyvaraDemoStepOwnership } from "@/polymet/components/hyvara-demo-step-ownership-copied1";

export default function HyvaraDemoStepOwnershipRender() {
  return (
    <BrowserRouter>
      <div className="p-8 bg-slate-950 min-h-screen">
        <div className="max-w-6xl mx-auto">
          <HyvaraDemoStepOwnership />
        </div>
      </div>
    </BrowserRouter>
  );
}
