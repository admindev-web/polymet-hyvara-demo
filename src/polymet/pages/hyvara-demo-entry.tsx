import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  XIcon,
  PlayIcon,
  BuildingIcon,
  UsersIcon,
  CheckIcon,
  ArrowRightIcon,
} from "lucide-react";

export function HyvaraDemoEntry() {
  return (
    <div className="min-h-screen bg-background">
      {/* Demo Mode Header */}
      <div className="sticky top-0 z-50 bg-card/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.location.href = 'https://hyvara.com'}
                className="text-muted-foreground hover:text-foreground hover:bg-popover"
              >
                <XIcon className="w-4 h-4 mr-2" />
                Exit Demo
              </Button>
              <div className="h-6 w-px bg-border" />
              <Badge className="bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 text-white border-0 shadow-sm shadow-orange-500/20">
                <PlayIcon className="w-3 h-3 mr-1" />
                Demo Mode
              </Badge>
              <span className="text-sm text-muted-foreground">
                Read-only experience • Sample data
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Demo Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="space-y-8">
          {/* Hero Section */}
          <div className="bg-card border border-border rounded-2xl p-12 relative overflow-hidden">
            {/* Multi-color subtle glow accents */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-amber-500/3 to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-tl from-violet-500/3 via-transparent to-transparent pointer-events-none" />
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-violet-500/30 via-orange-500/50 to-amber-500/30" />
            <div className="absolute bottom-0 right-0 w-1/3 h-[1px] bg-gradient-to-l from-orange-500/40 to-transparent" />

            <div className="relative text-center space-y-8">
              {/* Hyvara Logo */}
              <div className="flex items-center justify-center mb-2">
                <div className="relative">
                  <div className="absolute inset-0 blur-2xl bg-gradient-to-r from-orange-500/20 via-amber-500/20 to-orange-500/20" />
                  <div className="relative">
                    <img
                      src="https://assets.polymet.ai/significant-azure-769459"
                      alt="Hyvara"
                      className="h-16 w-auto"
                    />
                  </div>
                </div>
              </div>

              {/* Main Headline */}
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">
                  Know exactly who to call
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500">
                    before you pick up the phone
                  </span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  Hyvara connects both sides—brand and partner account
                  teams—by matching your CRMs and targeted account lists to
                  uncover shared opportunities and reveal who has real
                  influence, turning cold outreach into warm introductions.
                </p>
              </div>
            </div>
          </div>

          {/* Role Selection */}
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Choose Your Demo Path
              </h2>
              <p className="text-muted-foreground">
                Select which perspective you'd like to experience
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {/* Brand Account Executive Option */}
              <Link to="/demo/brand">
                <div className="group relative p-8 bg-card border-2 border-border rounded-xl hover:border-orange-500 hover:bg-popover transition-all h-full shadow-md">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />

                  <div className="relative space-y-6">
                    <div className="flex items-start justify-between">
                      <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center border border-orange-500/30">
                        <BuildingIcon className="w-7 h-7 text-orange-400" />
                      </div>
                      <ArrowRightIcon className="w-5 h-5 text-muted-foreground group-hover:text-orange-400 transition-colors" />
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        Brand Account Executive
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Adobe Account Executive
                      </p>
                      <ul className="space-y-3 text-sm text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <CheckIcon className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                          <span>Upload your target account list</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                          <span>
                            Find partners with influence at your accounts
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                          <span>Request warm intros and presales support</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Link>

              {/* Partner Account Executive Option */}
              <Link to="/demo/partner">
                <div className="group relative p-8 bg-card border-2 border-border rounded-xl hover:border-orange-500 hover:bg-popover transition-all h-full shadow-md">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-xl" />

                  <div className="relative space-y-6">
                    <div className="flex items-start justify-between">
                      <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center border border-orange-500/30">
                        <UsersIcon className="w-7 h-7 text-orange-400" />
                      </div>
                      <ArrowRightIcon className="w-5 h-5 text-muted-foreground group-hover:text-orange-400 transition-colors" />
                    </div>

                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2">
                        Partner Account Executive
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        Partner seeking brand collaboration
                      </p>
                      <ul className="space-y-3 text-sm text-muted-foreground">
                        <li className="flex items-start gap-2">
                          <CheckIcon className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                          <span>Upload your target account list and CRM</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                          <span>
                            Match with brand AEs at your target accounts
                          </span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckIcon className="w-4 h-4 text-orange-400 mt-0.5 flex-shrink-0" />
                          <span>
                            Offer support and build co-selling relationships
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </Link>
            </div>

            <div className="text-center">
              <p className="text-xs text-muted-foreground">
                ~3 minutes per demo path • No setup required
              </p>
            </div>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <Card className="bg-card border-border p-6 relative overflow-hidden group hover:border-orange-500/30 transition-all shadow-md">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative space-y-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center border border-orange-500/30">
                  <svg
                    className="w-6 h-6 text-orange-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Surface Hidden Overlaps
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Find which partners share your target accounts instantly
                  </p>
                </div>
              </div>
            </Card>

            {/* Feature 2 */}
            <Card className="bg-card border-border p-6 relative overflow-hidden group hover:border-orange-500/30 transition-all shadow-md">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative space-y-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center border border-amber-500/30">
                  <svg
                    className="w-6 h-6 text-amber-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Score Partner Influence
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Our Hyvara Score™ shows who has the strongest relationships
                  </p>
                </div>
              </div>
            </Card>

            {/* Feature 3 */}
            <Card className="bg-card border-border p-6 relative overflow-hidden group hover:border-orange-500/30 transition-all shadow-md">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative space-y-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500/20 to-amber-500/20 flex items-center justify-center border border-orange-500/30">
                  <svg
                    className="w-6 h-6 text-orange-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    Request Warm Intros
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Turn cold outreach into trusted referrals that close faster
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
