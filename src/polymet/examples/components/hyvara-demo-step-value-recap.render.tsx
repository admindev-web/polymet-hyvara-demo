import { BrowserRouter } from "react-router-dom";
import { HyvaraDemoStepValueRecap } from "@/polymet/components/hyvara-demo-step-value-recap";

export default function HyvaraDemoStepValueRecapRender() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 flex items-center justify-center p-8">
        <HyvaraDemoStepValueRecap
          onStartTrial={() => console.log("Start trial clicked")}
          onViewPricing={() => console.log("View pricing clicked")}
        />
      </div>
    </BrowserRouter>
  );
}
