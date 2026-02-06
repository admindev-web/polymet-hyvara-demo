import { BrowserRouter } from "react-router-dom";
import { HyvaraDemoStepIngestion } from "@/polymet/components/hyvara-demo-step-ingestion";

export default function HyvaraDemoStepIngestionRender() {
  return (
    <BrowserRouter>
      <div className="p-8 bg-slate-950 min-h-screen">
        <div className="max-w-6xl mx-auto">
          <HyvaraDemoStepIngestion />
        </div>
      </div>
    </BrowserRouter>
  );
}
