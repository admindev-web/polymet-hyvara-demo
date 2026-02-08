import cleanupReport from "@/polymet/data/cleanup-summary-report";

export default function CleanupSummaryReportRender() {
  const { deletedFiles, remainingFiles, potentialIssues, recommendations, cleanupStats } = cleanupReport;

  return (
    <div className="p-8 space-y-8 bg-slate-950 text-white min-h-screen">
      {/* Header */}
      <div className="space-y-4">
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500">
          Hyvara Demo Cleanup Summary
        </h1>
        <p className="text-lg text-slate-400">
          Comprehensive report of all cleanup activities and current project status
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <div className="text-3xl font-bold text-red-400">{cleanupStats.totalFilesDeleted}</div>
          <div className="text-sm text-slate-400 mt-1">Files Deleted</div>
        </div>
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <div className="text-3xl font-bold text-green-400">{cleanupStats.totalFilesRemaining}</div>
          <div className="text-sm text-slate-400 mt-1">Files Remaining</div>
        </div>
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <div className="text-3xl font-bold text-amber-400">{cleanupStats.potentialIssuesCount}</div>
          <div className="text-sm text-slate-400 mt-1">Potential Issues</div>
        </div>
        <div className="p-6 bg-slate-900/50 border border-slate-800 rounded-xl">
          <div className="text-3xl font-bold text-orange-400">{cleanupStats.overallHealthScore}%</div>
          <div className="text-sm text-slate-400 mt-1">Health Score</div>
        </div>
      </div>

      {/* Deleted Files */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-white">Deleted Files ({deletedFiles.length})</h2>
        <div className="space-y-2">
          {deletedFiles.map((file, idx) => (
            <div
              key={idx}
              className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg hover:border-slate-700 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="font-mono text-sm text-slate-300">{file.path}</div>
                  <div className="text-xs text-slate-500 mt-1">{file.reason}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-1 bg-slate-800 border border-slate-700 rounded text-xs text-slate-400">
                    {file.type}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Active Files */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-white">Active Files ({remainingFiles.length})</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {remainingFiles.map((file, idx) => (
            <div
              key={idx}
              className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg hover:border-orange-500/30 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <div className="font-mono text-sm text-white truncate flex-1">
                    {file.path.split('/').pop()}
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0 ml-2">
                    <span className="px-2 py-1 bg-slate-800 border border-slate-700 rounded text-xs text-slate-400">
                      {file.type}
                    </span>
                    <span
                      className={`px-2 py-1 rounded text-xs ${
                        file.status === 'active'
                          ? 'bg-green-500/10 text-green-400 border border-green-500/30'
                          : 'bg-amber-500/10 text-amber-400 border border-amber-500/30'
                      }`}
                    >
                      {file.status}
                    </span>
                  </div>
                </div>
                {file.dependencies.length > 0 && (
                  <div className="text-xs text-slate-500">
                    Dependencies: {file.dependencies.length}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Potential Issues */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-white">Potential Issues ({potentialIssues.length})</h2>
        <div className="space-y-4">
          {potentialIssues.map((issue, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-xl border ${
                issue.severity === 'high'
                  ? 'bg-red-500/5 border-red-500/30'
                  : issue.severity === 'medium'
                    ? 'bg-amber-500/5 border-amber-500/30'
                    : 'bg-blue-500/5 border-blue-500/30'
              }`}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    issue.severity === 'high'
                      ? 'bg-red-500/20 text-red-400'
                      : issue.severity === 'medium'
                        ? 'bg-amber-500/20 text-amber-400'
                        : 'bg-blue-500/20 text-blue-400'
                  }`}
                >
                  {issue.severity.toUpperCase()}
                </div>
                <div className="flex-1 space-y-2">
                  <p className="text-white font-medium">{issue.description}</p>
                  <p className="text-sm text-slate-400">{issue.recommendation}</p>
                  <div className="text-xs text-slate-500">
                    Affected files: {issue.affectedFiles.length}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recommendations */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-white">Recommendations</h2>
        <div className="p-6 bg-gradient-to-br from-orange-500/5 to-amber-500/5 border border-orange-500/20 rounded-xl">
          <div className="space-y-2">
            {recommendations.map((rec, idx) => (
              <div key={idx} className="text-sm text-slate-300">
                {rec}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Health Score */}
      <div className="p-8 bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-xl text-center">
        <div className="text-6xl font-bold text-green-400 mb-2">
          {cleanupStats.overallHealthScore}%
        </div>
        <div className="text-lg text-slate-300">Overall Project Health</div>
        <div className="text-sm text-slate-400 mt-2">
          All critical issues resolved • Demo flows functional • No broken imports
        </div>
      </div>
    </div>
  );
}