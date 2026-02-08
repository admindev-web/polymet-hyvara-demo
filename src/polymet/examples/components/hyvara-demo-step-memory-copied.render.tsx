import { BrowserRouter } from "react-router-dom";
import { HyvaraDemoStepMemory } from "@/polymet/components/hyvara-demo-step-memory-copied";

export default function HyvaraDemoStepMemoryRender() {
  return (
    <BrowserRouter>
      <div className="p-8 bg-slate-950 min-h-screen">
        <div className="max-w-5xl mx-auto">
          <HyvaraDemoStepMemory />
        </div>
      </div>
    </BrowserRouter>
  );
}
