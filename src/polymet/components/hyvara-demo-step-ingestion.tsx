import { useState, useEffect } from "react";
import {
  UploadIcon,
  DatabaseIcon,
  NetworkIcon,
  SparklesIcon,
  CheckCircle2Icon,
  FileTextIcon,
  UsersIcon,
  BuildingIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

export function HyvaraDemoStepIngestion() {
  const [animationPhase, setAnimationPhase] = useState<
    "idle" | "uploading" | "processing" | "complete"
  >("idle");
  const [brandProgress, setBrandProgress] = useState(0);
  const [partnerProgress, setPartnerProgress] = useState<number[]>([
    0, 0, 0, 0, 0,
  ]);
  const [showBrandCSVDialog, setShowBrandCSVDialog] = useState(false);
  const [showPartnerCSVDialog, setShowPartnerCSVDialog] = useState(false);

  useEffect(() => {
    // Auto-start animation after a brief delay
    const startTimer = setTimeout(() => {
      setAnimationPhase("uploading");
    }, 1000);

    return () => clearTimeout(startTimer);
  }, []);

  useEffect(() => {
    if (animationPhase === "uploading") {
      // Animate brand upload FIRST
      const brandInterval = setInterval(() => {
        setBrandProgress((prev) => {
          if (prev >= 100) {
            clearInterval(brandInterval);
            return 100;
          }
          return prev + 5;
        });
      }, 50);

      // After brand completes, animate partners ONE AT A TIME
      setTimeout(() => {
        // Partner 1 (Accenture)
        const partner1Interval = setInterval(() => {
          setPartnerProgress((prev) => {
            const newProgress = [...prev];
            if (newProgress[0] >= 100) {
              clearInterval(partner1Interval);
              return prev;
            }
            newProgress[0] = newProgress[0] + 5;
            return newProgress;
          });
        }, 30);

        // Partner 2 (Deloitte) - starts after Partner 1
        setTimeout(() => {
          const partner2Interval = setInterval(() => {
            setPartnerProgress((prev) => {
              const newProgress = [...prev];
              if (newProgress[1] >= 100) {
                clearInterval(partner2Interval);
                return prev;
              }
              newProgress[1] = newProgress[1] + 5;
              return newProgress;
            });
          }, 30);
        }, 700);

        // Partner 3 (Slalom) - starts after Partner 2
        setTimeout(() => {
          const partner3Interval = setInterval(() => {
            setPartnerProgress((prev) => {
              const newProgress = [...prev];
              if (newProgress[2] >= 100) {
                clearInterval(partner3Interval);
                return prev;
              }
              newProgress[2] = newProgress[2] + 5;
              return newProgress;
            });
          }, 30);
        }, 1400);

        // Partner 4 (Ensemble) - starts after Partner 3
        setTimeout(() => {
          const partner4Interval = setInterval(() => {
            setPartnerProgress((prev) => {
              const newProgress = [...prev];
              if (newProgress[3] >= 100) {
                clearInterval(partner4Interval);
                return prev;
              }
              newProgress[3] = newProgress[3] + 5;
              return newProgress;
            });
          }, 30);
        }, 2100);

        // Partner 5 (Cognizant) - starts after Partner 4
        setTimeout(() => {
          const partner5Interval = setInterval(() => {
            setPartnerProgress((prev) => {
              const newProgress = [...prev];
              if (newProgress[4] >= 100) {
                clearInterval(partner5Interval);
                return prev;
              }
              newProgress[4] = newProgress[4] + 5;
              return newProgress;
            });
          }, 30);
        }, 2800);
      }, 2200); // Start partners after brand completes

      // Move to processing phase
      setTimeout(() => {
        setAnimationPhase("processing");
      }, 5500);

      // Move to complete phase
      setTimeout(() => {
        setAnimationPhase("complete");
      }, 7500);

      // Restart animation after complete phase with longer delay
      setTimeout(() => {
        setBrandProgress(0);
        setPartnerProgress([0, 0, 0, 0, 0]);
        setAnimationPhase("idle");
        // Trigger restart after 3 second pause
        setTimeout(() => {
          setAnimationPhase("uploading");
        }, 3000);
      }, 10000);
    }
  }, [animationPhase]);

  return (
    <div className="space-y-8">
      {/* Narrative Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-violet-500/10 border border-violet-500/20 rounded-full">
          <DatabaseIcon className="w-6 h-6 text-violet-400" />
          <span className="text-4xl font-bold text-violet-400">
            The Foundation
          </span>
        </div>
        <h2 className="text-2xl font-semibold text-white">
          Data Ingestion & Neural Network Processing
        </h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Brands and partners upload their account data.
          <br />
          Hyvara's neural network processes and connects the ecosystem.
        </p>
      </div>

      {/* Main Visualization */}
      <div className="relative">
        {/* Grid Layout: Brand | Neural Network | Partners */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* LEFT: Brand Side */}
          <Card className="bg-slate-900/50 border-slate-800 p-6 space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <BuildingIcon className="w-6 h-6 text-blue-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Adobe Account Rep</h3>
                <p className="text-xs text-slate-400">Brand Side</p>
              </div>
            </div>

            {/* Upload Area */}
            <div
              className={cn(
                "border-2 border-dashed rounded-lg p-6 transition-all",
                animationPhase === "idle"
                  ? "border-slate-700 bg-slate-800/30"
                  : "border-blue-500/30 bg-blue-500/5"
              )}
            >
              <div className="text-center space-y-3">
                <div
                  className={cn(
                    "w-12 h-12 rounded-full mx-auto flex items-center justify-center transition-all",
                    animationPhase === "idle"
                      ? "bg-slate-800"
                      : "bg-blue-500/20"
                  )}
                >
                  {brandProgress === 100 ? (
                    <CheckCircle2Icon className="w-6 h-6 text-blue-400" />
                  ) : (
                    <UploadIcon
                      className={cn(
                        "w-6 h-6",
                        animationPhase === "idle"
                          ? "text-slate-600"
                          : "text-blue-400 animate-pulse"
                      )}
                    />
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">
                    adobe_accounts.csv
                  </p>
                  <p className="text-xs text-slate-400">247 accounts</p>
                </div>
                {animationPhase !== "idle" && (
                  <div className="space-y-2">
                    <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-500 to-blue-400 transition-all duration-300"
                        style={{ width: `${brandProgress}%` }}
                      />
                    </div>
                    <p className="text-xs text-slate-500">
                      {brandProgress}% uploaded
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* CSV Format Link - Icon Only */}
            <button
              onClick={() => setShowBrandCSVDialog(true)}
              className="w-full bg-slate-800/50 hover:bg-slate-800/70 rounded-lg p-3 border border-slate-700 hover:border-blue-500/50 transition-all group"
            >
              <div className="flex items-center justify-center gap-2">
                <FileTextIcon className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
                <span className="text-xs font-medium text-slate-400 group-hover:text-blue-400 transition-colors">
                  View CSV Format Requirements
                </span>
              </div>
            </button>

            {/* Data Preview */}
            <div className="space-y-2">
              <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">
                Data Includes
              </p>
              <div className="space-y-1.5">
                {[
                  {
                    icon: FileTextIcon,
                    label: "Account names & IDs",
                    color: "text-blue-400",
                  },
                  {
                    icon: UsersIcon,
                    label: "Industry & size",
                    color: "text-blue-400",
                  },
                  {
                    icon: DatabaseIcon,
                    label: "Products & regions",
                    color: "text-blue-400",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-xs text-slate-300"
                  >
                    <item.icon className={cn("w-3.5 h-3.5", item.color)} />
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* CENTER: Neural Network */}
          <div className="relative">
            {/* Connection Lines - Brand to Network */}
            <div
              className={cn(
                "absolute left-0 top-1/2 -translate-y-1/2 w-8 h-[2px] transition-all duration-1000",
                animationPhase !== "idle"
                  ? "bg-gradient-to-r from-blue-500/50 to-violet-500/50"
                  : "bg-slate-800"
              )}
            >
              {animationPhase !== "idle" && (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-violet-400 animate-pulse" />
              )}
            </div>

            {/* Connection Lines - Network to Partners */}
            <div
              className={cn(
                "absolute right-0 top-1/2 -translate-y-1/2 w-8 h-[2px] transition-all duration-1000",
                animationPhase !== "idle"
                  ? "bg-gradient-to-r from-violet-500/50 to-orange-500/50"
                  : "bg-slate-800"
              )}
            >
              {animationPhase !== "idle" && (
                <div className="absolute inset-0 bg-gradient-to-r from-violet-400 to-orange-400 animate-pulse" />
              )}
            </div>

            {/* Neural Network Core */}
            <Card
              className={cn(
                "bg-slate-900 border-2 p-8 relative overflow-hidden transition-all duration-1000",
                animationPhase === "processing" || animationPhase === "complete"
                  ? "border-violet-500/50 shadow-2xl shadow-violet-500/20"
                  : "border-slate-800"
              )}
            >
              {/* Animated Background */}
              {(animationPhase === "processing" ||
                animationPhase === "complete") && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 via-purple-500/5 to-orange-500/10 animate-pulse" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.1),transparent_50%)]" />
                </>
              )}

              <div className="relative text-center space-y-4">
                {/* Neural Network Icon */}
                <div
                  className={cn(
                    "w-20 h-20 rounded-full mx-auto flex items-center justify-center transition-all duration-1000",
                    animationPhase === "processing" ||
                      animationPhase === "complete"
                      ? "bg-gradient-to-br from-violet-500 to-purple-600 shadow-lg shadow-violet-500/50"
                      : "bg-slate-800"
                  )}
                >
                  {animationPhase === "complete" ? (
                    <CheckCircle2Icon className="w-10 h-10 text-white" />
                  ) : (
                    <NetworkIcon
                      className={cn(
                        "w-10 h-10",
                        animationPhase === "processing" ||
                          animationPhase === "complete"
                          ? "text-white animate-pulse"
                          : "text-slate-600"
                      )}
                    />
                  )}
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white mb-1">
                    Hyvara Neural Network
                  </h3>
                  <p className="text-sm text-slate-400">
                    {animationPhase === "idle" && "Ready to process"}
                    {animationPhase === "uploading" && "Receiving data..."}
                    {animationPhase === "processing" &&
                      "Computing trust signals..."}
                    {animationPhase === "complete" && "Processing complete"}
                  </p>
                </div>

                {/* Processing Stats */}
                {(animationPhase === "processing" ||
                  animationPhase === "complete") && (
                  <div className="grid grid-cols-2 gap-3 pt-4">
                    <div className="bg-slate-800/50 rounded-lg p-3">
                      <div className="text-2xl font-bold text-violet-400">
                        247
                      </div>
                      <div className="text-xs text-slate-400">Accounts</div>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-3">
                      <div className="text-2xl font-bold text-orange-400">
                        12
                      </div>
                      <div className="text-xs text-slate-400">Partners</div>
                    </div>
                  </div>
                )}

                {animationPhase === "complete" && (
                  <Badge className="bg-gradient-to-r from-violet-500 to-purple-600 text-white border-0">
                    <SparklesIcon className="w-3 h-3 mr-1" />
                    Trust Graph Generated
                  </Badge>
                )}
              </div>
            </Card>
          </div>

          {/* RIGHT: Partner Side */}
          <Card className="bg-slate-900/50 border-slate-800 p-6 space-y-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                <UsersIcon className="w-6 h-6 text-orange-400" />
              </div>
              <div>
                <h3 className="font-semibold text-white">Partner Ecosystem</h3>
                <p className="text-xs text-slate-400">
                  12 Partner Organizations
                </p>
              </div>
            </div>

            {/* Multiple Partner Uploads */}
            <div className="space-y-3">
              {[
                {
                  name: "Accenture",
                  accounts: 89,
                  file: "accenture_accounts.csv",
                },
                {
                  name: "Deloitte",
                  accounts: 67,
                  file: "deloitte_accounts.csv",
                },
                { name: "Slalom", accounts: 58, file: "slalom_accounts.csv" },
                {
                  name: "Ensemble",
                  accounts: 52,
                  file: "ensemble_accounts.csv",
                },
                {
                  name: "Cognizant",
                  accounts: 54,
                  file: "cognizant_accounts.csv",
                },
              ].map((partner, index) => {
                const progress = partnerProgress[index];
                const isActive = progress > 0;
                const isComplete = progress === 100;

                return (
                  <div
                    key={index}
                    className={cn(
                      "border rounded-lg p-3 transition-all",
                      isActive
                        ? "border-orange-500/20 bg-orange-500/5"
                        : "border-slate-700 bg-slate-800/30"
                    )}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {isComplete ? (
                          <CheckCircle2Icon className="w-4 h-4 text-orange-400" />
                        ) : (
                          <UploadIcon
                            className={cn(
                              "w-4 h-4",
                              isActive ? "text-orange-400" : "text-slate-600"
                            )}
                          />
                        )}
                        <div>
                          <span className="text-sm font-medium text-white">
                            {partner.name}
                          </span>
                          <p className="text-xs text-slate-500">
                            {partner.file}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs text-slate-400">
                        {partner.accounts} accounts
                      </span>
                    </div>
                    {isActive && (
                      <div className="w-full bg-slate-800 rounded-full h-1 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-orange-500 to-orange-400 transition-all duration-300"
                          style={{ width: `${Math.min(progress, 100)}%` }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}

              {/* More Partners Indicator */}
              <div className="text-center py-2">
                <p className="text-xs text-slate-500">
                  + 7 more partners uploading...
                </p>
              </div>
            </div>

            {/* CSV Format Link - Icon Only */}
            <button
              onClick={() => setShowPartnerCSVDialog(true)}
              className="w-full bg-slate-800/50 hover:bg-slate-800/70 rounded-lg p-3 border border-slate-700 hover:border-orange-500/50 transition-all group"
            >
              <div className="flex items-center justify-center gap-2">
                <FileTextIcon className="w-4 h-4 text-slate-500 group-hover:text-orange-400 transition-colors" />
                <span className="text-xs font-medium text-slate-400 group-hover:text-orange-400 transition-colors">
                  View CSV Format Requirements
                </span>
              </div>
            </button>
          </Card>
        </div>

        {/* Bottom Explanation */}
        <Card className="mt-8 bg-slate-900/50 border-slate-800 p-6">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-violet-500/10 border border-violet-500/20 flex items-center justify-center flex-shrink-0">
              <SparklesIcon className="w-5 h-5 text-violet-400" />
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-white">How It Works</h4>
              <p className="text-sm text-slate-300 leading-relaxed">
                Each brand and partner uploads their account data via CSV,
                Google Sheets, or CRM integration. Hyvara's neural network
                processes this data to identify{" "}
                <span className="text-violet-400 font-medium">
                  account overlaps
                </span>
                , compute{" "}
                <span className="text-orange-400 font-medium">
                  trust signals
                </span>{" "}
                across 4 dimensions, and generate{" "}
                <span className="text-blue-400 font-medium">
                  intelligent matches
                </span>{" "}
                based on verified capabilities and past performance.
              </p>
              <div className="flex items-center gap-6 pt-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-400" />
                  <span className="text-xs text-slate-400">Brand Data</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-violet-400" />
                  <span className="text-xs text-slate-400">
                    Neural Processing
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-orange-400" />
                  <span className="text-xs text-slate-400">Partner Data</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Brand CSV Requirements Dialog */}
      <Dialog open={showBrandCSVDialog} onOpenChange={setShowBrandCSVDialog}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto bg-slate-900 border-slate-800">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-white flex items-center gap-2">
              <FileTextIcon className="w-5 h-5 text-blue-400" />
              Brand Account Rep CSV Requirements
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Required Headers */}
            <div>
              <h3 className="text-sm font-semibold text-blue-400 mb-3">
                Required Headers
              </h3>
              <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                <div className="font-mono text-sm text-slate-300 space-y-2">
                  <div className="flex items-start gap-3">
                    <span className="text-blue-400 font-semibold min-w-[180px]">
                      account_name
                    </span>
                    <span className="text-slate-400">
                      Company name (e.g., "Walmart", "Target")
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-blue-400 font-semibold min-w-[180px]">
                      industry
                    </span>
                    <span className="text-slate-400">
                      Industry vertical (e.g., "Retail", "Healthcare",
                      "Financial Services")
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-blue-400 font-semibold min-w-[180px]">
                      region
                    </span>
                    <span className="text-slate-400">
                      Geographic region (e.g., "Americas", "EMEA", "APAC")
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-blue-400 font-semibold min-w-[180px]">
                      products
                    </span>
                    <span className="text-slate-400">
                      Comma-separated product interests (e.g.,
                      "Analytics,Cloud,Marketing")
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Optional Headers */}
            <div>
              <h3 className="text-sm font-semibold text-slate-400 mb-3">
                Optional Headers (Improves Matching)
              </h3>
              <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                <div className="font-mono text-sm text-slate-300 space-y-2">
                  <div className="flex items-start gap-3">
                    <span className="text-slate-400 font-semibold min-w-[180px]">
                      account_size
                    </span>
                    <span className="text-slate-500">
                      Enterprise, Mid-Market, SMB
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-slate-400 font-semibold min-w-[180px]">
                      deal_stage
                    </span>
                    <span className="text-slate-500">
                      Discovery, Evaluation, Negotiation, Closed
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-slate-400 font-semibold min-w-[180px]">
                      annual_revenue
                    </span>
                    <span className="text-slate-500">
                      Estimated annual revenue (numeric)
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-slate-400 font-semibold min-w-[180px]">
                      notes
                    </span>
                    <span className="text-slate-500">
                      Additional context or requirements
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sample File */}
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">
                Sample CSV File
              </h3>
              <div className="bg-slate-950 rounded-lg p-4 border border-slate-700 overflow-x-auto">
                <pre className="font-mono text-xs text-slate-300">
                  {`account_name,industry,region,products,account_size,deal_stage
Walmart,Retail,Americas,"Analytics,Cloud,Marketing",Enterprise,Evaluation
Target,Retail,Americas,"Marketing,Cloud",Enterprise,Discovery
CVS Health,Healthcare,Americas,"Analytics,Security",Enterprise,Negotiation
Best Buy,Retail,Americas,"Cloud,Analytics",Mid-Market,Discovery
Kroger,Retail,Americas,"Marketing,Analytics",Enterprise,Evaluation`}
                </pre>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-blue-400 mb-2">
                💡 Tips for Best Results
              </h3>
              <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                <li>
                  Use double quotes for fields containing commas (e.g.,
                  "Analytics,Cloud")
                </li>
                <li>Keep account names consistent with your CRM</li>
                <li>More data = better partner matching accuracy</li>
                <li>UTF-8 encoding recommended for international characters</li>
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Partner CSV Requirements Dialog */}
      <Dialog
        open={showPartnerCSVDialog}
        onOpenChange={setShowPartnerCSVDialog}
      >
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto bg-slate-900 border-slate-800">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-white flex items-center gap-2">
              <FileTextIcon className="w-5 h-5 text-orange-400" />
              Partner Account Rep CSV Requirements
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Required Headers */}
            <div>
              <h3 className="text-sm font-semibold text-orange-400 mb-3">
                Required Headers
              </h3>
              <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                <div className="font-mono text-sm text-slate-300 space-y-2">
                  <div className="flex items-start gap-3">
                    <span className="text-orange-400 font-semibold min-w-[180px]">
                      account_name
                    </span>
                    <span className="text-slate-400">
                      Company name you serve (e.g., "Walmart", "Target")
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-orange-400 font-semibold min-w-[180px]">
                      capabilities
                    </span>
                    <span className="text-slate-400">
                      Your expertise areas (e.g., "Cloud,Security,Analytics")
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-orange-400 font-semibold min-w-[180px]">
                      region
                    </span>
                    <span className="text-slate-400">
                      Geographic coverage (e.g., "Americas", "EMEA", "APAC")
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-orange-400 font-semibold min-w-[180px]">
                      team_size
                    </span>
                    <span className="text-slate-400">
                      Number of consultants available (numeric)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Optional Headers */}
            <div>
              <h3 className="text-sm font-semibold text-slate-400 mb-3">
                Optional Headers (Improves Matching)
              </h3>
              <div className="bg-slate-800/50 rounded-lg p-4 border border-slate-700">
                <div className="font-mono text-sm text-slate-300 space-y-2">
                  <div className="flex items-start gap-3">
                    <span className="text-slate-400 font-semibold min-w-[180px]">
                      relationship_depth
                    </span>
                    <span className="text-slate-500">
                      Strategic, Active, Emerging, New
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-slate-400 font-semibold min-w-[180px]">
                      last_engagement
                    </span>
                    <span className="text-slate-500">
                      Date of last project (YYYY-MM-DD)
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-slate-400 font-semibold min-w-[180px]">
                      certifications
                    </span>
                    <span className="text-slate-500">
                      Relevant certifications (comma-separated)
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-slate-400 font-semibold min-w-[180px]">
                      notes
                    </span>
                    <span className="text-slate-500">
                      Additional context or specializations
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sample File */}
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">
                Sample CSV File
              </h3>
              <div className="bg-slate-950 rounded-lg p-4 border border-slate-700 overflow-x-auto">
                <pre className="font-mono text-xs text-slate-300">
                  {`account_name,capabilities,region,team_size,relationship_depth,last_engagement
Walmart,"Cloud,Security,Analytics",Americas,12,Strategic,2024-01-15
Target,"Analytics,AI,Marketing",Americas,8,Active,2024-02-01
CVS Health,"Healthcare,Security,Cloud",Americas,15,Strategic,2023-12-10
Best Buy,"Retail,Cloud,Analytics",Americas,6,Emerging,2024-01-20
Kroger,"Retail,Marketing,Analytics",Americas,10,Active,2024-01-05`}
                </pre>
              </div>
            </div>

            {/* Tips */}
            <div className="bg-orange-500/10 border border-orange-500/20 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-orange-400 mb-2">
                💡 Tips for Best Results
              </h3>
              <ul className="text-xs text-slate-300 space-y-1 list-disc list-inside">
                <li>
                  Include all accounts where you have active relationships
                </li>
                <li>Accurate team_size helps with capacity planning</li>
                <li>Relationship depth signals trust and experience level</li>
                <li>More detailed capabilities = better brand matching</li>
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
