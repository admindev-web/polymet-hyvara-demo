import { useState } from "react";
import {
  SparklesIcon,
  CheckCircleIcon,
  LockIcon,
  HeartIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

// Partner AE Connection step - multi-brand inbound coordination

type BrandScope = "all" | "adobe" | "microsoft" | "servicenow";

interface BrandConnection {
  brandName: string;
  brandAE: string;
  brandAEAvatar: string;
  trustScore: number;
  previouslyWorked: boolean;
}

interface AccountOpportunity {
  accountName: string;
  brands: BrandConnection[];
  visible: boolean;
}

const opportunities: AccountOpportunity[] = [
  {
    accountName: "Nike",
    visible: true,
    brands: [
      {
        brandName: "Adobe",
        brandAE: "Sarah Chen",
        brandAEAvatar: "https://github.com/kdrnp.png",
        trustScore: 92,
        previouslyWorked: true,
      },
      {
        brandName: "Microsoft",
        brandAE: "Tom Mitchell",
        brandAEAvatar: "https://github.com/yusufhilmi.png",
        trustScore: 88,
        previouslyWorked: false,
      },
    ],
  },
  {
    accountName: "JPMorgan Chase",
    visible: true,
    brands: [
      {
        brandName: "Microsoft",
        brandAE: "Tom Mitchell",
        brandAEAvatar: "https://github.com/yusufhilmi.png",
        trustScore: 88,
        previouslyWorked: true,
      },
    ],
  },
  {
    accountName: "Walmart",
    visible: true,
    brands: [
      {
        brandName: "Adobe",
        brandAE: "Sarah Chen",
        brandAEAvatar: "https://github.com/kdrnp.png",
        trustScore: 92,
        previouslyWorked: false,
      },
      {
        brandName: "ServiceNow",
        brandAE: "Lisa Park",
        brandAEAvatar: "https://github.com/shoaibux1.png",
        trustScore: 85,
        previouslyWorked: false,
      },
      {
        brandName: "Microsoft",
        brandAE: "Tom Mitchell",
        brandAEAvatar: "https://github.com/yusufhilmi.png",
        trustScore: 88,
        previouslyWorked: false,
      },
    ],
  },
  {
    accountName: "Boeing",
    visible: false,
    brands: [
      {
        brandName: "Adobe",
        brandAE: "Sarah Chen",
        brandAEAvatar: "https://github.com/kdrnp.png",
        trustScore: 92,
        previouslyWorked: false,
      },
      {
        brandName: "Microsoft",
        brandAE: "Tom Mitchell",
        brandAEAvatar: "https://github.com/yusufhilmi.png",
        trustScore: 88,
        previouslyWorked: true,
      },
    ],
  },
  {
    accountName: "Target",
    visible: false,
    brands: [
      {
        brandName: "ServiceNow",
        brandAE: "Lisa Park",
        brandAEAvatar: "https://github.com/shoaibux1.png",
        trustScore: 85,
        previouslyWorked: false,
      },
    ],
  },
  {
    accountName: "Delta Airlines",
    visible: false,
    brands: [
      {
        brandName: "Adobe",
        brandAE: "Sarah Chen",
        brandAEAvatar: "https://github.com/kdrnp.png",
        trustScore: 92,
        previouslyWorked: true,
      },
      {
        brandName: "ServiceNow",
        brandAE: "Lisa Park",
        brandAEAvatar: "https://github.com/shoaibux1.png",
        trustScore: 85,
        previouslyWorked: false,
      },
    ],
  },
];

export function HyvaraDemoStepConnectionPartner() {
  const [brandScope, setBrandScope] = useState<BrandScope>("all");
  const [clickedBlurred, setClickedBlurred] = useState<number | null>(null);

  const getBrandColor = (brandName: string) => {
    switch (brandName.toLowerCase()) {
      case "adobe":
        return "bg-red-500/10 border-red-500/30 text-red-400";
      case "microsoft":
        return "bg-blue-500/10 border-blue-500/30 text-blue-400";
      case "servicenow":
        return "bg-emerald-500/10 border-emerald-500/30 text-emerald-400";
      default:
        return "bg-slate-500/10 border-slate-500/30 text-slate-400";
    }
  };

  const shouldDimBrand = (brandName: string) => {
    if (brandScope === "all") return false;
    return brandName.toLowerCase() !== brandScope;
  };

  const handleBlurredClick = (index: number) => {
    setClickedBlurred(index);
    setTimeout(() => setClickedBlurred(null), 3000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-full">
          <SparklesIcon className="w-4 h-4 text-emerald-400" />
          <span className="text-sm font-medium text-emerald-400">
            The Connection
          </span>
        </div>
        <h2 className="text-3xl font-bold text-white">
          Brands want to connect with you
        </h2>
        <p className="text-slate-400">
          {opportunities.filter((o) => o.visible).length} active opportunities.
          {" "}
          {opportunities.filter((o) => !o.visible).length} more available with full network access.
        </p>
      </div>

      {/* Brand Scope Segmented Control */}
      <div className="flex justify-center">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-900/50 border border-slate-800 rounded-lg">
          <button
            onClick={() => setBrandScope("all")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              brandScope === "all"
                ? "bg-slate-700 text-white"
                : "text-slate-400 hover:text-white"
            }`}
          >
            All
          </button>
          <button
            onClick={() => setBrandScope("adobe")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              brandScope === "adobe"
                ? "bg-red-500/20 text-red-400 border border-red-500/30"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Adobe
          </button>
          <button
            onClick={() => setBrandScope("microsoft")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              brandScope === "microsoft"
                ? "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                : "text-slate-400 hover:text-white"
            }`}
          >
            Microsoft
          </button>
          <button
            onClick={() => setBrandScope("servicenow")}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              brandScope === "servicenow"
                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                : "text-slate-400 hover:text-white"
            }`}
          >
            ServiceNow
          </button>
        </div>
      </div>

      {/* Opportunities List */}
      <div className="space-y-4">
        {opportunities.map((opportunity, index) => {
          const isVisible = opportunity.visible;
          const isBlurred = !isVisible;
          const showMessage = clickedBlurred === index;

          return (
            <div key={index} className="relative">
              <Card
                className={`p-6 border transition-all ${
                  isVisible
                    ? "bg-slate-900/50 border-slate-800 hover:border-slate-700"
                    : "bg-slate-900/30 border-slate-800/50 cursor-pointer"
                }`}
                onClick={isBlurred ? () => handleBlurredClick(index) : undefined}
              >
                {/* Account Name + Brand Pills */}
                <div
                  className={`flex items-center justify-between mb-4 ${
                    isBlurred ? "blur-sm" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <h3 className="text-xl font-bold text-white">
                      {opportunity.accountName}
                    </h3>
                    <div className="flex items-center gap-2">
                      {opportunity.brands.map((brand, brandIndex) => (
                        <Badge
                          key={brandIndex}
                          variant="outline"
                          className={`${
                            getBrandColor(brand.brandName)
                          } transition-opacity ${
                            shouldDimBrand(brand.brandName) ? "opacity-30" : "opacity-100"
                          }`}
                        >
                          {brand.brandName}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  {isVisible && (
                    <HeartIcon className="w-5 h-5 text-pink-400 fill-pink-400/20" />
                  )}
                </div>

                {/* Brand AE Rows */}
                <div
                  className={`space-y-3 ${
                    isBlurred ? "blur-sm pointer-events-none" : ""
                  }`}
                >
                  {opportunity.brands.map((brand, brandIndex) => (
                    <div
                      key={brandIndex}
                      className={`flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700 rounded-lg transition-opacity ${
                        shouldDimBrand(brand.brandName) ? "opacity-40" : "opacity-100"
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <Avatar className="w-12 h-12 border-2 border-slate-700">
                          <AvatarImage src={brand.brandAEAvatar} />
                          <AvatarFallback>{brand.brandAE[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold text-white">
                              {brand.brandAE}
                            </span>
                            {brand.previouslyWorked && (
                              <Badge
                                variant="outline"
                                className="border-orange-500/30 text-orange-400 bg-orange-500/10 text-xs"
                              >
                                Previously worked with you
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircleIcon className="w-4 h-4 text-emerald-400" />
                            <span className="text-sm font-medium text-emerald-400">
                              Trust Score: {brand.trustScore}
                            </span>
                          </div>
                        </div>
                      </div>
                      {isVisible && (
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
                        >
                          Connect
                        </Button>
                      )}
                    </div>
                  ))}
                </div>

                {/* Blur Overlay for Non-Visible */}
                {isBlurred && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="flex items-center gap-2 text-slate-500">
                      <LockIcon className="w-4 h-4" />
                    </div>
                  </div>
                )}
              </Card>

              {/* Inline Message on Click */}
              {showMessage && isBlurred && (
                <div className="mt-2 p-3 bg-slate-800/80 border border-slate-700 rounded-lg text-center">
                  <p className="text-sm text-slate-300">
                    Additional connections available with full network access.
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
