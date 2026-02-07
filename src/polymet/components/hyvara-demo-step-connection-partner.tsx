import { useState } from "react";
import {
  SparklesIcon,
  CheckCircleIcon,
  LockIcon,
  ShieldCheckIcon,
  AwardIcon,
  TrendingUpIcon,
  DollarSignIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Partner AE Connection step - two-column layout with account navigation and brand-scoped connections

type BrandScope = "adobe" | "microsoft" | "servicenow";
type RelationshipType = "customer" | "prospect";

interface BrandAE {
  name: string;
  avatar: string;
  trustScore: number;
  previouslyWorked: boolean;
  readinessChips: string[];
  connectionStatus: "connect" | "scheduled" | "pending";
}

interface BrandActivity {
  brandName: string;
  brandAEs: BrandAE[];
}

interface Account {
  id: string;
  name: string;
  relationshipType: RelationshipType;
  brandPresence: string[];
  trustHints: string[];
  valueHint?: string;
  brandActivities: BrandActivity[];
  isGated: boolean;
}

const accounts: Account[] = [
  {
    id: "1",
    name: "Nike",
    relationshipType: "customer",
    brandPresence: ["Adobe", "Microsoft"],
    trustHints: ["MSA Active", "Previously Delivered"],
    valueHint: "$2.4M pipeline",
    isGated: false,
    brandActivities: [
      {
        brandName: "Adobe",
        brandAEs: [
          {
            name: "Sarah Chen",
            avatar: "https://github.com/kdrnp.png",
            trustScore: 92,
            previouslyWorked: true,
            readinessChips: ["MSA", "SME Ready", "Reference"],
            connectionStatus: "connect",
          },
        ],
      },
      {
        brandName: "Microsoft",
        brandAEs: [
          {
            name: "Tom Mitchell",
            avatar: "https://github.com/yusufhilmi.png",
            trustScore: 88,
            previouslyWorked: false,
            readinessChips: ["MSA", "SME Ready"],
            connectionStatus: "connect",
          },
        ],
      },
    ],
  },
  {
    id: "2",
    name: "JPMorgan Chase",
    relationshipType: "customer",
    brandPresence: ["Microsoft"],
    trustHints: ["MSA Active"],
    valueHint: "3 active motions",
    isGated: false,
    brandActivities: [
      {
        brandName: "Microsoft",
        brandAEs: [
          {
            name: "Tom Mitchell",
            avatar: "https://github.com/yusufhilmi.png",
            trustScore: 88,
            previouslyWorked: true,
            readinessChips: ["MSA", "Reference"],
            connectionStatus: "scheduled",
          },
        ],
      },
    ],
  },
  {
    id: "3",
    name: "Walmart",
    relationshipType: "prospect",
    brandPresence: ["Adobe", "ServiceNow", "Microsoft"],
    trustHints: ["Previously Delivered"],
    valueHint: "$1.8M opportunity",
    isGated: false,
    brandActivities: [
      {
        brandName: "Adobe",
        brandAEs: [
          {
            name: "Sarah Chen",
            avatar: "https://github.com/kdrnp.png",
            trustScore: 92,
            previouslyWorked: false,
            readinessChips: ["SME Ready"],
            connectionStatus: "connect",
          },
        ],
      },
      {
        brandName: "ServiceNow",
        brandAEs: [
          {
            name: "Lisa Park",
            avatar: "https://github.com/shoaibux1.png",
            trustScore: 85,
            previouslyWorked: false,
            readinessChips: ["MSA"],
            connectionStatus: "pending",
          },
        ],
      },
      {
        brandName: "Microsoft",
        brandAEs: [
          {
            name: "Tom Mitchell",
            avatar: "https://github.com/yusufhilmi.png",
            trustScore: 88,
            previouslyWorked: false,
            readinessChips: ["MSA", "SME Ready"],
            connectionStatus: "connect",
          },
        ],
      },
    ],
  },
  {
    id: "4",
    name: "Boeing",
    relationshipType: "customer",
    brandPresence: ["Adobe", "Microsoft"],
    trustHints: ["MSA Active"],
    valueHint: "$3.2M pipeline",
    isGated: true,
    brandActivities: [
      {
        brandName: "Adobe",
        brandAEs: [
          {
            name: "Sarah Chen",
            avatar: "https://github.com/kdrnp.png",
            trustScore: 92,
            previouslyWorked: false,
            readinessChips: ["MSA", "Reference"],
            connectionStatus: "connect",
          },
        ],
      },
      {
        brandName: "Microsoft",
        brandAEs: [
          {
            name: "Tom Mitchell",
            avatar: "https://github.com/yusufhilmi.png",
            trustScore: 88,
            previouslyWorked: true,
            readinessChips: ["MSA", "SME Ready", "Reference"],
            connectionStatus: "connect",
          },
        ],
      },
    ],
  },
  {
    id: "5",
    name: "Target",
    relationshipType: "prospect",
    brandPresence: ["ServiceNow"],
    trustHints: [],
    valueHint: "2 motions",
    isGated: true,
    brandActivities: [
      {
        brandName: "ServiceNow",
        brandAEs: [
          {
            name: "Lisa Park",
            avatar: "https://github.com/shoaibux1.png",
            trustScore: 85,
            previouslyWorked: false,
            readinessChips: ["SMA Ready"],
            connectionStatus: "connect",
          },
        ],
      },
    ],
  },
  {
    id: "6",
    name: "Delta Airlines",
    relationshipType: "customer",
    brandPresence: ["Adobe", "ServiceNow"],
    trustHints: ["Previously Delivered"],
    valueHint: "$1.5M opportunity",
    isGated: true,
    brandActivities: [
      {
        brandName: "Adobe",
        brandAEs: [
          {
            name: "Sarah Chen",
            avatar: "https://github.com/kdrnp.png",
            trustScore: 92,
            previouslyWorked: true,
            readinessChips: ["MSA", "Reference"],
            connectionStatus: "connect",
          },
        ],
      },
      {
        brandName: "ServiceNow",
        brandAEs: [
          {
            name: "Lisa Park",
            avatar: "https://github.com/shoaibux1.png",
            trustScore: 85,
            previouslyWorked: false,
            readinessChips: ["MSA"],
            connectionStatus: "connect",
          },
        ],
      },
    ],
  },
];

export function HyvaraDemoStepConnectionPartner() {
  const [brandScope, setBrandScope] = useState<BrandScope>("adobe");
  const [selectedAccountId, setSelectedAccountId] = useState<string>("1");
  const [showUnlockModal, setShowUnlockModal] = useState(false);

  const selectedAccount = accounts.find((a) => a.id === selectedAccountId);
  const brandActivity = selectedAccount?.brandActivities.find(
    (ba) => ba.brandName.toLowerCase() === brandScope
  );

  const getBrandDotColor = (brandName: string) => {
    switch (brandName.toLowerCase()) {
      case "adobe":
        return "bg-red-500";
      case "microsoft":
        return "bg-blue-500";
      case "servicenow":
        return "bg-emerald-500";
      default:
        return "bg-slate-500";
    }
  };

  const getBrandScopeColor = (brand: BrandScope) => {
    switch (brand) {
      case "adobe":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      case "microsoft":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "servicenow":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
    }
  };

  const getConnectionStatusButton = (status: string) => {
    switch (status) {
      case "connect":
        return (
          <Button
            size="sm"
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
          >
            Connect
          </Button>
        );
      case "scheduled":
        return (
          <Button
            size="sm"
            variant="outline"
            className="border-emerald-500/30 text-emerald-400 bg-emerald-500/10"
          >
            Scheduled
          </Button>
        );
      case "pending":
        return (
          <Button
            size="sm"
            variant="outline"
            className="border-slate-600 text-slate-400"
          >
            Pending
          </Button>
        );
    }
  };

  const handleAccountClick = (accountId: string) => {
    setSelectedAccountId(accountId);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full">
          <SparklesIcon className="w-4 h-4 text-emerald-400" />
          <span className="text-sm font-medium text-emerald-400">
            The Connection
          </span>
        </div>
        <h2 className="text-3xl font-bold text-white">
          Partner Connection Hub
        </h2>
        <p className="text-slate-400">
          Work one brand at a time — see multi-brand context without mixing execution
        </p>
      </div>

      {/* Brand Scope Control (MODE) */}
      <div className="flex flex-col items-center gap-2">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-900/50 border border-slate-800 rounded-lg">
          <button
            onClick={() => setBrandScope("adobe")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              brandScope === "adobe"
                ? getBrandScopeColor("adobe") + " border"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Adobe
          </button>
          <button
            onClick={() => setBrandScope("microsoft")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              brandScope === "microsoft"
                ? getBrandScopeColor("microsoft") + " border"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Microsoft
          </button>
          <button
            onClick={() => setBrandScope("servicenow")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              brandScope === "servicenow"
                ? getBrandScopeColor("servicenow") + " border"
                : "text-slate-400 hover:text-white"
            }`}
          >
            ServiceNow
          </button>
        </div>
        <p className="text-xs text-slate-500">
          Viewing{" "}
          <span className="font-semibold text-slate-400">
            {brandScope.charAt(0).toUpperCase() + brandScope.slice(1)}
          </span>{" "}
          connections — other brand activity shown for context only
        </p>
      </div>

      {/* Two-Column Layout */}
      <div className="grid grid-cols-12 gap-6">
        {/* LEFT COLUMN - Account List */}
        <div className="col-span-4 space-y-2">
          <div className="mb-3">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wide">
              Your Accounts
            </h3>
          </div>
          <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2">
            {accounts.map((account) => {
              const isSelected = account.id === selectedAccountId;
              const isGated = account.isGated;

              return (
                <Card
                  key={account.id}
                  className={`p-3 border cursor-pointer transition-all ${
                    isSelected
                      ? "bg-slate-800/80 border-slate-600"
                      : "bg-slate-900/50 border-slate-800 hover:border-slate-700"
                  } ${isGated ? "opacity-60" : ""}`}
                  onClick={() => handleAccountClick(account.id)}
                >
                  <div className="space-y-2">
                    {/* Account Name + Relationship */}
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="font-semibold text-white text-sm leading-tight">
                        {account.name}
                      </h4>
                      {isGated && <LockIcon className="w-3 h-3 text-slate-500 flex-shrink-0 mt-0.5" />}
                    </div>

                    {/* Relationship Badge */}
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        account.relationshipType === "customer"
                          ? "border-emerald-500/30 text-emerald-400 bg-emerald-500/10"
                          : "border-blue-500/30 text-blue-400 bg-blue-500/10"
                      }`}
                    >
                      {account.relationshipType === "customer" ? "Customer" : "Prospect"}
                    </Badge>

                    {/* Brand Presence Dots */}
                    <div className="flex items-center gap-1.5">
                      {account.brandPresence.map((brand, idx) => (
                        <div
                          key={idx}
                          className={`w-2 h-2 rounded-full ${
                            getBrandDotColor(brand)
                          } ${brand.toLowerCase() !== brandScope ? "opacity-30" : ""}`}
                          title={brand}
                        />
                      ))}
                    </div>

                    {/* Trust/Readiness Hints */}
                    {account.trustHints.length > 0 && (
                      <div className="flex flex-wrap gap-1">
                        {account.trustHints.map((hint, idx) => (
                          <span
                            key={idx}
                            className="text-xs text-slate-400 bg-slate-800/50 px-1.5 py-0.5 rounded"
                          >
                            {hint}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Value Hint */}
                    {account.valueHint && (
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <DollarSignIcon className="w-3 h-3" />
                        <span>{account.valueHint}</span>
                      </div>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN - Connection Panel */}
        <div className="col-span-8">
          {selectedAccount ? (
            <Card className="p-6 bg-slate-900/50 border-slate-800 relative">
              <div className="space-y-6">
                {/* Account Header */}
                <div className={selectedAccount.isGated ? "blur-sm" : ""}>
                  <h3 className="text-2xl font-bold text-white mb-1">
                    {selectedAccount.name}
                  </h3>
                  <p className="text-sm text-slate-400">
                    {brandScope.charAt(0).toUpperCase() + brandScope.slice(1)} connections
                  </p>
                </div>

                {/* Brand AE Cards */}
                {!selectedAccount.isGated && brandActivity && brandActivity.brandAEs.length > 0 ? (
                  <div className="space-y-4">
                    {brandActivity.brandAEs.map((brandAE, idx) => (
                      <Card
                        key={idx}
                        className="p-5 bg-slate-800/50 border-slate-700"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-4 flex-1">
                            {/* Avatar */}
                            <Avatar className="w-14 h-14 border-2 border-slate-700">
                              <AvatarImage src={brandAE.avatar} />
                              <AvatarFallback>{brandAE.name[0]}</AvatarFallback>
                            </Avatar>

                            {/* Brand AE Info */}
                            <div className="flex-1 space-y-3">
                              {/* Name + Previously Worked Badge */}
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="font-semibold text-white text-lg">
                                    {brandAE.name}
                                  </h4>
                                  {brandAE.previouslyWorked && (
                                    <Badge
                                      variant="outline"
                                      className="border-orange-500/30 text-orange-400 bg-orange-500/10 text-xs"
                                    >
                                      Previously worked with you
                                    </Badge>
                                  )}
                                </div>
                                {/* Trust Score */}
                                <div className="flex items-center gap-2">
                                  <CheckCircleIcon className="w-4 h-4 text-emerald-400" />
                                  <span className="text-sm font-medium text-emerald-400">
                                    Trust Score: {brandAE.trustScore}
                                  </span>
                                </div>
                              </div>

                              {/* Readiness Chips */}
                              <div className="flex flex-wrap gap-2">
                                {brandAE.readinessChips.map((chip, chipIdx) => {
                                  let icon = null;
                                  let colorClass = "";

                                  if (chip === "MSA") {
                                    icon = <ShieldCheckIcon className="w-3 h-3" />;
                                    colorClass = "border-emerald-500/30 text-emerald-400 bg-emerald-500/10";
                                  } else if (chip === "SME Ready") {
                                    icon = <AwardIcon className="w-3 h-3" />;
                                    colorClass = "border-blue-500/30 text-blue-400 bg-blue-500/10";
                                  } else if (chip === "Reference") {
                                    icon = <TrendingUpIcon className="w-3 h-3" />;
                                    colorClass = "border-orange-500/30 text-orange-400 bg-orange-500/10";
                                  }

                                  return (
                                    <Badge
                                      key={chipIdx}
                                      variant="outline"
                                      className={`text-xs flex items-center gap-1 ${colorClass}`}
                                    >
                                      {icon}
                                      {chip}
                                    </Badge>
                                  );
                                })}
                              </div>
                            </div>
                          </div>

                          {/* CTA Button */}
                          <div className="flex-shrink-0">
                            {getConnectionStatusButton(brandAE.connectionStatus)}
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                ) : !selectedAccount.isGated ? (
                  <div className="text-center py-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-800/50 border border-slate-700 mb-4">
                      <SparklesIcon className="w-8 h-8 text-slate-600" />
                    </div>
                    <p className="text-slate-500 text-sm">
                      No {brandScope.charAt(0).toUpperCase() + brandScope.slice(1)} activity detected
                    </p>
                  </div>
                ) : null}

                {/* Gated Content Overlay */}
                {selectedAccount.isGated && (
                  <>
                    {/* Blurred Placeholder Cards */}
                    <div className="blur-sm pointer-events-none space-y-4">
                      <Card className="p-5 bg-slate-800/50 border-slate-700">
                        <div className="flex items-start gap-4">
                          <div className="w-14 h-14 rounded-full bg-slate-700" />
                          <div className="flex-1 space-y-2">
                            <div className="h-4 bg-slate-700 rounded w-32" />
                            <div className="h-3 bg-slate-700 rounded w-24" />
                            <div className="flex gap-2">
                              <div className="h-6 bg-slate-700 rounded w-16" />
                              <div className="h-6 bg-slate-700 rounded w-20" />
                            </div>
                          </div>
                        </div>
                      </Card>
                      <Card className="p-5 bg-slate-800/50 border-slate-700">
                        <div className="flex items-start gap-4">
                          <div className="w-14 h-14 rounded-full bg-slate-700" />
                          <div className="flex-1 space-y-2">
                            <div className="h-4 bg-slate-700 rounded w-40" />
                            <div className="h-3 bg-slate-700 rounded w-28" />
                            <div className="flex gap-2">
                              <div className="h-6 bg-slate-700 rounded w-20" />
                              <div className="h-6 bg-slate-700 rounded w-16" />
                            </div>
                          </div>
                        </div>
                      </Card>
                    </div>

                    {/* Unlock Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm rounded-lg">
                      <div className="text-center space-y-4 max-w-sm px-6">
                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-800 border border-slate-700 mb-2">
                          <LockIcon className="w-8 h-8 text-slate-500" />
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold text-white mb-2">
                            Additional verified connections available
                          </h4>
                          <p className="text-sm text-slate-400">
                            Unlock to see all Brand AE matches for this account
                          </p>
                        </div>
                        <Button
                          onClick={() => setShowUnlockModal(true)}
                          className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
                        >
                          Unlock full access
                        </Button>
                        <p className="text-xs text-slate-500">
                          Demo preview — pricing shown later
                        </p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </Card>
          ) : null}
        </div>
      </div>

      {/* Unlock Modal */}
      <Dialog open={showUnlockModal} onOpenChange={setShowUnlockModal}>
        <DialogContent className="bg-slate-900 border-slate-800">
          <DialogHeader>
            <DialogTitle className="text-white">More connections available</DialogTitle>
            <DialogDescription className="text-slate-400">
              Additional verified matches exist across your partner-owned accounts.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
              <div className="flex items-start gap-3 mb-3">
                <CheckCircleIcon className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-white mb-1">
                    Full Network Access
                  </p>
                  <p className="text-xs text-slate-400">
                    Unlock all verified Brand AE connections across your entire account portfolio
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 mb-3">
                <CheckCircleIcon className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-white mb-1">
                    Multi-Brand Coordination
                  </p>
                  <p className="text-xs text-slate-400">
                    See all brand activity per account while maintaining church & state execution
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircleIcon className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-white mb-1">
                    Trust-Verified Matches
                  </p>
                  <p className="text-xs text-slate-400">
                    Every connection backed by verified trust scores and relationship history
                  </p>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={() => setShowUnlockModal(false)}
                variant="outline"
                className="flex-1 border-slate-700 text-slate-300"
              >
                Continue Demo
              </Button>
              <Button
                onClick={() => setShowUnlockModal(false)}
                className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
              >
                Learn More
              </Button>
            </div>
            <p className="text-xs text-center text-slate-500">
              This is a demo preview — full pricing details available in the next step
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
