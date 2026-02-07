import { BrowserRouter } from "react-router-dom";
import partnerDashboardBriefing from "@/polymet/data/partner-dashboard-briefing";

export default function PartnerDashboardBriefingRender() {
  return (
    <BrowserRouter>
      <div className="p-8 space-y-8 bg-slate-950 text-white min-h-screen">
        <div>
          <h1 className="text-3xl font-bold mb-2">
            Partner Dashboard - ChatGPT Briefing
          </h1>
          <p className="text-slate-400">
            Comprehensive documentation of the Partner AE Dashboard implementation
          </p>
        </div>

        {/* Overview */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4 text-orange-400">Overview</h2>
          <div className="space-y-2 text-sm">
            <p><strong>Title:</strong> {partnerDashboardBriefing.overview.title}</p>
            <p><strong>Purpose:</strong> {partnerDashboardBriefing.overview.purpose}</p>
            <p><strong>Key Insight:</strong> {partnerDashboardBriefing.overview.keyInsight}</p>
            <p><strong>User Persona:</strong> {partnerDashboardBriefing.overview.userPersona}</p>
            <p><strong>Route:</strong> <code className="text-orange-400">{partnerDashboardBriefing.overview.route}</code></p>
          </div>
        </div>

        {/* Core Value */}
        <div className="p-6 bg-orange-950/20 border border-orange-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4 text-orange-400">Core Value: The Partner Advantage</h2>
          <div className="space-y-2 text-sm">
            <p><strong>Unique Position:</strong> {partnerDashboardBriefing.coreValue.uniquePosition}</p>
            <p><strong>Hidden Leverage:</strong> {partnerDashboardBriefing.coreValue.hiddenLeverage}</p>
            <p><strong>Revenue Multiplier:</strong> {partnerDashboardBriefing.coreValue.revenueMultiplier}</p>
            <p><strong>Example:</strong> {partnerDashboardBriefing.coreValue.example}</p>
          </div>
        </div>

        {/* Sample Data Summary */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4 text-orange-400">Sample Data (5 Accounts)</h2>
          <div className="space-y-3">
            {partnerDashboardBriefing.sampleData.accounts.map((account, i) => (
              <div key={i} className="p-3 bg-slate-800/50 border border-slate-700 rounded">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-white">{account.name}</p>
                    <p className="text-xs text-slate-400">
                      {account.type} • {account.industry} • {account.employees}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-white">{account.opportunity}</p>
                    <p className="text-xs text-slate-400">{account.lastActivity}</p>
                  </div>
                </div>
                <div className="space-y-1">
                  {account.brands.map((brand, j) => (
                    <div key={j} className="text-xs text-slate-300 flex items-center gap-2">
                      <span className="text-orange-400">•</span>
                      <span>{brand.name}</span>
                      <span className="text-slate-500">→</span>
                      <span>{brand.ae}</span>
                      {brand.stage && <span className="text-slate-500">({brand.stage})</span>}
                      <span className={`ml-auto px-2 py-0.5 rounded ${
                        brand.tier === 'high' ? 'bg-green-500/20 text-green-400' :
                        brand.tier === 'medium' ? 'bg-blue-500/20 text-blue-400' :
                        'bg-yellow-500/20 text-yellow-400'
                      }`}>
                        {brand.trust}
                      </span>
                    </div>
                  ))}
                </div>
                {account.parallelOpportunities > 0 && (
                  <div className="mt-2 text-xs text-orange-400 font-semibold">
                    ⚡ {account.parallelOpportunities} parallel opportunities
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* UI Structure */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4 text-orange-400">UI Structure</h2>
          <div className="space-y-4 text-sm">
            <div>
              <p className="font-semibold text-white mb-2">Header</p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs text-slate-400 mb-1">Left Side:</p>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {partnerDashboardBriefing.uiStructure.header.left.map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs text-slate-400 mb-1">Right Side:</p>
                  <ul className="space-y-1 text-xs text-slate-300">
                    {partnerDashboardBriefing.uiStructure.header.right.map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div>
              <p className="font-semibold text-white mb-2">Stats Overview (4 Cards)</p>
              <div className="grid grid-cols-4 gap-2">
                {partnerDashboardBriefing.uiStructure.statsOverview.cards.map((card, i) => (
                  <div key={i} className="p-2 bg-slate-800/50 border border-slate-700 rounded text-xs">
                    <p className="text-slate-400">{card.label}</p>
                    <p className="text-lg font-bold text-white">{card.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Business Logic */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4 text-orange-400">Business Logic</h2>
          <div className="space-y-4 text-sm">
            <div>
              <p className="font-semibold text-white mb-2">Trust Scores</p>
              <p className="text-slate-300 mb-2">{partnerDashboardBriefing.businessLogic.trustScores.description}</p>
              <ul className="space-y-1 text-xs text-slate-400">
                {partnerDashboardBriefing.businessLogic.trustScores.dimensions.map((dim, i) => (
                  <li key={i}>• {dim}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-semibold text-white mb-2">Parallel Opportunities Logic</p>
              <p className="text-slate-300">{partnerDashboardBriefing.businessLogic.parallelOpportunitiesLogic.significance}</p>
            </div>
          </div>
        </div>

        {/* Key Design Decisions */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4 text-orange-400">Key Design Decisions</h2>
          <div className="space-y-3">
            {Object.entries(partnerDashboardBriefing.designDecisions).map(([key, decision]) => (
              <div key={key} className="p-3 bg-slate-800/50 border border-slate-700 rounded">
                <p className="text-sm font-semibold text-white mb-1">{decision.decision}</p>
                <p className="text-xs text-slate-400 mb-1">
                  <strong>Rationale:</strong> {decision.rationale}
                </p>
                <p className="text-xs text-slate-400">
                  <strong>Implementation:</strong> {decision.implementation}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Narrative Context */}
        <div className="p-6 bg-orange-950/20 border border-orange-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4 text-orange-400">Narrative Context</h2>
          <div className="space-y-2 text-sm">
            <p><strong>Demo Journey Position:</strong> {partnerDashboardBriefing.narrativeContext.demoJourneyPosition}</p>
            <p><strong>Previous Step:</strong> {partnerDashboardBriefing.narrativeContext.previousStep}</p>
            <p><strong>Key Message:</strong> {partnerDashboardBriefing.narrativeContext.keyMessage}</p>
            <p><strong>User Emotion:</strong> {partnerDashboardBriefing.narrativeContext.userEmotion}</p>
            <p><strong>Business Value:</strong> {partnerDashboardBriefing.narrativeContext.businessValue}</p>
          </div>
        </div>

        {/* Export Instructions */}
        <div className="p-6 bg-blue-950/20 border border-blue-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4 text-blue-400">How to Use This Briefing</h2>
          <div className="space-y-2 text-sm text-slate-300">
            <p>1. Copy the entire JSON object from the code file</p>
            <p>2. Share with ChatGPT with context: "Here's the Partner Dashboard implementation for Hyvara"</p>
            <p>3. ChatGPT will understand the data model, UI structure, business logic, and design decisions</p>
            <p>4. Use for: feature requests, bug fixes, enhancements, documentation, or architectural discussions</p>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}