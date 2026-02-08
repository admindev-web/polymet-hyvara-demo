import { useState } from "react";
import {
  BarChart3Icon,
  TrendingUpIcon,
  UsersIcon,
  AwardIcon,
  EyeOffIcon,
  CheckCircle2Icon,
  CreditCardIcon,
  CalendarIcon,
  PhoneIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function HyvaraDemoStepPortfolio() {
  const [showPricing, setShowPricing] = useState(false);
  return (
    <div className="space-y-8">
      {/* Narrative Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-blue-500/10 border border-blue-500/20 rounded-full">
          <BarChart3Icon className="w-6 h-6 text-blue-400" />
          <span className="text-4xl font-bold text-blue-400">
            The Portfolio
          </span>
        </div>
        <h2 className="text-2xl font-semibold text-white">
          Aggregated Insights for Leaders
        </h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Partner Managers see portfolio-level insights and QBR readiness.
          <br />
          This is a preview - full Partner Manager view is Stage 15.
        </p>
      </div>

      {/* Preview Notice */}
      <Card className="bg-blue-500/5 border-blue-500/20 p-6">
        <div className="flex items-start gap-3">
          <EyeOffIcon className="w-5 h-5 text-blue-500 mt-0.5" />
          <div className="space-y-2">
            <h4 className="font-semibold text-white">Preview Only</h4>
            <p className="text-sm text-slate-300">
              This demo shows a glimpse of Partner Manager capabilities. Full
              portfolio management, QBR preparation, and executive dashboards
              are covered in Stage 15.
            </p>
          </div>
        </div>
      </Card>

      {/* Portfolio Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-slate-900/50 border-slate-800 p-6">
          <UsersIcon className="w-5 h-5 text-orange-400 mb-3" />
          <div className="text-2xl font-bold text-white mb-1">47</div>
          <div className="text-sm text-slate-400">Active Matches</div>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800 p-6">
          <AwardIcon className="w-5 h-5 text-orange-400 mb-3" />
          <div className="text-2xl font-bold text-white mb-1">12</div>
          <div className="text-sm text-slate-400">Partner Organizations</div>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800 p-6">
          <TrendingUpIcon className="w-5 h-5 text-green-400 mb-3" />
          <div className="text-2xl font-bold text-white mb-1">$18.5M</div>
          <div className="text-sm text-slate-400">Pipeline Value</div>
        </Card>

        <Card className="bg-slate-900/50 border-slate-800 p-6">
          <BarChart3Icon className="w-5 h-5 text-blue-400 mb-3" />
          <div className="text-2xl font-bold text-white mb-1">89%</div>
          <div className="text-sm text-slate-400">Avg Trust Score</div>
        </Card>
      </div>

      {/* Top Partners */}
      <Card className="bg-slate-900/50 border-slate-800 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">
          Top Performing Partners
        </h3>
        <div className="space-y-3">
          {[
            { name: "Accenture", matches: 12, pipeline: "$5.2M", avgTrust: 92 },
            {
              name: "Deloitte Digital",
              matches: 8,
              pipeline: "$3.8M",
              avgTrust: 88,
            },
            { name: "Cognizant", matches: 6, pipeline: "$2.1M", avgTrust: 68 },
          ].map((partner, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700 rounded-lg"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
                  <span className="text-sm font-semibold text-slate-300">
                    {index + 1}
                  </span>
                </div>
                <div>
                  <div className="font-medium text-white">{partner.name}</div>
                  <div className="text-xs text-slate-400">
                    {partner.matches} active matches
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="text-right">
                  <div className="text-sm font-medium text-white">
                    {partner.pipeline}
                  </div>
                  <div className="text-xs text-slate-400">Pipeline</div>
                </div>
                <Badge
                  variant="outline"
                  className="border-green-500/30 text-green-400 bg-green-500/5"
                >
                  {partner.avgTrust} Trust
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* QBR Readiness */}
      <Card className="bg-slate-900/50 border-slate-800 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">QBR Readiness</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
            <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2">
              Match Quality
            </div>
            <div className="text-2xl font-bold text-white mb-1">89%</div>
            <div className="text-xs text-slate-400">
              Average trust score across portfolio
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
            <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2">
              Engagement Rate
            </div>
            <div className="text-2xl font-bold text-white mb-1">94%</div>
            <div className="text-xs text-slate-400">
              Partners responding to requests
            </div>
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
            <div className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-2">
              Pipeline Health
            </div>
            <div className="text-2xl font-bold text-white mb-1">$18.5M</div>
            <div className="text-xs text-slate-400">
              Active co-sell opportunities
            </div>
          </div>
        </div>
      </Card>

      {/* What's NOT Shown */}
      <Card className="bg-slate-900/50 border-slate-800 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">
          What Hyvara Does NOT Replace
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <span className="text-red-400 mt-1">✗</span>
              <div>
                <div className="text-sm font-medium text-white">
                  CRM Systems
                </div>
                <div className="text-xs text-slate-400">
                  Salesforce, HubSpot, etc. stay as-is
                </div>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-red-400 mt-1">✗</span>
              <div>
                <div className="text-sm font-medium text-white">
                  PRM Workflows
                </div>
                <div className="text-xs text-slate-400">
                  Deal registration, MDF, etc.
                </div>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <span className="text-red-400 mt-1">✗</span>
              <div>
                <div className="text-sm font-medium text-white">
                  Project Management
                </div>
                <div className="text-xs text-slate-400">
                  Jira, Asana, Monday.com
                </div>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-red-400 mt-1">✗</span>
              <div>
                <div className="text-sm font-medium text-white">
                  Staffing Marketplace
                </div>
                <div className="text-xs text-slate-400">
                  Resource allocation and scheduling
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Core Message */}
      <Card className="bg-slate-900/90 border-orange-500/30 p-8 text-center">
        <div className="space-y-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center mx-auto">
            <AwardIcon className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-white">
            Hyvara is the System of Record for Trust and Partner Choice
          </h3>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto">
            Everything else stays where it belongs.
            <br />
            CRM, PRM, project tools, and communication platforms remain
            unchanged.
          </p>
          <div className="pt-4">
            {!showPricing ? (
              <Button
                onClick={() => setShowPricing(true)}
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white border-0 text-sm px-6 py-3"
              >
                Demo Complete
              </Button>
            ) : (
              <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0 text-sm px-4 py-2">
                <CheckCircle2Icon className="w-4 h-4 mr-2" />
                Demo Complete
              </Badge>
            )}
          </div>
        </div>
      </Card>

      {/* Pricing & Booking Section */}
      {showPricing && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {/* Pricing Options */}
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold text-white">
              Ready to Get Started?
            </h3>
            <p className="text-slate-400">
              Choose your plan or connect with our team
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Self-Service Plan */}
            <Card className="bg-white border-slate-300 p-8 space-y-6">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CreditCardIcon className="w-5 h-5 text-orange-600" />
                  <h4 className="text-xl font-bold text-slate-900">
                    Self-Service Plan
                  </h4>
                </div>
                <p className="text-sm text-slate-600">
                  Start immediately with credit card
                </p>
              </div>

              <div className="space-y-4">
                <div className="border-t border-b border-slate-200 py-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-slate-900">
                      $99
                    </span>
                    <span className="text-slate-600">/user/month</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Billed monthly, cancel anytime
                  </p>
                </div>

                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2Icon className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Up to 10 users</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2Icon className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Unlimited matches & accounts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2Icon className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Trust algorithm & verification</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2Icon className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>In-app messaging & coordination</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2Icon className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Email support</span>
                  </li>
                </ul>
              </div>

              <Button
                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
                size="lg"
              >
                <CreditCardIcon className="w-4 h-4 mr-2" />
                Start Free Trial
              </Button>
              <p className="text-xs text-center text-slate-500">
                14-day free trial, no credit card required
              </p>
            </Card>

            {/* Enterprise Plan */}
            <div className="relative">
              {/* Pulsing halo effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg blur-lg opacity-50 animate-pulse" />
              <Card className="relative bg-slate-900 border-2 border-orange-500 p-8 space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <PhoneIcon className="w-5 h-5 text-orange-400" />
                    <h4 className="text-xl font-bold text-white">
                      Enterprise Plan
                    </h4>
                  </div>
                  <p className="text-sm text-slate-400">
                    Custom pricing for larger teams
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="border-t border-b border-slate-800 py-4">
                    <div className="text-2xl font-bold text-white">
                      Custom Pricing
                    </div>
                    <p className="text-xs text-slate-400 mt-1">
                      Volume discounts available
                    </p>
                  </div>

                  <ul className="space-y-2 text-sm text-slate-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle2Icon className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                      <span>Unlimited users</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2Icon className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                      <span>Everything in Self-Service</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2Icon className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                      <span>SSO & advanced security</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2Icon className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                      <span>Dedicated success manager</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2Icon className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                      <span>Priority support & SLA</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2Icon className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                      <span>Custom integrations</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <p className="text-sm font-medium text-white">
                    Schedule a call with our team:
                  </p>
                  <div className="space-y-3">
                    <Input
                      placeholder="Your work email"
                      className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                    />

                    <Input
                      placeholder="Company name"
                      className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                    />

                    <Input
                      placeholder="Phone number (optional)"
                      className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                    />

                    <Textarea
                      placeholder="Tell us about your team size and needs..."
                      className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 min-h-[80px]"
                    />
                  </div>
                  <Button
                    className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white"
                    size="lg"
                  >
                    <CalendarIcon className="w-4 h-4 mr-2" />
                    Request Sales Callback
                  </Button>
                  <p className="text-xs text-center text-slate-400">
                    We'll reach out within 24 hours
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
