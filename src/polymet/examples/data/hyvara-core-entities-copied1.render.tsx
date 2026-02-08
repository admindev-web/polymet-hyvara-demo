import {
  organizations,
  persons,
  accounts,
  trustSnapshots,
  matches,
  accountAssignments,
  interactions,
  verificationArtifacts,
  notifications,
} from "@/polymet/data/hyvara-core-entities-copied1";

export default function HyvaraCoreEntitiesRender() {
  return (
    <div className="p-8 space-y-8 bg-slate-950 text-white min-h-screen">
      <div>
        <h1 className="text-3xl font-bold mb-2">Hyvara Core Entities</h1>
        <p className="text-slate-400">
          10 canonical stored entities - frozen data contract
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4">
            1. Organizations ({organizations.length})
          </h2>
          <pre className="text-xs bg-slate-950 p-4 rounded overflow-auto max-h-64">
            {JSON.stringify(organizations, null, 2)}
          </pre>
        </div>

        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4">
            2. Persons ({persons.length})
          </h2>
          <pre className="text-xs bg-slate-950 p-4 rounded overflow-auto max-h-64">
            {JSON.stringify(persons, null, 2)}
          </pre>
        </div>

        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4">
            3. Accounts ({accounts.length})
          </h2>
          <pre className="text-xs bg-slate-950 p-4 rounded overflow-auto max-h-64">
            {JSON.stringify(accounts, null, 2)}
          </pre>
        </div>

        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4">
            5. Trust Snapshots ({trustSnapshots.length})
          </h2>
          <pre className="text-xs bg-slate-950 p-4 rounded overflow-auto max-h-64">
            {JSON.stringify(trustSnapshots, null, 2)}
          </pre>
        </div>

        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4">
            6. Matches ({matches.length})
          </h2>
          <pre className="text-xs bg-slate-950 p-4 rounded overflow-auto max-h-64">
            {JSON.stringify(matches, null, 2)}
          </pre>
        </div>

        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4">
            7. Account Assignments ({accountAssignments.length})
          </h2>
          <pre className="text-xs bg-slate-950 p-4 rounded overflow-auto max-h-64">
            {JSON.stringify(accountAssignments, null, 2)}
          </pre>
        </div>

        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4">
            8. Interactions ({interactions.length})
          </h2>
          <pre className="text-xs bg-slate-950 p-4 rounded overflow-auto max-h-64">
            {JSON.stringify(interactions, null, 2)}
          </pre>
        </div>

        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4">
            9. Verification Artifacts ({verificationArtifacts.length})
          </h2>
          <pre className="text-xs bg-slate-950 p-4 rounded overflow-auto max-h-64">
            {JSON.stringify(verificationArtifacts, null, 2)}
          </pre>
        </div>

        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <h2 className="text-xl font-bold mb-4">
            10. Notifications ({notifications.length})
          </h2>
          <pre className="text-xs bg-slate-950 p-4 rounded overflow-auto max-h-64">
            {JSON.stringify(notifications, null, 2)}
          </pre>
        </div>
      </div>

      <div className="p-6 bg-orange-950/20 border border-orange-800 rounded-xl">
        <h3 className="text-lg font-semibold text-orange-400 mb-4">
          ✅ Frozen Data Contract
        </h3>
        <ul className="space-y-2 text-sm text-slate-300">
          <li>• Exactly 10 stored entities</li>
          <li>• Trust Snapshots are immutable</li>
          <li>• No derived concepts stored</li>
          <li>• Deal intent in AccountAssignment notes</li>
          <li>• MSA as VerificationArtifact</li>
          <li>• Match status in Match entity</li>
          <li>• Coordination in AccountAssignment</li>
        </ul>
      </div>
    </div>
  );
}
