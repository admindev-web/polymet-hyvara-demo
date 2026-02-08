import { BrowserRouter } from "react-router-dom";
import { cleanupReport } from "@/polymet/data/cleanup-report-unused-files";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CheckCircleIcon, XCircleIcon, AlertTriangleIcon, FileIcon, FolderIcon } from "lucide-react";

export default function CleanupReportRender() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background p-8">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* Header */}
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-foreground">Cleanup Report</h1>
            <p className="text-lg text-muted-foreground">
              Unused files identified for removal to maximize demo flow efficiency
            </p>
          </div>

          {/* Summary Card */}
          <Card className="border-orange-500/20 bg-gradient-to-br from-orange-500/5 to-amber-500/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangleIcon className="w-5 h-5 text-orange-400" />
                Summary
              </CardTitle>
              <CardDescription>Total files identified for removal</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <p className="text-3xl font-bold text-orange-400">
                    {cleanupReport.summary.totalFilesToRemove}
                  </p>
                  <p className="text-sm text-muted-foreground">Total Files</p>
                </div>
                <div className="space-y-1">
                  <p className="text-3xl font-bold text-foreground">
                    {cleanupReport.summary.componentFiles}
                  </p>
                  <p className="text-sm text-muted-foreground">Components</p>
                </div>
                <div className="space-y-1">
                  <p className="text-3xl font-bold text-foreground">
                    {cleanupReport.summary.dataFiles}
                  </p>
                  <p className="text-sm text-muted-foreground">Data Files</p>
                </div>
                <div className="space-y-1">
                  <p className="text-3xl font-bold text-foreground">
                    {cleanupReport.summary.pageFiles}
                  </p>
                  <p className="text-sm text-muted-foreground">Pages</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Unused Components */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <XCircleIcon className="w-5 h-5 text-red-400" />
                Unused Components ({cleanupReport.unusedComponents.length})
              </CardTitle>
              <CardDescription>Components not used in any demo flow</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {cleanupReport.unusedComponents.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-start justify-between p-3 bg-muted/50 rounded-lg border border-border"
                  >
                    <div className="flex items-start gap-3 flex-1">
                      <FileIcon className="w-4 h-4 text-muted-foreground mt-0.5" />
                      <div className="space-y-1 flex-1">
                        <p className="text-sm font-mono text-foreground">{file.path}</p>
                        <p className="text-xs text-muted-foreground">{file.reason}</p>
                      </div>
                    </div>
                    {file.safeToRemove && (
                      <Badge variant="outline" className="border-green-500/30 text-green-400">
                        Safe
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Unused Data Files */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <XCircleIcon className="w-5 h-5 text-red-400" />
                Unused Data Files ({cleanupReport.unusedDataFiles.length})
              </CardTitle>
              <CardDescription>Data files not imported anywhere</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {cleanupReport.unusedDataFiles.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-start justify-between p-3 bg-muted/50 rounded-lg border border-border"
                  >
                    <div className="flex items-start gap-3 flex-1">
                      <FileIcon className="w-4 h-4 text-muted-foreground mt-0.5" />
                      <div className="space-y-1 flex-1">
                        <p className="text-sm font-mono text-foreground">{file.path}</p>
                        <p className="text-xs text-muted-foreground">{file.reason}</p>
                      </div>
                    </div>
                    {file.safeToRemove && (
                      <Badge variant="outline" className="border-green-500/30 text-green-400">
                        Safe
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Unused Pages */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <XCircleIcon className="w-5 h-5 text-red-400" />
                Unused Pages ({cleanupReport.unusedPages.length})
              </CardTitle>
              <CardDescription>Pages not included in prototype routing</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {cleanupReport.unusedPages.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-start justify-between p-3 bg-muted/50 rounded-lg border border-border"
                  >
                    <div className="flex items-start gap-3 flex-1">
                      <FileIcon className="w-4 h-4 text-muted-foreground mt-0.5" />
                      <div className="space-y-1 flex-1">
                        <p className="text-sm font-mono text-foreground">{file.path}</p>
                        <p className="text-xs text-muted-foreground">{file.reason}</p>
                      </div>
                    </div>
                    {file.safeToRemove && (
                      <Badge variant="outline" className="border-green-500/30 text-green-400">
                        Safe
                      </Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Active Files */}
          <Card className="border-green-500/20 bg-gradient-to-br from-green-500/5 to-emerald-500/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircleIcon className="w-5 h-5 text-green-400" />
                Active Files (Keep These)
              </CardTitle>
              <CardDescription>Files currently used in demo flows</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                  <FolderIcon className="w-4 h-4" />
                  Components ({cleanupReport.activeFiles.components.length})
                </h4>
                <div className="flex flex-wrap gap-2">
                  {cleanupReport.activeFiles.components.map((name, index) => (
                    <Badge key={index} variant="secondary" className="font-mono text-xs">
                      {name}
                    </Badge>
                  ))}
                </div>
              </div>
              <Separator />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                  <FolderIcon className="w-4 h-4" />
                  Data Files ({cleanupReport.activeFiles.data.length})
                </h4>
                <div className="flex flex-wrap gap-2">
                  {cleanupReport.activeFiles.data.map((name, index) => (
                    <Badge key={index} variant="secondary" className="font-mono text-xs">
                      {name}
                    </Badge>
                  ))}
                </div>
              </div>
              <Separator />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                  <FolderIcon className="w-4 h-4" />
                  Pages ({cleanupReport.activeFiles.pages.length})
                </h4>
                <div className="flex flex-wrap gap-2">
                  {cleanupReport.activeFiles.pages.map((name, index) => (
                    <Badge key={index} variant="secondary" className="font-mono text-xs">
                      {name}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Removal Instructions */}
          <Card>
            <CardHeader>
              <CardTitle>Removal Instructions</CardTitle>
              <CardDescription>Follow these steps to safely remove unused files</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ol className="space-y-3 list-decimal list-inside">
                <li className="text-sm text-foreground">
                  {cleanupReport.removalInstructions.step1}
                </li>
                <li className="text-sm text-foreground">
                  {cleanupReport.removalInstructions.step2}
                </li>
                <li className="text-sm text-foreground">
                  {cleanupReport.removalInstructions.step3}
                </li>
                <li className="text-sm text-foreground">
                  {cleanupReport.removalInstructions.step4}
                </li>
                <li className="text-sm text-foreground">
                  {cleanupReport.removalInstructions.step5}
                </li>
              </ol>
              <Separator />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-3">
                  Verification Checklist
                </h4>
                <div className="space-y-2">
                  {cleanupReport.removalInstructions.verificationChecklist.map((item, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-green-400" />
                      <span className="text-sm text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </BrowserRouter>
  );
}
