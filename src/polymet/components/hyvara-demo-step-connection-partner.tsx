import { useState } from "react";
import {
  SparklesIcon,
  CheckCircleIcon,
  LockIcon,
  ShieldCheckIcon,
  AwardIcon,
  TrendingUpIcon,
  DollarSignIcon,
  XIcon,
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

// Partner AE Connection step - single-list account-centric experience with brand filtering

type BrandFilter = "adobe" | "microsoft" | "servicenow";
type RelationshipType = "customer" | "prospect";
type OpportunityType = "pipeline" | "expansion" | "migration" | "net-new";

interface BrandAE {
  name: string;
  avatar: string;
  brand: string;
  trustScore: number;
  previouslyWorked: boolean;
  readinessChips: string[];
}

interface AccountOpportunity {
  id: string;
  name: string;
  relationshipType: RelationshipType;
  brand: BrandFilter;
  brandAECount: number;
  opportunityType: OpportunityType;
  opportunityValue: string;
  trustLevel: "high" | "medium";
  readinessChips: string[];
  brandAE: BrandAE;
  isGated: boolean;
  sortPriority: number;
}

const accountOpportunities: AccountOpportunity[] = [
  {
    id: "1",
    name: "Nike",
    relationshipType: "customer",
    brand: "adobe",
    brandAECount: 1,
    opportunityType: "pipeline",
    opportunityValue: "$2.4M pipeline",
    trustLevel: "high",
    readinessChips: ["High Trust", "MSA Active", "Previously Delivered", "SME Ready"],
    brandAE: {
      name: "Sarah Chen",
      avatar: "https://github.com/kdrnp.png",
      brand: "Adobe",
      trustScore: 92,
      previouslyWorked: true,
      readinessChips: ["MSA", "SME Ready", "Reference"],
    },
    isGated: false,
    sortPriority: 1,
  },
  {
    id: "2",
    name: "JPMorgan Chase",
    relationshipType: "customer",
    brand: "microsoft",
    brandAECount: 1,
    opportunityType: "expansion",
    opportunityValue: "3 active motions",
    trustLevel: "high",
    readinessChips: ["High Trust", "MSA Active"],
    brandAE: {
      name: "Tom Mitchell",
      avatar: "https://github.com/yusufhilmi.png",
      brand: "Microsoft",
      trustScore: 88,
      previouslyWorked: true,
      readinessChips: ["MSA", "Reference"],
    },
    isGated: false,
    sortPriority: 2,
  },
  {
    id: "3a",
    name: "Walmart",
    relationshipType: "prospect",
    brand: "adobe",
    brandAECount: 1,
    opportunityType: "net-new",
    opportunityValue: "$1.8M opportunity",
    trustLevel: "high",
    readinessChips: ["High Trust", "Previously Delivered", "SME Ready"],
    brandAE: {
      name: "Sarah Chen",
      avatar: "https://github.com/kdrnp.png",
      brand: "Adobe",
      trustScore: 92,
      previouslyWorked: false,
      readinessChips: ["SME Ready"],
    },
    isGated: false,
    sortPriority: 3,
  },
  {
    id: "3s",
    name: "Walmart",
    relationshipType: "prospect",
    brand: "servicenow",
    brandAECount: 1,
    opportunityType: "net-new",
    opportunityValue: "$1.8M opportunity",
    trustLevel: "medium",
    readinessChips: ["MSA Active"],
    brandAE: {
      name: "Lisa Park",
      avatar: "https://github.com/shoaibux1.png",
      brand: "ServiceNow",
      trustScore: 85,
      previouslyWorked: false,
      readinessChips: ["MSA"],
    },
    isGated: false,
    sortPriority: 4,
  },
  {
    id: "4a",
    name: "Boeing",
    relationshipType: "customer",
    brand: "adobe",
    brandAECount: 1,
    opportunityType: "pipeline",
    opportunityValue: "$3.2M pipeline",
    trustLevel: "high",
    readinessChips: ["High Trust", "MSA Active"],
    brandAE: {
      name: "Sarah Chen",
      avatar: "https://github.com/kdrnp.png",
      brand: "Adobe",
      trustScore: 92,
      previouslyWorked: false,
      readinessChips: ["MSA", "Reference"],
    },
    isGated: true,
    sortPriority: 5,
  },
  {
    id: "5s",
    name: "Target",
    relationshipType: "prospect",
    brand: "servicenow",
    brandAECount: 1,
    opportunityType: "migration",
    opportunityValue: "2 motions",
    trustLevel: "medium",
    readinessChips: ["SME Ready"],
    brandAE: {
      name: "Lisa Park",
      avatar: "https://github.com/shoaibux1.png",
      brand: "ServiceNow",
      trustScore: 85,
      previouslyWorked: false,
      readinessChips: ["SME Ready"],
    },
    isGated: true,
    sortPriority: 6,
  },
];

export function HyvaraDemoStepConnectionPartner() {
  const [brandFilter, setBrandFilter] = useState<BrandFilter>("adobe");
  const [selectedOpportunityId, setSelectedOpportunityId] = useState<string | null>(null);
  const [showUnlockModal, setShowUnlockModal] = useState(false);

  // Filter opportunities by selected brand
  const filteredOpportunities = accountOpportunities
    .filter((opp) => opp.brand === brandFilter)
    .sort((a, b) => a.sortPriority - b.sortPriority);

  const selectedOpportunity = accountOpportunities.find(
    (opp) => opp.id === selectedOpportunityId
  );

  const getBrandFilterColor = (brand: BrandFilter) => {
    switch (brand) {
      case "adobe":
        return "bg-red-500/20 text-red-400 border-red-500/30";
      case "microsoft":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "servicenow":
        return "bg-emerald-500/20 text-emerald-400 border-emerald-500/30";
    }
  };

  const handleConnect = (opportunityId: string, isGated: boolean) => {
    if (isGated) {
      setShowUnlockModal(true);
    } else {
      setSelectedOpportunityId(opportunityId);
    }
  };

  const handleCloseAEDialog = () => {
    setSelectedOpportunityId(null);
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
          Brand AE Connections
        </h2>
        <p className="text-slate-400">
          High-trust Brand AEs ready to connect on your partner-owned accounts
        </p>
      </div>

      {/* Brand Filter (HARD FILTER) */}
      <div className="flex flex-col items-center gap-2">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-900/50 border border-slate-800 rounded-lg">
          <button
            onClick={() => setBrandFilter("adobe")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              brandFilter === "adobe"
                ? getBrandFilterColor("adobe") + " border"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Adobe
          </button>
          <button
            onClick={() => setBrandFilter("microsoft")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              brandFilter === "microsoft"
                ? getBrandFilterColor("microsoft") + " border"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Microsoft
          </button>
          <button
            onClick={() => setBrandFilter("servicenow")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              brandFilter === "servicenow"
                ? getBrandFilterColor("servicenow") + " border"
                : "text-slate-400 hover:text-white"
            }`}
          >
            ServiceNow
          </button>
        </div>
        <p className="text-xs text-slate-500">
          Showing{" "}
          <span className="font-semibold text-slate-400">
            {brandFilter.charAt(0).toUpperCase() + brandFilter.slice(1)}
          </span>{" "}
          opportunities only
        </p>
      </div>

      {/* Single-List Account Opportunities */}
      <div className="max-w-4xl mx-auto">
        <div className="space-y-3">
          {filteredOpportunities.map((opportunity, index) => {
            const isGated = opportunity.isGated;
            const showGatedOverlay = isGated && index >= 3;

            return (
              <Card
                key={opportunity.id}
                className={`p-4 border bg-slate-900/50 border-slate-800 hover:border-slate-700 transition-all relative ${
                  showGatedOverlay ? "opacity-50" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-2">
                    {/* Line 1: Account Name + Relationship Badge */}
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-white text-lg">
                        {opportunity.name}
                      </h3>
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          opportunity.relationshipType === "customer"
                            ? "border-emerald-500/30 text-emerald-400 bg-emerald-500/10"
                            : "border-blue-500/30 text-blue-400 bg-blue-500/10"
                        }`}
                      >
                        {opportunity.relationshipType === "customer" ? "Customer" : "Prospect"}
                      </Badge>
                    </div>

                    {/* Line 2: Brand Context */}
                    <p className="text-sm text-slate-400">
                      <span className="font-medium text-white">
                        {opportunity.brandAE.brand}
                      </span>{" "}
                      — {opportunity.brandAECount} high-trust AE available
                    </p>

                    {/* Line 3: Opportunity Signal */}
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSignIcon className="w-4 h-4 text-orange-400" />
                      <span className="text-slate-300">
                        {opportunity.opportunityValue}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="text-slate-400 capitalize">
                        {opportunity.opportunityType.replace("-", " ")}
                      </span>
                    </div>

                    {/* Line 4: Trust/Readiness Chips */}
                    <div className="flex flex-wrap gap-2">
                      {opportunity.readinessChips.map((chip, idx) => {
                        let colorClass = "border-slate-600 text-slate-400 bg-slate-800/50";
                        
                        if (chip === "High Trust") {
                          colorClass = "border-emerald-500/30 text-emerald-400 bg-emerald-500/10";
                        } else if (chip === "MSA Active") {
                          colorClass = "border-emerald-500/30 text-emerald-400 bg-emerald-500/10";
                        } else if (chip === "Previously Delivered") {
                          colorClass = "border-orange-500/30 text-orange-400 bg-orange-500/10";
                        } else if (chip === "SME Ready") {
                          colorClass = "border-blue-500/30 text-blue-400 bg-blue-500/10";
                        }

                        return (
                          <Badge
                            key={idx}
                            variant="outline"
                            className={`text-xs ${colorClass}`}
                          >
                            {chip}
                          </Badge>
                        );
                      })}
                    </div>
                  </div>

                  {/* Line 5: Connect CTA */}
                  <div className="flex-shrink-0">
                    <Button
                      onClick={() => handleConnect(opportunity.id, showGatedOverlay)}
                      disabled={showGatedOverlay}
                      className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {showGatedOverlay ? (
                        <>
                          <LockIcon className="w-4 h-4 mr-2" />
                          Connect
                        </>
                      ) : (
                        "Connect"
                      )}
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Brand AE Connection Dialog */}
      <Dialog open={!!selectedOpportunityId} onOpenChange={handleCloseAEDialog}>
        <DialogContent className="bg-slate-900 border-slate-800 max-w-2xl">
          {selectedOpportunity && (
            <>
              <DialogHeader>
                <DialogTitle className="text-white text-xl">
                  {selectedOpportunity.name} — {selectedOpportunity.brandAE.brand} Connection
                </DialogTitle>
                <DialogDescription className="text-slate-400">
                  High-trust Brand AE ready to connect on this account
                </DialogDescription>
              </DialogHeader>
              
              <div className="space-y-6 py-4">
                {/* Brand AE Card */}
                <Card className="p-6 bg-slate-800/50 border-slate-700">
                  <div className="flex items-start gap-4">
                    {/* Avatar */}
                    <Avatar className="w-16 h-16 border-2 border-slate-700">
                      <AvatarImage src={selectedOpportunity.brandAE.avatar} />
                      <AvatarFallback>{selectedOpportunity.brandAE.name[0]}</AvatarFallback>
                    </Avatar>

                    {/* Brand AE Info */}
                    <div className="flex-1 space-y-3">
                      {/* Name + Previously Worked Badge */}
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-white text-xl">
                            {selectedOpportunity.brandAE.name}
                          </h4>
                          {selectedOpportunity.brandAE.previouslyWorked && (
                            <Badge
                              variant="outline"
                              className="border-orange-500/30 text-orange-400 bg-orange-500/10 text-xs"
                            >
                              Previously worked with you
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-slate-400 mb-2">
                          {selectedOpportunity.brandAE.brand} Account Executive
                        </p>
                        {/* Trust Score */}
                        <div className="flex items-center gap-2">
                          <CheckCircleIcon className="w-5 h-5 text-emerald-400" />
                          <span className="text-sm font-medium text-emerald-400">
                            Trust Score: {selectedOpportunity.brandAE.trustScore}
                          </span>
                        </div>
                      </div>

                      {/* Readiness Chips */}
                      <div className="flex flex-wrap gap-2">
                        {selectedOpportunity.brandAE.readinessChips.map((chip, chipIdx) => {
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
                </Card>

                {/* Contact Options */}
                <div className="space-y-3">
                  <h5 className="text-sm font-semibold text-slate-400 uppercase tracking-wide">
                    Contact Options
                  </h5>
                  <div className="grid grid-cols-3 gap-3">
                    <Button
                      variant="outline"
                      className="border-slate-700 text-slate-300 hover:bg-slate-800"
                    >
                      Email
                    </Button>
                    <Button
                      variant="outline"
                      className="border-slate-700 text-slate-300 hover:bg-slate-800"
                    >
                      Chat
                    </Button>
                    <Button
                      className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
                    >
                      Schedule
                    </Button>
                  </div>
                </div>

                {/* Account Context */}
                <div className="p-4 bg-slate-800/30 border border-slate-700 rounded-lg">
                  <h5 className="text-sm font-semibold text-white mb-2">Account Context</h5>
                  <div className="space-y-1 text-sm text-slate-400">
                    <p>• {selectedOpportunity.relationshipType === "customer" ? "Customer" : "Prospect"} account</p>
                    <p>• {selectedOpportunity.opportunityValue}</p>
                    <p>• {selectedOpportunity.opportunityType.replace("-", " ")} opportunity</p>
                  </div>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Unlock Modal */}
      <Dialog open={showUnlockModal} onOpenChange={setShowUnlockModal}>
        <DialogContent className="bg-slate-900 border-slate-800">
          <DialogHeader>
            <DialogTitle className="text-white">Additional verified connections available</DialogTitle>
            <DialogDescription className="text-slate-400">
              Unlock full access to see all high-trust Brand AE matches across your portfolio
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
                    See opportunities across Adobe, Microsoft, and ServiceNow in one place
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
                Unlock full access
              </Button>
            </div>
            <p className="text-xs text-center text-slate-500">
              Demo preview — pricing shown later
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
