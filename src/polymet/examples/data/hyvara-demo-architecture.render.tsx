import { BrowserRouter } from "react-router-dom";
import demoArchitecture from "@/polymet/data/hyvara-demo-architecture";

export default function HyvaraDemoArchitectureRender() {
  return (
    <BrowserRouter>
      <div className="p-8 space-y-8 bg-slate-950 text-white min-h-screen">
        <div>
          <h1 className="text-3xl font-bold mb-2">Hyvara Demo Architecture</h1>
          <p className="text-slate-400">
            Dual-flow demo structure with independent Brand and Partner paths
          </p>
        </div>

        {/* Overview */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4">Overview</h2>
          <p className="text-sm text-slate-300 whitespace-pre-line">
            {demoArchitecture.overview}
          </p>
        </div>

        {/* Flows */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold">Demo Flows</h2>
          {demoArchitecture.flows.map((flow, index) => (
            <div
              key={index}
              className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-orange-400">
                  {flow.name}
                </h3>
                <code className="text-xs text-slate-400 bg-slate-800 px-2 py-1 rounded">
                  {flow.entryPoint}
                </code>
              </div>
              <p className="text-sm text-slate-300 whitespace-pre-line">
                {flow.narrative}
              </p>
              <div>
                <p className="text-sm font-semibold text-slate-400 mb-2">
                  Key Features:
                </p>
                <ul className="space-y-1 text-sm text-slate-300">
                  {flow.keyFeatures.map((feature, i) => (
                    <li key={i}>• {feature}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Routing Structure */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4">Routing Structure</h2>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-3">
              <code className="text-orange-400 bg-slate-800 px-2 py-1 rounded">
                {demoArchitecture.routingStructure.entry}
              </code>
              <span className="text-slate-400">→ Entry page (role selection)</span>
            </div>
            <div className="flex items-center gap-3">
              <code className="text-orange-400 bg-slate-800 px-2 py-1 rounded">
                {demoArchitecture.routingStructure.brandFlow}
              </code>
              <span className="text-slate-400">→ Brand AE demo flow</span>
            </div>
            <div className="flex items-center gap-3">
              <code className="text-orange-400 bg-slate-800 px-2 py-1 rounded">
                {demoArchitecture.routingStructure.partnerFlow}
              </code>
              <span className="text-slate-400">→ Partner AE demo flow</span>
            </div>
          </div>
        </div>

        {/* Design Principles */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4">Design Principles</h2>
          <ul className="space-y-2 text-sm text-slate-300">
            {demoArchitecture.designPrinciples.map((principle, index) => (
              <li key={index}>• {principle}</li>
            ))}
          </ul>
        </div>

        {/* Shared Components */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4">
            Shared Components ({demoArchitecture.sharedComponents.length})
          </h2>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {demoArchitecture.sharedComponents.map((component, index) => (
              <code
                key={index}
                className="text-slate-400 bg-slate-800 px-2 py-1 rounded"
              >
                {component}
              </code>
            ))}
          </div>
        </div>

        {/* Migration Notes */}
        <div className="p-6 bg-blue-950/20 border border-blue-800 rounded-xl">
          <h2 className="text-xl font-bold text-blue-400 mb-4">
            Migration Notes
          </h2>
          <div className="space-y-3 text-sm text-slate-300">
            <p>
              The original demo page used role-based conditionals and a role
              switcher. This has been replaced with:
            </p>
            <ul className="space-y-1 ml-4">
              <li>
                1. <code className="text-blue-400">@/polymet/pages/hyvara-demo-entry</code> - Role selection
              </li>
              <li>
                2. <code className="text-blue-400">@/polymet/pages/hyvara-demo-brand</code> - Brand AE flow
              </li>
              <li>
                3. <code className="text-blue-400">@/polymet/pages/hyvara-demo-partner</code> - Partner AE flow
              </li>
            </ul>
            <p className="text-slate-400 italic">
              The role switcher component is no longer used in demo flows. Each
              flow is now a separate, independent experience.
            </p>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}
