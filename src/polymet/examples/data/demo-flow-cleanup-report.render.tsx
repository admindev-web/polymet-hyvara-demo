import { BrowserRouter } from "react-router-dom";
import demoFlowCleanupReport from "@/polymet/data/demo-flow-cleanup-report";

export default function DemoFlowCleanupReportRender() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-white p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="border-b border-orange-500/30 pb-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-lg bg-orange-500/20 border border-orange-500/30 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-orange-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <div>
                <h1 className="text-3xl font-bold text-white">
                  Demo Flow Cleanup Report
                </h1>
                <p className="text-slate-400">Demo Flow Guardian Enforcement</p>
              </div>
            </div>
            <p className="text-slate-300 text-lg">{demoFlowCleanupReport.objective}</p>
          </div>

          {/* Files Modified */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-orange-400">Files Modified</h2>
            <div className="space-y-4">
              {demoFlowCleanupReport.filesModified.map((file, index) => (
                <div
                  key={index}
                  className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 space-y-3"
                >
                  <code className="text-orange-400 font-semibold">{file.file}</code>
                  <ul className="space-y-2 text-sm text-slate-300">
                    {file.changes.map((change, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-slate-500">•</span>
                        <span>{change}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Demo Flow Integrity */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-orange-400">
              Demo Flow Integrity
            </h2>
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 space-y-4">
              <div>
                <p className="text-sm text-slate-400 mb-1">Entry Point</p>
                <code className="text-orange-400 font-semibold">
                  {demoFlowCleanupReport.demoFlowIntegrity.entryPoint}
                </code>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-white">Brand Flow</h3>
                  <div className="space-y-1 text-sm">
                    <p className="text-slate-400">
                      Route:{" "}
                      <code className="text-orange-400">
                        {demoFlowCleanupReport.demoFlowIntegrity.brandFlow.route}
                      </code>
                    </p>
                    <p className="text-slate-400">
                      Steps:{" "}
                      <span className="text-white">
                        {demoFlowCleanupReport.demoFlowIntegrity.brandFlow.steps}
                      </span>
                    </p>
                    <p className="text-slate-400">
                      End Behavior:{" "}
                      <span className="text-white">
                        {
                          demoFlowCleanupReport.demoFlowIntegrity.brandFlow
                            .endBehavior
                        }
                      </span>
                    </p>
                    <p className="text-slate-400">
                      Dashboard Access:{" "}
                      <span className="text-red-400 font-semibold">
                        {
                          demoFlowCleanupReport.demoFlowIntegrity.brandFlow
                            .dashboardAccess
                        }
                      </span>
                    </p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-white">
                    Partner Flow
                  </h3>
                  <div className="space-y-1 text-sm">
                    <p className="text-slate-400">
                      Route:{" "}
                      <code className="text-orange-400">
                        {demoFlowCleanupReport.demoFlowIntegrity.partnerFlow.route}
                      </code>
                    </p>
                    <p className="text-slate-400">
                      Steps:{" "}
                      <span className="text-white">
                        {demoFlowCleanupReport.demoFlowIntegrity.partnerFlow.steps}
                      </span>
                    </p>
                    <p className="text-slate-400">
                      End Behavior:{" "}
                      <span className="text-white">
                        {
                          demoFlowCleanupReport.demoFlowIntegrity.partnerFlow
                            .endBehavior
                        }
                      </span>
                    </p>
                    <p className="text-slate-400">
                      Dashboard Access:{" "}
                      <span className="text-red-400 font-semibold">
                        {
                          demoFlowCleanupReport.demoFlowIntegrity.partnerFlow
                            .dashboardAccess
                        }
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm text-slate-400 mb-1">Exit Behavior</p>
                <p className="text-white">
                  {demoFlowCleanupReport.demoFlowIntegrity.exitBehavior}
                </p>
              </div>
            </div>
          </div>

          {/* Validation Checklist */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-orange-400">
              Validation Checklist
            </h2>
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(
                  demoFlowCleanupReport.validationChecklist
                ).map(([check, status]) => (
                  <div key={check} className="flex items-center justify-between">
                    <span className="text-sm text-slate-300">{check}</span>
                    <span className="text-green-400 font-semibold">{status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Demo Flow Guardian Rules */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-orange-400">
              Demo Flow Guardian Rules
            </h2>
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <ul className="space-y-2 text-sm text-slate-300">
                {Object.entries(
                  demoFlowCleanupReport.demoFlowGuardianRules
                ).map(([key, rule]) => (
                  <li key={key} className="flex items-start gap-2">
                    <span className="text-green-400 font-semibold">✓</span>
                    <span>{rule.replace("✅ ", "")}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Conclusion */}
          <div className="bg-gradient-to-r from-orange-500/10 via-orange-500/5 to-transparent border border-orange-500/30 rounded-xl p-8">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-green-500/20 border border-green-500/30 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-green-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {demoFlowCleanupReport.conclusion.status}
                  </h3>
                  <p className="text-slate-300">
                    {demoFlowCleanupReport.conclusion.summary}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-400 mb-2">
                    Next Steps:
                  </p>
                  <ul className="space-y-1 text-sm text-slate-300">
                    {demoFlowCleanupReport.conclusion.nextSteps.map(
                      (step, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <span className="text-orange-400">→</span>
                          <span>{step}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}
