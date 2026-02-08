import { BrowserRouter } from "react-router-dom";
import { HyvaraDemoStepPortfolio } from "@/polymet/components/hyvara-demo-step-portfolio-copied1";

export default function HyvaraDemoStepPortfolioRender() {
  return (
    <BrowserRouter>
      <div className="p-8 bg-slate-950 min-h-screen">
        <div className="max-w-5xl mx-auto">
          <HyvaraDemoStepPortfolio />
        </div>
      </div>
    </BrowserRouter>
  );
}
