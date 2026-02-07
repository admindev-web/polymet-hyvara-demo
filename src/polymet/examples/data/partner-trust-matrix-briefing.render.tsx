import { BrowserRouter } from "react-router-dom";
import partnerTrustMatrixBriefing from "@/polymet/data/partner-trust-matrix-briefing";

export default function PartnerTrustMatrixBriefingRender() {
  return (
    <BrowserRouter>
      <div className="p-8 space-y-8 bg-slate-950 text-white min-h-screen">
        <div>
          <h1 className="text-3xl font-bold mb-2">
            Partner AE Trust Matrix - ChatGPT Briefing
          </h1>
          <p className="text-slate-400">
            Comprehensive documentation of the Partner AE Trust Matrix implementation
          </p>
        </div>

        {/* Overview */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4 text-orange-400">Overview</h2>
          <div className="space-y-2 text-sm">
            <p><strong>Title:</strong> {partnerTrustMatrixBriefing.overview.title}</p>
            <p><strong>Purpose:</strong> {partnerTrustMatrixBriefing.overview.purpose}</p>
            <p><strong>Key Insight:</strong> {partnerTrustMatrixBriefing.overview.keyInsight}</p>
            <p><strong>User Persona:</strong> {partnerTrustMatrixBriefing.overview.userPersona}</p>
          </div>
        </div>

        {/* Data Model */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4 text-orange-400">Data Model</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Customer Level</h3>
              <ul className="space-y-1 text-sm text-slate-300">
                {partnerTrustMatrixBriefing.dataModel.customerLevel.attributes.map((attr, i) => (
                  <li key={i}>• {attr}</li>
                ))}
              </ul>
              <p className="text-xs text-slate-400 mt-2 italic">
                {partnerTrustMatrixBriefing.dataModel.customerLevel.note}
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Brand Cell Level</h3>
              <ul className="space-y-1 text-sm text-slate-300">
                {partnerTrustMatrixBriefing.dataModel.brandCellLevel.attributes.map((attr, i) => (
                  <li key={i}>• {attr}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* UI Features */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4 text-orange-400">UI Features</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Brand Scope Control</h3>
              <p className="text-sm text-slate-300 mb-2">
                {partnerTrustMatrixBriefing.uiFeatures.brandScopeControl.description}
              </p>
              <p className="text-xs text-slate-400 italic">
                {partnerTrustMatrixBriefing.uiFeatures.brandScopeControl.note}
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Quick Filters</h3>
              <div className="space-y-2">
                {partnerTrustMatrixBriefing.uiFeatures.quickFilters.filters.map((filter, i) => (
                  <div key={i} className="p-3 bg-slate-800/50 border border-slate-700 rounded">
                    <p className="text-sm font-semibold text-white">{filter.name}</p>
                    <p className="text-xs text-slate-400">Level: {filter.level}</p>
                    <p className="text-xs text-slate-400">Logic: {filter.logic}</p>
                    <p className="text-xs text-slate-400">Behavior: {filter.behavior}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Business Logic */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4 text-orange-400">Business Logic</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Trust Calculation</h3>
              <ul className="space-y-1 text-sm text-slate-300">
                {partnerTrustMatrixBriefing.businessLogic.trustCalculation.dimensions.map((dim, i) => (
                  <li key={i}>• {dim}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">NDA/MSA Logic</h3>
              <p className="text-sm text-slate-300 mb-2">
                <strong>Level:</strong> {partnerTrustMatrixBriefing.businessLogic.ndaMsaLogic.level}
              </p>
              <p className="text-sm text-slate-300 mb-2">
                <strong>Meaning:</strong> {partnerTrustMatrixBriefing.businessLogic.ndaMsaLogic.meaning}
              </p>
              <p className="text-sm text-slate-300">
                <strong>Impact:</strong> {partnerTrustMatrixBriefing.businessLogic.ndaMsaLogic.impact}
              </p>
            </div>
          </div>
        </div>

        {/* Key Design Decisions */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4 text-orange-400">Key Design Decisions</h2>
          <div className="space-y-4">
            {Object.entries(partnerTrustMatrixBriefing.designDecisions).map(([key, decision]) => (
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

        {/* User Workflows */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4 text-orange-400">User Workflows</h2>
          <div className="space-y-4">
            {Object.entries(partnerTrustMatrixBriefing.userWorkflows).map(([key, workflow]) => (
              <div key={key} className="p-3 bg-slate-800/50 border border-slate-700 rounded">
                <p className="text-sm font-semibold text-white mb-2">{workflow.goal}</p>
                <div className="space-y-1 mb-2">
                  {workflow.steps.map((step, i) => (
                    <p key={i} className="text-xs text-slate-400">
                      {i + 1}. {step}
                    </p>
                  ))}
                </div>
                <p className="text-xs text-green-400">
                  <strong>Result:</strong> {workflow.result}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Sample Data */}
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4 text-orange-400">Sample Data Summary</h2>
          <div className="space-y-2">
            {partnerTrustMatrixBriefing.sampleData.customers.map((customer, i) => (
              <div key={i} className="p-2 bg-slate-800/50 border border-slate-700 rounded text-xs">
                <p className="font-semibold text-white">{customer.name}</p>
                <p className="text-slate-400">
                  NDA: {customer.hasNDA ? '✓' : '✗'} | MSA: {customer.hasMSA ? '✓' : '✗'} | 
                  Projects: {customer.projectsDelivered} | Active Brands: {customer.activeBrands}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Narrative Context */}
        <div className="p-6 bg-orange-950/20 border border-orange-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4 text-orange-400">Narrative Context</h2>
          <div className="space-y-2 text-sm">
            <p><strong>Demo Step:</strong> {partnerTrustMatrixBriefing.narrativeContext.demoStep}</p>
            <p><strong>Key Message:</strong> {partnerTrustMatrixBriefing.narrativeContext.keyMessage}</p>
            <p><strong>User Emotion:</strong> {partnerTrustMatrixBriefing.narrativeContext.userEmotion}</p>
            <p><strong>Business Value:</strong> {partnerTrustMatrixBriefing.narrativeContext.businessValue}</p>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}