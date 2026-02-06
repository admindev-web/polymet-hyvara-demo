import { BrowserRouter } from "react-router-dom";
import { HyvaraDemoArchitectureGuide } from "@/polymet/components/hyvara-demo-architecture-guide";

export default function HyvaraDemoArchitectureGuideRender() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 p-8">
        <div className="max-w-6xl mx-auto">
          <HyvaraDemoArchitectureGuide />
        </div>
      </div>
    </BrowserRouter>
  );
}
