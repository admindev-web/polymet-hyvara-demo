import { BrowserRouter } from "react-router-dom";
import { HyvaraDemoStepProblem } from "@/polymet/components/hyvara-demo-step-problem";

export default function HyvaraDemoStepProblemRender() {
  return (
    <BrowserRouter>
      <div className="p-8 bg-slate-950 min-h-screen">
        <div className="max-w-5xl mx-auto">
          <HyvaraDemoStepProblem />
        </div>
      </div>
    </BrowserRouter>
  );
}
