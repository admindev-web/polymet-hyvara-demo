import { BrowserRouter } from "react-router-dom";

export default function HyvaraCompatibilityRender() {
  return (
    <BrowserRouter>
      <div className="p-8 space-y-8 bg-slate-950 text-white min-h-screen">
        <div>
          <h1 className="text-3xl font-bold mb-2">
            Hyvara Compatibility Layer
          </h1>
          <p className="text-slate-400">
            Maintains backward compatibility with existing components while
            using normalized data model
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
            <h2 className="text-xl font-bold mb-4">Transformation Functions</h2>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                •{" "}
                <code className="text-orange-400">transformToLegacyUser()</code>
              </li>
              <li>
                •{" "}
                <code className="text-orange-400">
                  transformToLegacyMatch()
                </code>
              </li>
              <li>
                •{" "}
                <code className="text-orange-400">
                  transformToLegacyAccount()
                </code>
              </li>
              <li>
                •{" "}
                <code className="text-orange-400">
                  transformToLegacyMessage()
                </code>
              </li>
              <li>
                •{" "}
                <code className="text-orange-400">
                  transformToLegacyMeetingRequest()
                </code>
              </li>
              <li>
                • <code className="text-orange-400">getMSAStatus()</code>
              </li>
            </ul>
          </div>

          <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
            <h2 className="text-xl font-bold mb-4">Legacy Types Supported</h2>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                • <code className="text-blue-400">User</code> (Person + Org +
                Profiles)
              </li>
              <li>
                • <code className="text-blue-400">LegacyMatch</code> (Match +
                Intelligence)
              </li>
              <li>
                • <code className="text-blue-400">LegacyAccount</code> (Account
                + Deal Intent)
              </li>
              <li>
                • <code className="text-blue-400">PresalesRequest</code>
              </li>
              <li>
                • <code className="text-blue-400">PartnerCapabilities</code>
              </li>
            </ul>
          </div>
        </div>

        <div className="p-6 bg-green-950/20 border border-green-800 rounded-xl">
          <h3 className="text-lg font-semibold text-green-400 mb-4">
            ✅ Backward Compatibility
          </h3>
          <ul className="space-y-2 text-sm text-slate-300">
            <li>• Existing components continue to work without changes</li>
            <li>
              • Legacy data structures transformed from normalized entities
            </li>
            <li>• Deal intent extracted from AccountAssignment notes</li>
            <li>• MSA status derived from VerificationArtifacts</li>
            <li>• Match intelligence computed on-demand</li>
          </ul>
        </div>

        <div className="p-6 bg-orange-950/20 border border-orange-800 rounded-xl">
          <h3 className="text-lg font-semibold text-orange-400 mb-4">
            🔄 Migration Path
          </h3>
          <div className="space-y-4 text-sm text-slate-300">
            <div>
              <p className="font-semibold text-orange-300 mb-2">
                Phase 1: Compatibility Layer (Current)
              </p>
              <p className="text-slate-400">
                Use transformation functions to maintain backward compatibility
              </p>
            </div>
            <div>
              <p className="font-semibold text-orange-300 mb-2">
                Phase 2: Gradual Migration
              </p>
              <p className="text-slate-400">
                Update components one by one to use normalized entities directly
              </p>
            </div>
            <div>
              <p className="font-semibold text-orange-300 mb-2">
                Phase 3: Remove Compatibility Layer
              </p>
              <p className="text-slate-400">
                Once all components migrated, remove legacy types and
                transformations
              </p>
            </div>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}
