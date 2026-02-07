import {
  SparklesIcon,
  TrendingUpIcon,
  ZapIcon,
  CheckCircleIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

// Partner AE Connection step - multi-brand inbound coordination

interface AccountMotion {
  account: string;
  brands: Array<{
    name: string;
    brandAE: string;
    avatar: string;
    action: string;
    timing: string;
  }>;
  momentum: "high" | "medium";
}

const accountsInMotion: AccountMotion[] = [
  {
    account: "Nike",
    brands: [
      {
        name: "Adobe",
        brandAE: "Sarah Chen",
        avatar: "https://github.com/kdrnp.png",
        action: "Intro call scheduled",
        timing: "Tomorrow 2pm",
      },
      {
        name: "Microsoft",
        brandAE: "Tom Mitchell",
        avatar: "https://github.com/yusufhilmi.png",
        action: "Technical scoping",
        timing: "This week",
      },
    ],
    momentum: "high",
  },
  {
    account: "JPMorgan Chase",
    brands: [
      {
        name: "Microsoft",
        brandAE: "Tom Mitchell",
        avatar: "https://github.com/yusufhilmi.png",
        action: "Joint call scheduled",
        timing: "Friday 10am",
      },
    ],
    momentum: "high",
  },
  {
    account: "Walmart",
    brands: [
      {
        name: "Adobe",
        brandAE: "Sarah Chen",
        avatar: "https://github.com/kdrnp.png",
        action: "Exploring co-sell",
        timing: "Next week",
      },
      {
        name: "ServiceNow",
        brandAE: "Lisa Park",
        avatar: "https://github.com/shoaibux1.png",
        action: "Discovery requested",
        timing: "TBD",
      },
      {
        name: "Microsoft",
        brandAE: "Tom Mitchell",
        avatar: "https://github.com/yusufhilmi.png",
        action: "Watching",
        timing: "Monitoring",
      },
    ],
    momentum: "medium",
  },
  {
    account: "Boeing",
    brands: [
      {
        name: "Microsoft",
        brandAE: "Tom Mitchell",
        avatar: "https://github.com/yusufhilmi.png",
        action: "Technical review",
        timing: "Next week",
      },
      {
        name: "ServiceNow",
        brandAE: "Lisa Park",
        avatar: "https://github.com/shoaibux1.png",
        action: "Intro requested",
        timing: "Pending",
      },
    ],
    momentum: "medium",
  },
];

export function HyvaraDemoStepConnectionPartner() {
  const totalBrandMotions = accountsInMotion.reduce(
    (sum, account) => sum + account.brands.length,
    0
  );

  return (
    <div className="space-y-8">
      {/* Narrative Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-green-500/10 border border-green-500/20 rounded-full">
          <SparklesIcon className="w-6 h-6 text-green-400" />
          <span className="text-4xl font-bold text-green-400">
            The Connection
          </span>
        </div>
        <h2 className="text-2xl font-semibold text-white">
          Brands are already aligning around your relationships
        </h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          {accountsInMotion.length} accounts in motion. {totalBrandMotions} brand conversations coordinated.
        </p>
      </div>

      {/* Momentum Overview */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-slate-900/50 border-slate-800 p-6 text-center">
          <div className="text-3xl font-bold text-white mb-1">
            {accountsInMotion.length}
          </div>
          <div className="text-sm text-slate-400">Accounts in Motion</div>
        </Card>
        <Card className="bg-slate-900/50 border-slate-800 p-6 text-center">
          <div className="text-3xl font-bold text-white mb-1">
            {totalBrandMotions}
          </div>
          <div className="text-sm text-slate-400">Brand Conversations</div>
        </Card>
        <Card className="bg-slate-900/50 border-slate-800 p-6 text-center">
          <div className="text-3xl font-bold text-green-400 mb-1">
            {accountsInMotion.filter((a) => a.momentum === "high").length}
          </div>
          <div className="text-sm text-slate-400">High Momentum</div>
        </Card>
      </div>

      {/* Accounts in Motion */}
      <div className="space-y-4">
        {accountsInMotion.map((account, index) => (
          <Card
            key={index}
            className={`border transition-all ${
              account.momentum === "high"
                ? "bg-gradient-to-r from-green-500/5 to-green-600/5 border-green-500/20"
                : "bg-slate-900/50 border-slate-800"
            }`}
          >
            <div className="p-6">
              {/* Account Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-semibold text-white">
                    {account.account}
                  </h3>
                  <Badge
                    className={`${
                      account.momentum === "high"
                        ? "bg-green-500/20 text-green-400 border-green-500/30"
                        : "bg-slate-700 text-slate-300 border-slate-600"
                    }`}
                  >
                    {account.brands.length} brand{account.brands.length > 1 ? "s" : ""} active
                  </Badge>
                </div>
                {account.momentum === "high" && (
                  <div className="flex items-center gap-2 text-green-400">
                    <TrendingUpIcon className="w-5 h-5" />
                    <span className="text-sm font-medium">High momentum</span>
                  </div>
                )}
              </div>

              {/* Brand Motions */}
              <div className="space-y-3">
                {account.brands.map((brand, brandIndex) => (
                  <div
                    key={brandIndex}
                    className="flex items-center gap-4 p-3 bg-slate-800/50 border border-slate-700 rounded-lg"
                  >
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={brand.avatar} alt={brand.brandAE} />
                      <AvatarFallback>{brand.brandAE[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-white">
                          {brand.brandAE}
                        </span>
                        <Badge
                          variant="outline"
                          className="border-slate-700 text-slate-400 text-xs"
                        >
                          {brand.name}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm text-slate-300">
                          {brand.action}
                        </span>
                        <span className="text-xs text-slate-500">
                          {brand.timing}
                        </span>
                      </div>
                    </div>
                    {brand.action.includes("scheduled") && (
                      <CheckCircleIcon className="w-5 h-5 text-green-400" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Bottom Message */}
      <Card className="bg-gradient-to-br from-orange-500/5 to-orange-600/5 border-orange-500/20 p-6">
        <div className="flex items-start gap-3">
          <ZapIcon className="w-5 h-5 text-orange-400 mt-0.5" />
          <div>
            <h4 className="font-semibold text-white mb-2">
              Inbound momentum. Reduced friction. Orchestration, not outreach.
            </h4>
            <p className="text-sm text-slate-300">
              Hyvara coordinates brand interest around your existing accounts — you focus on moving deals forward.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
