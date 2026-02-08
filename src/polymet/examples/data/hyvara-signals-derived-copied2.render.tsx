import { BrowserRouter } from "react-router-dom";
import { exampleMatchIntelligence } from "@/polymet/data/hyvara-signals-derived-copied2";

export default function HyvaraSignalsDerivedRender() {
  return (
    <BrowserRouter>
      <div className="p-8 space-y-8 bg-slate-950 text-white min-h-screen">
        <div>
          <h1 className="text-3xl font-bold mb-2">
            Hyvara Signals & Derived Data
          </h1>
          <p className="text-slate-400">
            Non-stored concepts: signals, derived data, and UX presentations
          </p>
        </div>

        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4">
            Example: Match Intelligence (Derived)
          </h2>
          <pre className="text-xs bg-slate-950 p-4 rounded overflow-auto">
            {JSON.stringify(exampleMatchIntelligence, null, 2)}
          </pre>
        </div>

        <div className="p-6 bg-orange-950/20 border border-orange-800 rounded-xl">
          <h3 className="text-lg font-semibold text-orange-400 mb-4">
            🔄 Derived Concepts
          </h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>
              • <strong>Signals</strong>: Inputs to trust calculation (not
              stored)
            </li>
            <li>
              • <strong>Match Intelligence</strong>: Computed from Match +
              TrustSnapshot + Profiles
            </li>
            <li>
              • <strong>Trust Explanation</strong>: Generated from TrustSnapshot
              + Profiles + Artifacts
            </li>
            <li>
              • <strong>Partner Comparison</strong>: UX-only presentation (not
              stored)
            </li>
            <li>
              • <strong>Rankings</strong>: Computed at query time (not stored)
            </li>
          </ul>
        </div>

        <div className="p-6 bg-blue-950/20 border border-blue-800 rounded-xl">
          <h3 className="text-lg font-semibold text-blue-400 mb-4">
            📊 Signals vs Memory vs UX
          </h3>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div>
              <p className="font-semibold text-blue-300 mb-2">Signals</p>
              <ul className="space-y-1 text-slate-400">
                <li>• Certifications</li>
                <li>• Vertical experience</li>
                <li>• Deal history</li>
                <li>• MSA presence</li>
                <li>• Engagement indicators</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-blue-300 mb-2">Memory</p>
              <ul className="space-y-1 text-slate-400">
                <li>• Partner selection</li>
                <li>• Match creation</li>
                <li>• Account assignments</li>
                <li>• Meetings logged</li>
                <li>• Notes</li>
              </ul>
            </div>
            <div>
              <p className="font-semibold text-blue-300 mb-2">UX</p>
              <ul className="space-y-1 text-slate-400">
                <li>• Rankings</li>
                <li>• Comparisons</li>
                <li>• Highlights</li>
                <li>• "Why this partner"</li>
                <li>• Trust narratives</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}
