import { BrowserRouter } from "react-router-dom";
import { HyvaraDemoStepConnection } from "@/polymet/components/hyvara-demo-step-connection";

export default function HyvaraDemoStepConnectionRender() {
  return (
    <BrowserRouter>
      <div className="p-8 bg-slate-950 min-h-screen">
        <div className="max-w-6xl mx-auto">
          <HyvaraDemoStepConnection />
        </div>
      </div>
    </BrowserRouter>
  );
}
