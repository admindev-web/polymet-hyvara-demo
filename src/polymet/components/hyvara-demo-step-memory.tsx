import { CheckCircleIcon, SparklesIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export function HyvaraDemoStepMemory() {
  return (
    <div className="max-w-3xl mx-auto space-y-12 py-8">
      {/* Narrative Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-purple-500/10 border border-purple-500/20 rounded-full">
          <SparklesIcon className="w-6 h-6 text-purple-400" />
          <span className="text-3xl font-bold text-purple-400">The Memory</span>
        </div>
        <h2 className="text-2xl font-light text-white">
          Trust compounds automatically
        </h2>
        <p className="text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
          Relationships, context, and decisions are now remembered by Hyvara and carried forward without effort.
        </p>
      </div>

      {/* Section 1: What Hyvara Remembered */}
      <div className="space-y-6">
        <h3 className="text-lg font-light text-white">
          What Hyvara Remembered
        </h3>
        
        <div className="space-y-3">
          {/* Connection 1 */}
          <Card className="bg-slate-900/30 border-slate-800/50 p-5 hover:bg-slate-900/40 transition-colors">
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm font-medium text-white">GlobalRetail Corp</div>
                  <div className="text-xs text-slate-500">Adobe · Sarah Chen, Brand AE</div>
                </div>
                <Badge variant="outline" className="border-emerald-500/30 text-emerald-400 bg-emerald-500/5 text-xs">
                  Scheduled Call
                </Badge>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-slate-700 text-slate-400 bg-slate-800/50 text-xs font-normal">
                  Primary Lead
                </Badge>
                <Badge variant="outline" className="border-slate-700 text-slate-400 bg-slate-800/50 text-xs font-normal">
                  MSA Active
                </Badge>
                <Badge variant="outline" className="border-slate-700 text-slate-400 bg-slate-800/50 text-xs font-normal">
                  Previously Delivered
                </Badge>
              </div>
            </div>
          </Card>

          {/* Connection 2 */}
          <Card className="bg-slate-900/30 border-slate-800/50 p-5 hover:bg-slate-900/40 transition-colors">
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm font-medium text-white">TechFlow Industries</div>
                  <div className="text-xs text-slate-500">Microsoft · Alex Martinez, Brand AE</div>
                </div>
                <Badge variant="outline" className="border-blue-500/30 text-blue-400 bg-blue-500/5 text-xs">
                  Scoping
                </Badge>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-slate-700 text-slate-400 bg-slate-800/50 text-xs font-normal">
                  Technical Lead
                </Badge>
                <Badge variant="outline" className="border-slate-700 text-slate-400 bg-slate-800/50 text-xs font-normal">
                  High Trust
                </Badge>
                <Badge variant="outline" className="border-slate-700 text-slate-400 bg-slate-800/50 text-xs font-normal">
                  Certified Team
                </Badge>
              </div>
            </div>
          </Card>

          {/* Connection 3 */}
          <Card className="bg-slate-900/30 border-slate-800/50 p-5 hover:bg-slate-900/40 transition-colors">
            <div className="space-y-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <div className="text-sm font-medium text-white">Meridian Systems</div>
                  <div className="text-xs text-slate-500">ServiceNow · Jordan Lee, Brand AE</div>
                </div>
                <Badge variant="outline" className="border-slate-600 text-slate-400 bg-slate-700/30 text-xs">
                  Follow-up
                </Badge>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="border-slate-700 text-slate-400 bg-slate-800/50 text-xs font-normal">
                  Secondary Contact
                </Badge>
                <Badge variant="outline" className="border-slate-700 text-slate-400 bg-slate-800/50 text-xs font-normal">
                  Vertical Expertise
                </Badge>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Section 2: Relationship Intelligence */}
      <Card className="bg-gradient-to-br from-purple-950/20 to-slate-900/20 border-purple-900/30 p-6">
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <SparklesIcon className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
            <div className="space-y-3">
              <h3 className="text-base font-light text-white">
                Relationship Intelligence
              </h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Hyvara now recognizes your default partner relationships, prior delivery history, and multi-brand awareness tied to your organization. Each connection strengthens your position for future opportunities.
              </p>
              <p className="text-sm text-purple-300 font-light italic">
                Your advantage compounds with every interaction.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Section 3: Cognitive Offload */}
      <div className="space-y-6">
        <h3 className="text-lg font-light text-white">
          Cognitive Offload
        </h3>
        
        <Card className="bg-slate-900/30 border-slate-800/50 p-6">
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircleIcon className="w-5 h-5 text-slate-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="text-sm text-slate-500 line-through">Re-introduce yourself</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircleIcon className="w-5 h-5 text-slate-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="text-sm text-slate-500 line-through">Re-explain prior work</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircleIcon className="w-5 h-5 text-slate-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="text-sm text-slate-500 line-through">Re-prove credibility</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircleIcon className="w-5 h-5 text-slate-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="text-sm text-slate-500 line-through">Re-send context</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircleIcon className="w-5 h-5 text-slate-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="text-sm text-slate-500 line-through">Re-align ownership</div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800">
              <p className="text-sm text-slate-300 font-light">
                Hyvara carries this forward automatically.
              </p>
            </div>
          </div>
        </Card>
      </div>

    </div>
  );
}
