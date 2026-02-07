import {
  AlertCircleIcon,
  LockIcon,
  EyeOffIcon,
  HelpCircleIcon,
  MinusCircleIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";

interface OverlapAccount {
  name: string;
  brand: string;
}

// Blended, non-actionable list of overlapping accounts
const overlapAccounts: OverlapAccount[] = [
  { name: "Nike.com", brand: "Adobe" },
  { name: "Starbucks", brand: "Microsoft" },
  { name: "T-Mobile", brand: "Salesforce" },
  { name: "Boeing", brand: "ServiceNow" },
  { name: "PGA.org", brand: "Adobe" },
  { name: "Target Corporation", brand: "Adobe" },
  { name: "Alaska Airlines", brand: "Microsoft" },
  { name: "REI", brand: "Salesforce" },
  { name: "Amazon", brand: "ServiceNow" },
  { name: "Best Buy", brand: "Adobe" },
  { name: "Costco", brand: "Microsoft" },
  { name: "Nordstrom", brand: "Adobe" },
];

export function HyvaraDemoStepProblemPartner() {

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-orange-500/10 border border-orange-500/20 rounded-full">
          <AlertCircleIcon className="w-6 h-6 text-orange-400" />
          <span className="text-4xl font-bold text-orange-400">The Problem</span>
        </div>
        <h2 className="text-4xl font-bold text-white leading-tight">
          You Have Overlap Data,
          <br />
          <span className="text-orange-400">But You Can't Act On It</span>
        </h2>
        <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
          As a Partner AE at <span className="font-semibold text-slate-300">Ensemble</span>, you support customers across Adobe, Microsoft, Salesforce, and ServiceNow.
          Your CRM shows account overlap—but not who owns those accounts, who's open to collaboration, or where to invest your time.
        </p>
      </div>

      {/* Current State: Overlap Without Context */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-semibold text-slate-300">Account Overlap Detected</h3>
            <p className="text-sm text-slate-500 mt-1">
              Your CRM shows these accounts overlap with brand territories—but provides no actionable context
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-900/50 border border-slate-800 rounded-lg">
            <EyeOffIcon className="w-4 h-4 text-slate-500" />
            <span className="text-sm text-slate-500">Limited Visibility</span>
          </div>
        </div>
      </div>

      {/* Flat, Minimal Account List */}
      <div className="space-y-3">
        <div className="bg-slate-900/30 border border-slate-800/50 rounded-lg overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-slate-900/50 border-b border-slate-800/50">
            <div className="col-span-3 text-xs font-medium text-slate-500 uppercase tracking-wide">Account Name</div>
            <div className="col-span-2 text-xs font-medium text-slate-500 uppercase tracking-wide">Brand</div>
            <div className="col-span-2 text-xs font-medium text-slate-500 uppercase tracking-wide">Overlap</div>
            <div className="col-span-2 text-xs font-medium text-slate-500 uppercase tracking-wide">Owner</div>
            <div className="col-span-3 text-xs font-medium text-slate-500 uppercase tracking-wide">Relationship Context</div>
          </div>

          {/* Account Rows */}
          {overlapAccounts.map((account, index) => (
            <div
              key={index}
              className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-slate-800/30 hover:bg-slate-900/20 transition-colors"
            >
              <div className="col-span-3 text-sm text-slate-300">{account.name}</div>
              <div className="col-span-2 text-sm text-slate-500">{account.brand}</div>
              <div className="col-span-2">
                <div className="inline-flex items-center gap-1.5 px-2 py-1 bg-slate-800/50 border border-slate-700/50 rounded text-xs text-slate-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-500" />
                  Detected
                </div>
              </div>
              <div className="col-span-2">
                <div className="inline-flex items-center gap-1.5 px-2 py-1 bg-slate-900/50 border border-slate-700/50 rounded text-xs text-slate-500">
                  <LockIcon className="w-3 h-3" />
                  Unknown
                </div>
              </div>
              <div className="col-span-3">
                <div className="inline-flex items-center gap-1.5 px-2 py-1 bg-slate-900/50 border border-slate-700/50 rounded text-xs text-slate-600">
                  <MinusCircleIcon className="w-3 h-3" />
                  None
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-600 italic text-center pt-2">
          This data exists in your CRM, but it doesn't tell you who to contact or where to invest time.
        </p>
      </div>

      {/* What's Missing */}
      <Card className="bg-slate-900/30 border-slate-800/50 p-8">
        <div className="space-y-6">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-full">
              <EyeOffIcon className="w-5 h-5 text-orange-400" />
              <span className="text-sm font-semibold text-orange-400">Critical Information Missing</span>
            </div>
            <h3 className="text-2xl font-bold text-slate-300">
              Overlap Exists—But You Still Don't Know Who to Contact
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 bg-slate-900/50 border border-slate-800/50 rounded-lg space-y-3">
              <div className="w-10 h-10 rounded-lg bg-slate-800/50 border border-slate-700/50 flex items-center justify-center">
                <LockIcon className="w-5 h-5 text-slate-500" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-400 mb-1.5">No Named Owner</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  You don't know which Brand AE owns the account.
                </p>
              </div>
            </div>

            <div className="p-5 bg-slate-900/50 border border-slate-800/50 rounded-lg space-y-3">
              <div className="w-10 h-10 rounded-lg bg-slate-800/50 border border-slate-700/50 flex items-center justify-center">
                <EyeOffIcon className="w-5 h-5 text-slate-500" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-400 mb-1.5">No Trust Signal</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  You can't see who's open to partner collaboration.
                </p>
              </div>
            </div>

            <div className="p-5 bg-slate-900/50 border border-slate-800/50 rounded-lg space-y-3">
              <div className="w-10 h-10 rounded-lg bg-slate-800/50 border border-slate-700/50 flex items-center justify-center">
                <MinusCircleIcon className="w-5 h-5 text-slate-500" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-400 mb-1.5">No Context</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  You have no relationship history or engagement data.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>





      {/* Bottom Line */}
      <Card className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 border-orange-500 p-8 shadow-[0_0_40px_rgba(249,115,22,0.3)]">
        <div className="flex items-start gap-5">
          <div className="w-14 h-14 rounded-xl bg-orange-600/80 border-2 border-orange-700/50 flex items-center justify-center flex-shrink-0">
            <AlertCircleIcon className="w-7 h-7 text-white" />
          </div>
          <div className="space-y-3">
            <h3 className="text-2xl font-bold text-slate-950">
              You Have Data, But You Can't Act On It
            </h3>
            <p className="text-base text-slate-950/90 leading-relaxed">
              Your CRM shows account overlap across Adobe, Microsoft, Salesforce, and ServiceNow. But it doesn't tell you which Brand AE owns those accounts, who's open to collaboration, or where to invest your time. Overlap without context is just noise.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}