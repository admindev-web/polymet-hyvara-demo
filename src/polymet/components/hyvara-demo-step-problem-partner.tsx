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
    <div className="space-y-10">
      {/* Header with Spotlight */}
      <div className="relative text-center space-y-5">
        {/* Subtle spotlight glow behind headline */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
          <div className="w-[600px] h-[300px] bg-orange-500/8 blur-[100px] rounded-full" />
          <div className="absolute w-[400px] h-[200px] bg-blue-500/4 blur-[80px] rounded-full translate-x-32" />
        </div>
        
        <div className="relative">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-orange-500/15 border border-orange-500/30 rounded-full shadow-lg">
            <AlertCircleIcon className="w-6 h-6 text-orange-400" />
            <span className="text-4xl font-bold text-orange-400">The Problem</span>
          </div>
        </div>
        
        <h2 className="relative text-5xl font-bold text-white leading-tight">
          You Have Overlap Data,
          <br />
          <span className="text-orange-400">But You Can't Act On It</span>
        </h2>
        
        <p className="relative text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
          As a Partner AE at <span className="font-semibold text-white">Ensemble</span>, you support customers across Adobe, Microsoft, Salesforce, and ServiceNow.
          Your CRM shows account overlap—but not who owns those accounts, who's open to collaboration, or where to invest your time.
        </p>
      </div>

      {/* Current State: Overlap Without Context */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-semibold text-white">Account Overlap Detected</h3>
            <p className="text-sm text-slate-400 mt-1.5">
              Your CRM shows these accounts overlap with brand territories—but provides no actionable context
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-800/60 border border-slate-700 rounded-lg shadow-md">
            <EyeOffIcon className="w-4 h-4 text-slate-400" />
            <span className="text-sm font-medium text-slate-300">Limited Visibility</span>
          </div>
        </div>
      </div>

      {/* Flat, Minimal Account List */}
      <div className="space-y-4">
        <div className="bg-slate-900/60 border border-slate-700/60 rounded-xl overflow-hidden shadow-xl">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-slate-800/80 border-b border-slate-700">
            <div className="col-span-3 text-xs font-semibold text-slate-300 uppercase tracking-wider">Account Name</div>
            <div className="col-span-2 text-xs font-semibold text-slate-300 uppercase tracking-wider">Brand</div>
            <div className="col-span-2 text-xs font-semibold text-slate-300 uppercase tracking-wider">Overlap</div>
            <div className="col-span-2 text-xs font-semibold text-slate-300 uppercase tracking-wider">Owner</div>
            <div className="col-span-3 text-xs font-semibold text-slate-300 uppercase tracking-wider">Relationship Context</div>
          </div>

          {/* Account Rows with Zebra Striping */}
          {overlapAccounts.map((account, index) => (
            <div
              key={index}
              className={`grid grid-cols-12 gap-4 px-6 py-4 border-b border-slate-800/40 hover:bg-slate-800/60 transition-colors ${
                index % 2 === 0 ? 'bg-slate-900/40' : 'bg-slate-900/20'
              }`}
            >
              <div className="col-span-3 text-sm font-medium text-slate-200">{account.name}</div>
              <div className="col-span-2 text-sm text-slate-400">{account.brand}</div>
              <div className="col-span-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-700/60 border border-slate-600/60 rounded text-xs font-medium text-slate-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                  Detected
                </div>
              </div>
              <div className="col-span-2">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-800/70 border border-slate-700/60 rounded text-xs font-medium text-slate-400">
                  <LockIcon className="w-3 h-3" />
                  Unknown
                </div>
              </div>
              <div className="col-span-3">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-slate-800/70 border border-slate-700/60 rounded text-xs font-medium text-slate-500">
                  <MinusCircleIcon className="w-3 h-3" />
                  None
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="text-sm text-slate-400 italic text-center pt-1">
          This data exists in your CRM, but it doesn't tell you who to contact or where to invest time.
        </p>
      </div>

      {/* What's Missing */}
      <Card className="bg-slate-900/60 border-slate-700/60 p-8 shadow-xl">
        <div className="space-y-6">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/15 border border-orange-500/30 rounded-full shadow-md">
              <EyeOffIcon className="w-5 h-5 text-orange-400" />
              <span className="text-sm font-semibold text-orange-400">Critical Information Missing</span>
            </div>
            <h3 className="text-2xl font-bold text-white">
              Overlap Exists—But You Still Don't Know Who to Contact
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 bg-slate-800/60 border border-slate-700/60 rounded-xl space-y-3 shadow-lg">
              <div className="w-11 h-11 rounded-lg bg-slate-700/60 border border-slate-600/60 flex items-center justify-center">
                <LockIcon className="w-5 h-5 text-slate-400" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-200 mb-2">No Named Owner</h4>
                <p className="text-sm text-slate-400 leading-relaxed">
                  You don't know which Brand AE owns the account.
                </p>
              </div>
            </div>

            <div className="p-6 bg-slate-800/60 border border-slate-700/60 rounded-xl space-y-3 shadow-lg">
              <div className="w-11 h-11 rounded-lg bg-slate-700/60 border border-slate-600/60 flex items-center justify-center">
                <EyeOffIcon className="w-5 h-5 text-slate-400" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-200 mb-2">No Trust Signal</h4>
                <p className="text-sm text-slate-400 leading-relaxed">
                  You can't see who's open to partner collaboration.
                </p>
              </div>
            </div>

            <div className="p-6 bg-slate-800/60 border border-slate-700/60 rounded-xl space-y-3 shadow-lg">
              <div className="w-11 h-11 rounded-lg bg-slate-700/60 border border-slate-600/60 flex items-center justify-center">
                <MinusCircleIcon className="w-5 h-5 text-slate-400" />
              </div>
              <div>
                <h4 className="font-semibold text-slate-200 mb-2">No Context</h4>
                <p className="text-sm text-slate-400 leading-relaxed">
                  You have no relationship history or engagement data.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Card>





      {/* Bottom Line */}
      <Card className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 border-orange-500 p-8 shadow-[0_0_50px_rgba(249,115,22,0.4)]">
        <div className="flex items-start gap-6">
          <div className="w-14 h-14 rounded-xl bg-orange-600/80 border-2 border-orange-700/50 flex items-center justify-center flex-shrink-0 shadow-lg">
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