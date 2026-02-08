import { useState, useEffect } from "react";
import {
  SparklesIcon,
  ShieldCheckIcon,
  AwardIcon,
  TrendingUpIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  StarIcon,
  FilterIcon,
  XIcon,
  BuildingIcon,
  UsersIcon,
  EyeIcon,
  MessageSquareIcon,
  MailIcon,
  SmartphoneIcon,
  CalendarIcon,
  UserIcon,
  CheckCircleIcon,
  SearchIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { HyvaraTrustBadge } from "@/polymet/components/hyvara-trust-badge-copied1";
import { HyvaraMSABadge } from "@/polymet/components/hyvara-msa-badge-copied";

export function HyvaraDemoStepTrust() {
  const [expandedPartners, setExpandedPartners] = useState<Set<string>>(
    new Set()
  );
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [previewPartner, setPreviewPartner] = useState<string | null>(null);
  const [requestIntroPartner, setRequestIntroPartner] = useState<string | null>(
    null
  );
  const [introMessage, setIntroMessage] = useState("");
  const [includeProfile, setIncludeProfile] = useState(true);
  const [includeCalendar, setIncludeCalendar] = useState(true);
  const [notifyViaSMS, setNotifyViaSMS] = useState(true);
  const [notifyViaEmail, setNotifyViaEmail] = useState(true);
  const [requestSent, setRequestSent] = useState(false);
  const [sentRequests, setSentRequests] = useState<Set<string>>(new Set());
  const [showPricingTiers, setShowPricingTiers] = useState(false);
  const [freeRequestsRemaining, setFreeRequestsRemaining] = useState(4);

  // Account selection state
  const [showAccountSelection, setShowAccountSelection] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);
  const [selectedAccounts, setSelectedAccounts] = useState<string[]>([
    "acc-1",
    "acc-2",
    "acc-4",
    "acc-7",
    "acc-9",
    "acc-11",
    "acc-13",
    "acc-15",
    "acc-18",
    "acc-20",
    "acc-22",
    "acc-25",
  ]);
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [showMatchResults, setShowMatchResults] = useState(false);
  const [showUpsellDialog, setShowUpsellDialog] = useState(false);
  const [matchResults, setMatchResults] = useState<
    Array<{
      id: string;
      accountName: string;
      dealValue: string;
      stage: string;
      matches: Array<{ partner: string; score: number; tier: "high" }>;
    }>
  >([]);

  // Add pulsating glow animation for first partner card
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @keyframes pulse-glow {
        0%, 100% {
          box-shadow: 0 0 20px rgba(249, 115, 22, 0.4), 0 0 40px rgba(249, 115, 22, 0.2);
        }
        50% {
          box-shadow: 0 0 30px rgba(249, 115, 22, 0.6), 0 0 60px rgba(249, 115, 22, 0.3), 0 0 80px rgba(249, 115, 22, 0.1);
        }
      }
      .animate-pulse-glow {
        animation: pulse-glow 2s ease-in-out infinite;
      }
    `;
    document.head.appendChild(style);

    // Show account selection after a delay
    const timer = setTimeout(() => {
      setShowAccountSelection(true);
    }, 3000);

    return () => {
      document.head.removeChild(style);
      clearTimeout(timer);
    };
  }, []);

  // Mock account data
  const allAccounts = [
    {
      id: "acc-1",
      name: "Walmart",
      industry: "Retail",
      region: "Americas",
      dealValue: "$2.5M",
      stage: "Evaluation",
    },
    {
      id: "acc-2",
      name: "Target",
      industry: "Retail",
      region: "Americas",
      dealValue: "$1.8M",
      stage: "Discovery",
    },
    {
      id: "acc-3",
      name: "CVS Health",
      industry: "Healthcare",
      region: "Americas",
      dealValue: "$3.2M",
      stage: "Negotiation",
    },
    {
      id: "acc-4",
      name: "Best Buy",
      industry: "Retail",
      region: "Americas",
      dealValue: "$950K",
      stage: "Discovery",
    },
    {
      id: "acc-5",
      name: "Kroger",
      industry: "Retail",
      region: "Americas",
      dealValue: "$1.5M",
      stage: "Evaluation",
    },
    {
      id: "acc-6",
      name: "Walgreens",
      industry: "Healthcare",
      region: "Americas",
      dealValue: "$2.1M",
      stage: "Discovery",
    },
    {
      id: "acc-7",
      name: "Home Depot",
      industry: "Retail",
      region: "Americas",
      dealValue: "$2.8M",
      stage: "Evaluation",
    },
    {
      id: "acc-8",
      name: "Cigna",
      industry: "Healthcare",
      region: "Americas",
      dealValue: "$4.2M",
      stage: "Negotiation",
    },
    {
      id: "acc-9",
      name: "Lowe's",
      industry: "Retail",
      region: "Americas",
      dealValue: "$1.9M",
      stage: "Discovery",
    },
    {
      id: "acc-10",
      name: "Anthem",
      industry: "Healthcare",
      region: "Americas",
      dealValue: "$3.8M",
      stage: "Evaluation",
    },
    {
      id: "acc-11",
      name: "Costco",
      industry: "Retail",
      region: "Americas",
      dealValue: "$3.5M",
      stage: "Evaluation",
    },
    {
      id: "acc-12",
      name: "UnitedHealth",
      industry: "Healthcare",
      region: "Americas",
      dealValue: "$5.1M",
      stage: "Negotiation",
    },
    {
      id: "acc-13",
      name: "Macy's",
      industry: "Retail",
      region: "Americas",
      dealValue: "$1.2M",
      stage: "Discovery",
    },
    {
      id: "acc-14",
      name: "Humana",
      industry: "Healthcare",
      region: "Americas",
      dealValue: "$2.9M",
      stage: "Evaluation",
    },
    {
      id: "acc-15",
      name: "Nordstrom",
      industry: "Retail",
      region: "Americas",
      dealValue: "$890K",
      stage: "Discovery",
    },
    {
      id: "acc-16",
      name: "Kaiser Permanente",
      industry: "Healthcare",
      region: "Americas",
      dealValue: "$4.5M",
      stage: "Negotiation",
    },
    {
      id: "acc-17",
      name: "Kohl's",
      industry: "Retail",
      region: "Americas",
      dealValue: "$1.1M",
      stage: "Discovery",
    },
    {
      id: "acc-18",
      name: "Gap Inc.",
      industry: "Retail",
      region: "Americas",
      dealValue: "$1.4M",
      stage: "Evaluation",
    },
    {
      id: "acc-19",
      name: "Aetna",
      industry: "Healthcare",
      region: "Americas",
      dealValue: "$3.6M",
      stage: "Negotiation",
    },
    {
      id: "acc-20",
      name: "TJX Companies",
      industry: "Retail",
      region: "Americas",
      dealValue: "$1.7M",
      stage: "Discovery",
    },
    {
      id: "acc-21",
      name: "Centene",
      industry: "Healthcare",
      region: "Americas",
      dealValue: "$2.8M",
      stage: "Evaluation",
    },
    {
      id: "acc-22",
      name: "Ross Stores",
      industry: "Retail",
      region: "Americas",
      dealValue: "$980K",
      stage: "Discovery",
    },
    {
      id: "acc-23",
      name: "Molina Healthcare",
      industry: "Healthcare",
      region: "Americas",
      dealValue: "$2.3M",
      stage: "Evaluation",
    },
    {
      id: "acc-24",
      name: "Dollar General",
      industry: "Retail",
      region: "Americas",
      dealValue: "$1.3M",
      stage: "Discovery",
    },
    {
      id: "acc-25",
      name: "Burlington Stores",
      industry: "Retail",
      region: "Americas",
      dealValue: "$850K",
      stage: "Discovery",
    },
  ];

  const filteredAccounts = allAccounts.filter((account) => {
    const matchesSearch = account.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesIndustry =
      !selectedIndustry || account.industry === selectedIndustry;
    return matchesSearch && matchesIndustry;
  });

  const toggleAccount = (accountId: string) => {
    setSelectedAccounts((prev) =>
      prev.includes(accountId)
        ? prev.filter((id) => id !== accountId)
        : [...prev, accountId]
    );
  };

  const toggleAllFiltered = () => {
    const allFilteredIds = filteredAccounts.map((acc) => acc.id);
    const allSelected = allFilteredIds.every((id) =>
      selectedAccounts.includes(id)
    );

    if (allSelected) {
      setSelectedAccounts((prev) =>
        prev.filter((id) => !allFilteredIds.includes(id))
      );
    } else {
      setSelectedAccounts((prev) => [...new Set([...prev, ...allFilteredIds])]);
    }
  };

  const togglePartner = (partnerId: string) => {
    setExpandedPartners((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(partnerId)) {
        newSet.delete(partnerId);
      } else {
        newSet.add(partnerId);
      }
      return newSet;
    });
  };
  // Account context for the demo
  const accountName = "GlobalRetail Corp";

  // Favorite partners for this Account Rep
  const favoritePartnerCompanies = ["Accenture", "Deloitte Digital"];

  const trustFilteredPartners = [
    {
      id: "user-2",
      name: "Marcus Rodriguez",
      company: "Accenture",
      avatar: "https://github.com/yusufhilmi.png",
      tier: "platinum" as const,
      trustTier: "high" as const,
      trustScore: 92,
      isFavorite: true,
      mutualPreference: true,
      msaStatus: "active" as const,
      msaWithAccount: true,
      overlaps: 8,
      highlights: [
        "Active MSA with GlobalRetail Corp",
        "8 shared accounts with verified overlap",
        "Platinum tier, 8 years, 100+ deals",
        "95% presales acceptance rate",
        "45 certified AEM architects",
      ],

      verticals: ["Retail", "Financial Services", "Healthcare"],
      sharedAccounts: [
        {
          name: "GlobalRetail Corp",
          status: "Active",
          dealSize: "$2.5M",
          stage: "Expansion",
        },
        {
          name: "MegaMart Inc",
          status: "Active",
          dealSize: "$1.8M",
          stage: "Implementation",
        },
        {
          name: "ShopEasy Ltd",
          status: "Prospect",
          dealSize: "$950K",
          stage: "Discovery",
        },
        {
          name: "RetailGiant Co",
          status: "Active",
          dealSize: "$3.2M",
          stage: "Renewal",
        },
        {
          name: "QuickBuy Systems",
          status: "Prospect",
          dealSize: "$720K",
          stage: "Qualification",
        },
        {
          name: "FastCommerce Inc",
          status: "Active",
          dealSize: "$1.1M",
          stage: "Active",
        },
        {
          name: "Digital Retail Co",
          status: "Prospect",
          dealSize: "$890K",
          stage: "Discovery",
        },
        {
          name: "SmartShop Systems",
          status: "Active",
          dealSize: "$1.6M",
          stage: "Implementation",
        },
      ],
    },
    {
      id: "user-3",
      name: "Emily Watson",
      company: "Deloitte Digital",
      avatar: "https://github.com/shoaibux1.png",
      tier: "gold" as const,
      trustTier: "high" as const,
      trustScore: 88,
      isFavorite: true,
      mutualPreference: false,
      msaStatus: "active" as const,
      msaWithAccount: true,
      overlaps: 12,
      highlights: [
        "Active MSA with GlobalRetail Corp",
        "Deep Healthcare vertical expertise",
        "38 certified Analytics practitioners",
        "95% presales acceptance rate",
        "Consultative approach",
      ],

      verticals: ["Healthcare", "Financial Services", "Life Sciences"],
      sharedAccounts: [
        {
          name: "GlobalRetail Corp",
          status: "Active",
          dealSize: "$1.9M",
          stage: "Expansion",
        },
        {
          name: "HealthFirst Medical",
          status: "Active",
          dealSize: "$2.1M",
          stage: "Implementation",
        },
        {
          name: "MedTech Solutions",
          status: "Prospect",
          dealSize: "$1.3M",
          stage: "Discovery",
        },
        {
          name: "CareConnect Systems",
          status: "Active",
          dealSize: "$1.6M",
          stage: "Active",
        },
        {
          name: "WellCare Partners",
          status: "Prospect",
          dealSize: "$980K",
          stage: "Qualification",
        },
        {
          name: "HealthTech Inc",
          status: "Active",
          dealSize: "$1.4M",
          stage: "Active",
        },
        {
          name: "MediSolutions Ltd",
          status: "Prospect",
          dealSize: "$750K",
          stage: "Discovery",
        },
        {
          name: "CareFirst Systems",
          status: "Active",
          dealSize: "$1.8M",
          stage: "Implementation",
        },
        {
          name: "HealthBridge Co",
          status: "Prospect",
          dealSize: "$920K",
          stage: "Qualification",
        },
        {
          name: "MedConnect Inc",
          status: "Active",
          dealSize: "$1.5M",
          stage: "Active",
        },
        {
          name: "VitalCare Systems",
          status: "Prospect",
          dealSize: "$850K",
          stage: "Discovery",
        },
        {
          name: "HealthNet Partners",
          status: "Active",
          dealSize: "$2.0M",
          stage: "Expansion",
        },
      ],
    },
    {
      id: "user-4",
      name: "David Kim",
      company: "Cognizant",
      avatar: "https://github.com/denizbuyuktas.png",
      tier: "gold" as const,
      trustTier: "high" as const,
      trustScore: 85,
      isFavorite: false,
      mutualPreference: false,
      msaStatus: "active" as const,
      msaWithAccount: true,
      overlaps: 12,
      highlights: [
        "Active MSA with GlobalRetail Corp",
        "Strong EMEA geographic coverage",
        "28 certified Commerce developers",
        "B2B commerce specialization",
        "92% presales acceptance rate",
      ],

      verticals: ["Retail", "Manufacturing"],
      sharedAccounts: [
        {
          name: "GlobalRetail Corp",
          status: "Active",
          dealSize: "$1.4M",
          stage: "Active",
        },
        {
          name: "EuroShop GmbH",
          status: "Active",
          dealSize: "$980K",
          stage: "Implementation",
        },
        {
          name: "Nordic Retail AB",
          status: "Prospect",
          dealSize: "$750K",
          stage: "Qualification",
        },
        {
          name: "EMEA Commerce Ltd",
          status: "Active",
          dealSize: "$1.2M",
          stage: "Active",
        },
        {
          name: "European Retail Co",
          status: "Prospect",
          dealSize: "$890K",
          stage: "Discovery",
        },
        {
          name: "UK Shop Systems",
          status: "Active",
          dealSize: "$1.1M",
          stage: "Implementation",
        },
        {
          name: "German Retail Inc",
          status: "Prospect",
          dealSize: "$820K",
          stage: "Qualification",
        },
        {
          name: "French Commerce SA",
          status: "Active",
          dealSize: "$1.3M",
          stage: "Active",
        },
        {
          name: "Spain Retail Group",
          status: "Prospect",
          dealSize: "$770K",
          stage: "Discovery",
        },
        {
          name: "Italy Shop Co",
          status: "Active",
          dealSize: "$1.0M",
          stage: "Implementation",
        },
        {
          name: "Benelux Retail BV",
          status: "Prospect",
          dealSize: "$850K",
          stage: "Qualification",
        },
        {
          name: "Nordic Commerce AB",
          status: "Active",
          dealSize: "$1.5M",
          stage: "Expansion",
        },
      ],
    },
  ];

  const selectedPartner = trustFilteredPartners.find(
    (p) => p.id === previewPartner
  );
  const requestedPartner = trustFilteredPartners.find(
    (p) => p.id === requestIntroPartner
  );

  // Current user (Brand AE) profile for the intro
  const currentUser = {
    name: "Sarah Chen",
    title: "Senior Account Executive",
    company: "Adobe",
    avatar: "https://github.com/kdrnp.png",
    bio: "8+ years in enterprise software sales, specializing in retail and e-commerce transformations. Passionate about building long-term partnerships that drive real business outcomes.",
    sharedInterests: [
      "Retail vertical",
      "Customer experience",
      "Digital transformation",
    ],
    calendarLink: "https://calendly.com/sarah-chen/intro-call",
  };

  const handleSendRequest = () => {
    setRequestSent(true);
    if (requestIntroPartner) {
      setSentRequests((prev) => new Set(prev).add(requestIntroPartner));
    }
    // Decrease free requests and show pricing after success message
    setTimeout(() => {
      setRequestSent(false);
      setRequestIntroPartner(null);
      setIntroMessage("");
      setFreeRequestsRemaining((prev) => prev - 1);
      setShowPricingTiers(true);
    }, 2500);
  };

  // Filter partners based on favorites toggle
  const displayedPartners = showFavoritesOnly
    ? trustFilteredPartners.filter((p) => p.isFavorite)
    : trustFilteredPartners;

  // Helper function to shuffle array
  const shuffleArray = <T,>(array: T[]): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  // Generate match results with randomized partners for each account
  const generateMatchResults = () => {
    const partners = [
      { partner: "Accenture", baseScore: 92, tier: "high" as const },
      { partner: "Deloitte Digital", baseScore: 88, tier: "high" as const },
      { partner: "Cognizant", baseScore: 85, tier: "high" as const },
    ];

    return selectedAccounts
      .slice(0, 6)
      .map((accountId, idx) => {
        const account = allAccounts.find((acc) => acc.id === accountId);
        if (!account) return null;

        // Shuffle partners and adjust scores slightly for variety
        const shuffledPartners = shuffleArray(partners).map((p, i) => ({
          ...p,
          score: p.baseScore - i * 2 + Math.floor(Math.random() * 3) - 1,
        }));

        return {
          id: `match-${idx + 1}`,
          accountName: account.name,
          dealValue: account.dealValue,
          stage: account.stage,
          matches: shuffledPartners,
        };
      })
      .filter(Boolean) as Array<{
      id: string;
      accountName: string;
      dealValue: string;
      stage: string;
      matches: Array<{ partner: string; score: number; tier: "high" }>;
    }>;
  };

  const handleExecuteMatch = () => {
    // Generate match results once when executing
    const results = generateMatchResults();
    setMatchResults(results);
    setShowAccountSelection(false);
    setShowMatchResults(true);
  };

  return (
    <div className="space-y-8">
      {/* Narrative Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-orange-500/10 to-orange-600/10 border border-orange-500/20 rounded-full">
          <SparklesIcon className="w-6 h-6 text-orange-400" />
          <span className="text-4xl font-bold text-orange-400">
            The Trust Moment
          </span>
        </div>
        <h2 className="text-2xl font-semibold text-white">
          Narrowed by Trust, Not Just Overlap
        </h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Hyvara analyzes 4 trust dimensions to surface the most viable
          partners.
          <br />
          From 12 partners to 3 high-confidence matches.
        </p>
      </div>

      {/* Trust Filtering Visualization */}
      <Card className="bg-gradient-to-br from-orange-500/5 to-orange-600/5 border-orange-500/20 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">
              Trust-Based Filtering
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-400">
              4 dimensions analyzed across all partners
            </p>
          </div>
          <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
            3 High-Confidence Matches
          </Badge>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-800/90 border border-slate-700 rounded-lg p-4">
            <ShieldCheckIcon className="w-5 h-5 text-orange-500 mb-2" />
            <div className="text-xs text-slate-300 mb-1">Account Strength</div>
            <div className="text-sm font-medium text-white">
              Verified overlap
            </div>
          </div>
          <div className="bg-slate-800/90 border border-slate-700 rounded-lg p-4">
            <AwardIcon className="w-5 h-5 text-orange-500 mb-2" />
            <div className="text-xs text-slate-300 mb-1">
              Partner Reputation
            </div>
            <div className="text-sm font-medium text-white">
              Tier & track record
            </div>
          </div>
          <div className="bg-slate-800/90 border border-slate-700 rounded-lg p-4">
            <TrendingUpIcon className="w-5 h-5 text-orange-500 mb-2" />
            <div className="text-xs text-slate-300 mb-1">Engagement Depth</div>
            <div className="text-sm font-medium text-white">
              Response & delivery
            </div>
          </div>
          <div className="bg-slate-800/90 border border-slate-700 rounded-lg p-4">
            <ShieldCheckIcon className="w-5 h-5 text-orange-500 mb-2" />
            <div className="text-xs text-slate-300 mb-1">Verification</div>
            <div className="text-sm font-medium text-white">
              Artifact-backed
            </div>
          </div>
        </div>
      </Card>

      {/* Filtered Partner List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <SparklesIcon className="w-5 h-5 text-orange-400" />
            <h3 className="text-lg font-semibold text-white">
              Co-Sell Partners
            </h3>
          </div>
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
              className={
                showFavoritesOnly
                  ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0 hover:from-orange-600 hover:to-orange-700"
                  : "bg-slate-800 border-slate-700 text-white hover:bg-slate-700 hover:border-slate-600"
              }
            >
              <StarIcon
                className={`w-4 h-4 mr-2 ${showFavoritesOnly ? "fill-current" : ""}`}
              />
              My Favorites
              {showFavoritesOnly && (
                <Badge className="ml-2 bg-white/20 text-white border-0">
                  {trustFilteredPartners.filter((p) => p.isFavorite).length}
                </Badge>
              )}
            </Button>
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2 text-slate-400">
                <span className="text-slate-500">Partners:</span>
                <span className="font-semibold text-white">
                  {displayedPartners.length}
                </span>
              </div>
              <div className="flex items-center gap-2 text-slate-400">
                <span className="text-slate-500">Overlaps:</span>
                <span className="font-semibold text-orange-400">25</span>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {displayedPartners.map((partner, index) => (
            <Card
              key={partner.id}
              className={`bg-slate-900/50 border-orange-500/30 p-5 hover:border-orange-500/50 transition-all cursor-pointer ${
                index === 0 &&
                !showFavoritesOnly &&
                !previewPartner &&
                sentRequests.size === 0
                  ? "animate-pulse-glow"
                  : ""
              }`}
              onClick={() => setPreviewPartner(partner.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500/20 to-orange-600/20 border border-orange-500/30 flex items-center justify-center relative">
                    <span className="text-xl font-bold text-orange-400">
                      {partner.company.charAt(0)}
                    </span>
                    {partner.isFavorite && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
                        <StarIcon className="w-3 h-3 text-white fill-current" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-lg font-semibold text-white">
                        {partner.company}
                      </h4>
                      {index === 0 && !showFavoritesOnly && (
                        <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0 text-xs">
                          Best Fit
                        </Badge>
                      )}
                      {partner.mutualPreference && (
                        <Badge
                          variant="outline"
                          className="border-orange-500/50 text-orange-400 bg-orange-500/10 text-xs"
                        >
                          Mutual Preference
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <button
                        className="flex items-center gap-1.5 text-orange-400 hover:text-orange-300 transition-colors group"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewPartner(partner.id);
                        }}
                      >
                        <EyeIcon className="w-4 h-4" />
                        <span className="font-medium group-hover:underline">
                          View {partner.overlaps} shared accounts
                        </span>
                      </button>
                      <span className="text-slate-600">•</span>
                      <span className="text-green-400">Customer match</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-xs text-slate-400 mb-1">
                      Hyvara Score™
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-green-400">
                        {partner.trustScore}
                      </span>
                      <span className="text-sm text-green-400">• High</span>
                    </div>
                  </div>
                  {sentRequests.has(partner.id) ? (
                    <Button
                      variant="outline"
                      className="bg-[#00D5FF] !text-black border-0 font-semibold cursor-default hover:bg-[#00D5FF] hover:!text-black"
                      disabled
                    >
                      <CheckCircleIcon className="w-4 h-4 mr-2 text-black" />
                      Request Sent
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      className="bg-gradient-to-r from-orange-500 to-orange-600 text-black font-semibold border-0 hover:from-orange-600 hover:to-orange-700"
                      onClick={(e) => {
                        e.stopPropagation();
                        setRequestIntroPartner(partner.id);
                        setIntroMessage(
                          `Hi ${partner.name},\n\nI noticed we both work with ${accountName} and have ${partner.overlaps} shared accounts in common. I'd love to explore how we can collaborate to deliver more value to our mutual customers.\n\nLooking forward to connecting!\n\nBest,\nSarah`
                        );
                      }}
                    >
                      Request Intro →
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Partner Preview Dialog */}
      <Dialog
        open={!!previewPartner}
        onOpenChange={(open) => !open && setPreviewPartner(null)}
      >
        <DialogContent className="bg-slate-900 border-orange-500/30 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-orange-500/20 to-orange-600/20 border border-orange-500/30 flex items-center justify-center">
                  <span className="text-xl font-bold text-orange-400">
                    {selectedPartner?.company.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    {selectedPartner?.company}
                    {selectedPartner?.isFavorite && (
                      <StarIcon className="w-5 h-5 text-orange-400 fill-current" />
                    )}
                  </div>
                  <div className="text-sm font-normal text-slate-400 mt-1">
                    {selectedPartner?.sharedAccounts.length} shared accounts
                  </div>
                </div>
              </div>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-4">
            {/* Trust Score */}
            <div className="flex items-center justify-between p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
              <div>
                <div className="text-sm text-slate-400 mb-1">Hyvara Score™</div>
                <div className="flex items-center gap-2">
                  <span className="text-3xl font-bold text-green-400">
                    {selectedPartner?.trustScore}
                  </span>
                  <span className="text-lg text-green-400">• High Trust</span>
                </div>
              </div>
              {selectedPartner?.mutualPreference && (
                <Badge
                  variant="outline"
                  className="border-orange-500/50 text-orange-400 bg-orange-500/10"
                >
                  Mutual Preference
                </Badge>
              )}
            </div>

            {/* Shared Accounts Preview */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <BuildingIcon className="w-5 h-5 text-orange-400" />
                <h3 className="text-lg font-semibold text-white">
                  Shared Accounts
                </h3>
                <Badge className="bg-orange-500/20 text-orange-400 border-0">
                  {selectedPartner?.sharedAccounts.length}
                </Badge>
              </div>
              <div className="relative">
                <div className="space-y-2 max-h-96 overflow-y-auto pr-2">
                  {selectedPartner?.sharedAccounts.map((account, idx) => (
                    <div
                      key={idx}
                      className={`p-3 bg-slate-800/50 border border-slate-700 rounded-lg transition-all ${
                        idx < 2 ? "hover:border-orange-500/30" : ""
                      } ${idx >= 2 ? "blur-[1px] opacity-80" : ""}`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="font-medium text-white">
                            {account.name}
                          </div>
                          <div className="flex items-center gap-3 mt-1 text-sm text-slate-400">
                            <span>{account.dealSize}</span>
                            <span className="text-slate-600">•</span>
                            <span>{account.stage}</span>
                          </div>
                        </div>
                        <Badge
                          variant="outline"
                          className={
                            account.status === "Active"
                              ? "border-green-500/50 text-green-400 bg-green-500/10"
                              : "border-blue-500/50 text-blue-400 bg-blue-500/10"
                          }
                        >
                          {account.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Blur Overlay with Teaser */}
                {selectedPartner &&
                  selectedPartner.sharedAccounts.length > 2 && (
                    <div className="absolute bottom-0 left-0 right-0 h-56 bg-gradient-to-t from-slate-900 via-slate-900/98 to-transparent pointer-events-none flex items-end justify-center pb-8">
                      <div className="text-center space-y-3">
                        <div className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500">
                          +{selectedPartner.sharedAccounts.length - 2} more
                          accounts
                        </div>
                        <div className="text-base text-slate-300 font-medium">
                          Request an intro to unlock full details
                        </div>
                        <div className="text-sm text-slate-500">
                          See all {selectedPartner.sharedAccounts.length} shared
                          opportunities
                        </div>
                      </div>
                    </div>
                  )}
              </div>
            </div>

            {/* Key Highlights */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <SparklesIcon className="w-5 h-5 text-orange-400" />
                <h3 className="text-lg font-semibold text-white">
                  Why This Partner
                </h3>
              </div>
              <div className="space-y-2">
                {selectedPartner?.highlights
                  .slice(0, 4)
                  .map((highlight, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-sm text-slate-300"
                    >
                      <span className="text-orange-400 mt-0.5">•</span>
                      <span>{highlight}</span>
                    </div>
                  ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex gap-3 pt-4 border-t border-slate-700">
              <Button
                className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-black font-semibold border-0 hover:from-orange-600 hover:to-orange-700"
                onClick={() => {
                  setPreviewPartner(null);
                  setRequestIntroPartner(selectedPartner?.id || null);
                  setIntroMessage(
                    `Hi ${selectedPartner?.name},\n\nI noticed we both work with ${accountName} and have ${selectedPartner?.overlaps} shared accounts in common. I'd love to explore how we can collaborate to deliver more value to our mutual customers.\n\nLooking forward to connecting!\n\nBest,\nSarah`
                  );
                }}
              >
                Request Intro →
              </Button>
              <Button
                variant="outline"
                className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700"
                onClick={() => setPreviewPartner(null)}
              >
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Request Intro Dialog - Match.com Style */}
      <Dialog
        open={!!requestIntroPartner}
        onOpenChange={(open) => !open && setRequestIntroPartner(null)}
      >
        <DialogContent className="bg-slate-900 border-orange-500/30 text-white max-w-2xl">
          {!requestSent ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl font-bold text-white flex items-center gap-3">
                  <MessageSquareIcon className="w-6 h-6 text-orange-400" />
                  Request Introduction
                </DialogTitle>
                <p className="text-sm text-slate-400 mt-2">
                  Send a warm intro to {requestedPartner?.name} at{" "}
                  {requestedPartner?.company}
                </p>
              </DialogHeader>

              <div className="space-y-6 mt-4">
                {/* Your Profile Preview */}
                <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-lg">
                  <div className="flex items-start gap-4">
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="w-16 h-16 rounded-lg object-cover"
                    />

                    <div className="flex-1">
                      <h4 className="font-semibold text-white">
                        {currentUser.name}
                      </h4>
                      <p className="text-sm text-slate-400">
                        {currentUser.title} at {currentUser.company}
                      </p>
                      <p className="text-sm text-slate-300 mt-2">
                        {currentUser.bio}
                      </p>
                      <div className="flex flex-wrap gap-2 mt-3">
                        {currentUser.sharedInterests.map((interest, idx) => (
                          <Badge
                            key={idx}
                            variant="outline"
                            className="border-orange-500/50 text-orange-400 bg-orange-500/10 text-xs"
                          >
                            {interest}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Personal Message */}
                <div>
                  <label className="text-sm font-medium text-white mb-2 block">
                    Personal Message
                  </label>
                  <Textarea
                    value={introMessage}
                    onChange={(e) => setIntroMessage(e.target.value)}
                    placeholder="Write a warm introduction..."
                    className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500 min-h-[120px]"
                  />

                  <p className="text-xs text-slate-500 mt-2">
                    Tip: Mention shared accounts or mutual interests to make a
                    great first impression
                  </p>
                </div>

                {/* Include Options */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="include-profile"
                      checked={includeProfile}
                      onCheckedChange={(checked) =>
                        setIncludeProfile(checked as boolean)
                      }
                      className="border-slate-600 data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500"
                    />

                    <label
                      htmlFor="include-profile"
                      className="text-sm text-slate-300 flex items-center gap-2 cursor-pointer"
                    >
                      <UserIcon className="w-4 h-4 text-slate-400" />
                      Include my profile and bio
                    </label>
                  </div>
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id="include-calendar"
                      checked={includeCalendar}
                      onCheckedChange={(checked) =>
                        setIncludeCalendar(checked as boolean)
                      }
                      className="border-slate-600 data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500"
                    />

                    <label
                      htmlFor="include-calendar"
                      className="text-sm text-slate-300 flex items-center gap-2 cursor-pointer"
                    >
                      <CalendarIcon className="w-4 h-4 text-slate-400" />
                      Include calendar link for easy scheduling
                    </label>
                  </div>
                </div>

                {/* Notification Preferences */}
                <div>
                  <label className="text-sm font-medium text-white mb-3 block">
                    Notify Partner Via
                  </label>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Checkbox
                        id="notify-email"
                        checked={notifyViaEmail}
                        onCheckedChange={(checked) =>
                          setNotifyViaEmail(checked as boolean)
                        }
                        className="border-slate-600 data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500"
                      />

                      <label
                        htmlFor="notify-email"
                        className="text-sm text-slate-300 flex items-center gap-2 cursor-pointer"
                      >
                        <MailIcon className="w-4 h-4 text-slate-400" />
                        Email notification
                      </label>
                    </div>
                    <div className="flex items-center gap-3">
                      <Checkbox
                        id="notify-sms"
                        checked={notifyViaSMS}
                        onCheckedChange={(checked) =>
                          setNotifyViaSMS(checked as boolean)
                        }
                        className="border-slate-600 data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500"
                      />

                      <label
                        htmlFor="notify-sms"
                        className="text-sm text-slate-300 flex items-center gap-2 cursor-pointer"
                      >
                        <SmartphoneIcon className="w-4 h-4 text-slate-400" />
                        SMS notification (if available)
                      </label>
                    </div>
                    <div className="flex items-center gap-3 opacity-100">
                      <Checkbox
                        id="notify-chat"
                        checked={true}
                        disabled
                        className="border-slate-600 data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500"
                      />

                      <label
                        htmlFor="notify-chat"
                        className="text-sm text-slate-300 flex items-center gap-2"
                      >
                        <MessageSquareIcon className="w-4 h-4 text-slate-400" />
                        In-app message (always included)
                      </label>
                    </div>
                  </div>
                </div>

                {/* What Happens Next */}
                <div className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-lg">
                  <h4 className="text-sm font-semibold text-orange-400 mb-2">
                    What happens next?
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    <li>
                      • {requestedPartner?.name} receives your intro request via
                      their preferred channels
                    </li>
                    <li>
                      • They can view your profile, shared accounts, and trust
                      score
                    </li>
                    <li>
                      • Once accepted, you'll both unlock secure in-app chat and
                      full account details
                    </li>
                    <li>
                      • You'll be notified when they respond (typically within
                      24 hours)
                    </li>
                  </ul>
                </div>

                {/* CTA */}
                <div className="flex gap-3 pt-4 border-t border-slate-700">
                  <Button
                    className="flex-1 bg-gradient-to-r from-orange-500 to-orange-600 text-black font-semibold border-0 hover:from-orange-600 hover:to-orange-700"
                    onClick={handleSendRequest}
                    disabled={!introMessage.trim()}
                  >
                    <MessageSquareIcon className="w-4 h-4 mr-2" />
                    Send Introduction Request
                  </Button>
                  <Button
                    variant="outline"
                    className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700"
                    onClick={() => setRequestIntroPartner(null)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="py-12 text-center space-y-6">
              <div className="flex justify-center">
                <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                  <CheckCircleIcon className="w-10 h-10 text-white" />
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white">Request Sent!</h3>
                <p className="text-slate-400">
                  {requestedPartner?.name} at {requestedPartner?.company} has
                  been notified
                </p>
              </div>
              <div className="p-4 bg-slate-800/50 border border-slate-700 rounded-lg max-w-md mx-auto">
                <p className="text-sm text-slate-300">
                  We'll notify you when they respond. Most partners reply within
                  24 hours.
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Account Selection Panel - Two Column Layout */}
      {showAccountSelection && (
        <Card className="mt-8 bg-gradient-to-br from-slate-900 via-slate-900 to-orange-950/20 border-2 border-orange-500/30 shadow-2xl shadow-orange-500/10 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="p-6 space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                    <BuildingIcon className="w-5 h-5 text-orange-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Select your accounts for co-selling matching
                    </h3>
                    <p className="text-sm text-slate-400">
                      Choose which accounts to activate for partner matching
                    </p>
                  </div>
                </div>
              </div>
              <Badge className="bg-orange-500/10 text-orange-400 border-orange-500/20">
                {selectedAccounts.length} of {allAccounts.length} selected
              </Badge>
            </div>

            {/* Search and Filter Bar */}
            <div className="flex items-center gap-3">
              <div className="relative flex-1">
                <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <Input
                  placeholder="Search accounts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-slate-800/50 border-slate-700 text-white placeholder:text-slate-500 focus:border-orange-500/50"
                />
              </div>
              <div className="relative">
                <Button
                  variant="outline"
                  onClick={() => setShowFilterMenu(!showFilterMenu)}
                  className="bg-orange-100 dark:bg-orange-100 border-orange-200 dark:border-orange-200 !text-black hover:bg-orange-200 dark:hover:bg-orange-200"
                >
                  <FilterIcon className="w-4 h-4 mr-2 text-black" />
                  {selectedIndustry || "All Industries"}
                  <ChevronDownIcon className="w-4 h-4 ml-2 text-black" />
                </Button>
                {showFilterMenu && (
                  <Card className="absolute top-full mt-2 right-0 w-48 bg-slate-800 border-slate-700 shadow-xl z-10">
                    <div className="p-2 space-y-1">
                      <button
                        onClick={() => {
                          setSelectedIndustry(null);
                          setShowFilterMenu(false);
                        }}
                        className={cn(
                          "w-full text-left px-3 py-2 rounded text-sm transition-colors",
                          !selectedIndustry
                            ? "bg-orange-500/10 text-orange-400"
                            : "text-slate-300 hover:bg-slate-700"
                        )}
                      >
                        All Industries
                      </button>
                      <button
                        onClick={() => {
                          setSelectedIndustry("Retail");
                          setShowFilterMenu(false);
                        }}
                        className={cn(
                          "w-full text-left px-3 py-2 rounded text-sm transition-colors",
                          selectedIndustry === "Retail"
                            ? "bg-orange-500/10 text-orange-400"
                            : "text-slate-300 hover:bg-slate-700"
                        )}
                      >
                        Retail
                      </button>
                      <button
                        onClick={() => {
                          setSelectedIndustry("Healthcare");
                          setShowFilterMenu(false);
                        }}
                        className={cn(
                          "w-full text-left px-3 py-2 rounded text-sm transition-colors",
                          selectedIndustry === "Healthcare"
                            ? "bg-orange-500/10 text-orange-400"
                            : "text-slate-300 hover:bg-slate-700"
                        )}
                      >
                        Healthcare
                      </button>
                    </div>
                  </Card>
                )}
              </div>
              <Button
                variant="outline"
                onClick={toggleAllFiltered}
                className="bg-orange-100 dark:bg-orange-100 border-orange-200 dark:border-orange-200 !text-black hover:bg-orange-200 dark:hover:bg-orange-200"
              >
                {filteredAccounts.every((acc) =>
                  selectedAccounts.includes(acc.id)
                )
                  ? "Deselect"
                  : "Select"}{" "}
                All
              </Button>
            </div>

            {/* Two Column Account List */}
            <div className="grid grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-2">
              {filteredAccounts.map((account) => {
                const isSelected = selectedAccounts.includes(account.id);
                return (
                  <div
                    key={account.id}
                    onClick={() => toggleAccount(account.id)}
                    className={cn(
                      "flex items-center gap-3 p-3 rounded-lg border transition-all cursor-pointer",
                      isSelected
                        ? "bg-orange-500/5 border-orange-500/30 hover:bg-orange-500/10"
                        : "bg-slate-800/30 border-slate-700 hover:bg-slate-800/50"
                    )}
                  >
                    <Checkbox
                      checked={isSelected}
                      onCheckedChange={() => toggleAccount(account.id)}
                      className="border-slate-600 data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500 flex-shrink-0"
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-white text-sm truncate">
                          {account.name}
                        </span>
                        <Badge
                          variant="outline"
                          className="text-xs border-slate-600 text-slate-400 flex-shrink-0"
                        >
                          {account.industry}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span>{account.dealValue}</span>
                        <span>•</span>
                        <span>{account.stage}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action Button */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <p className="text-sm text-slate-400">
                {selectedAccounts.length === 0 &&
                  "Select at least one account to continue"}
                {selectedAccounts.length === 1 && "1 account selected"}
                {selectedAccounts.length > 1 &&
                  `${selectedAccounts.length} accounts selected`}
              </p>
              <Button
                disabled={selectedAccounts.length === 0}
                onClick={handleExecuteMatch}
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-semibold px-6"
              >
                <SparklesIcon className="w-4 h-4 mr-2" />
                Execute Match
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Match Results Dialog with Freemium Upsell */}
      <Dialog open={showMatchResults} onOpenChange={setShowMatchResults}>
        <DialogContent className="bg-slate-900 border-orange-500/30 text-white max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-white flex items-center gap-3">
              <SparklesIcon className="w-6 h-6 text-orange-400" />
              Match Results
            </DialogTitle>
            <p className="text-sm text-slate-400 mt-2">
              Showing top 3 matches for each account • {selectedAccounts.length}{" "}
              accounts analyzed
            </p>
          </DialogHeader>

          <div className="space-y-4 mt-4">
            {/* First 3 accounts - visible */}
            {matchResults.slice(0, 3).map((result, idx) => (
              <Card
                key={result.id}
                className="bg-slate-800/50 border-slate-700 p-4"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-lg font-semibold text-white">
                      {result.accountName}
                    </h4>
                    <div className="flex items-center gap-3 text-sm text-slate-400 mt-1">
                      <span>{result.dealValue}</span>
                      <span>•</span>
                      <span>{result.stage}</span>
                    </div>
                  </div>
                  <Badge className="bg-orange-500/10 text-orange-400 border-orange-500/20">
                    {result.matches.length} matches
                  </Badge>
                </div>
                <div className="space-y-2">
                  {result.matches.map((match, matchIdx) => (
                    <div
                      key={matchIdx}
                      className="flex items-center justify-between p-3 bg-slate-900/50 border border-slate-700 rounded-lg"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500/20 to-orange-600/20 border border-orange-500/30 flex items-center justify-center">
                          <span className="text-sm font-bold text-orange-400">
                            {match.partner.charAt(0)}
                          </span>
                        </div>
                        <span className="font-medium text-white">
                          {match.partner}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <HyvaraTrustBadge
                          tier={match.tier}
                          score={match.score}
                          size="sm"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}

            {/* Remaining accounts - blurred with upsell */}
            {selectedAccounts.length > 3 && (
              <div className="relative">
                <div className="space-y-4 blur-sm opacity-60 pointer-events-none">
                  {matchResults.slice(3, 6).map((result, idx) => (
                    <Card
                      key={result.id}
                      className="bg-slate-800/50 border-slate-700 p-4"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="text-lg font-semibold text-white">
                            {result.accountName}
                          </h4>
                          <div className="flex items-center gap-3 text-sm text-slate-400 mt-1">
                            <span>{result.dealValue}</span>
                            <span>•</span>
                            <span>{result.stage}</span>
                          </div>
                        </div>
                        <Badge className="bg-orange-500/10 text-orange-400 border-orange-500/20">
                          {result.matches.length} matches
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        {result.matches.map((match, matchIdx) => (
                          <div
                            key={matchIdx}
                            className="flex items-center justify-between p-3 bg-slate-900/50 border border-slate-700 rounded-lg"
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500/20 to-orange-600/20 border border-orange-500/30 flex items-center justify-center">
                                <span className="text-sm font-bold text-orange-400">
                                  {match.partner.charAt(0)}
                                </span>
                              </div>
                              <span className="font-medium text-white">
                                {match.partner}
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              <HyvaraTrustBadge
                                tier={match.tier}
                                score={match.score}
                                size="sm"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </Card>
                  ))}
                </div>

                {/* Upsell Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-slate-900 via-slate-900/95 to-transparent">
                  <div className="text-center space-y-4 p-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/30 rounded-full">
                      <StarIcon className="w-5 h-5 text-amber-400 fill-current" />
                      <span className="text-sm font-semibold text-amber-400">
                        Hyvara Trust Gold
                      </span>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-3xl font-bold text-white">
                        +{selectedAccounts.length - 3} More Accounts
                      </h3>
                      <p className="text-lg text-slate-300">
                        Unlock matches for all {selectedAccounts.length}{" "}
                        accounts
                      </p>
                    </div>
                    <div className="space-y-3 pt-4">
                      <Button
                        onClick={() => setShowUpsellDialog(true)}
                        className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 !text-white font-semibold px-8 py-6 text-lg"
                      >
                        <StarIcon className="w-5 h-5 mr-2 fill-current text-white" />
                        Upgrade to Gold
                      </Button>
                      <p className="text-sm text-slate-400">
                        Unlimited accounts • Advanced analytics • Priority
                        support
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-700 mt-6">
            <Button
              variant="outline"
              onClick={() => setShowMatchResults(false)}
              className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700"
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Pricing Tiers Dialog - After Sending Request */}
      <Dialog open={showPricingTiers} onOpenChange={setShowPricingTiers}>
        <DialogContent className="bg-slate-900 border-orange-500/30 text-white max-w-4xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CheckCircleIcon className="w-6 h-6 text-green-400" />
                Request Sent Successfully!
              </div>
              <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30 text-lg px-4 py-2">
                {freeRequestsRemaining} free requests left
              </Badge>
            </DialogTitle>
            <p className="text-sm text-slate-400 mt-2">
              Unlock unlimited introductions and advanced features with a
              premium plan
            </p>
          </DialogHeader>

          <div className="space-y-6 mt-4">
            {/* Pricing Tiers */}
            <div className="grid grid-cols-3 gap-4">
              {/* Silver Tier */}
              <Card className="bg-slate-800/50 border-slate-600 p-6 hover:border-slate-500 transition-all">
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-700/50 border border-slate-600 rounded-full">
                    <div className="w-3 h-3 rounded-full bg-slate-400" />
                    <span className="text-sm font-semibold text-slate-300">
                      Silver
                    </span>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-white">$49</div>
                    <div className="text-sm text-slate-400 mt-1">
                      per user/month
                    </div>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-300 text-left">
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span>
                        <strong className="text-white">
                          25 intro requests
                        </strong>
                        /month
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span>Up to 50 accounts</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span>Basic trust analytics</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span>Email support</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XIcon className="w-4 h-4 text-slate-600 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-600">Priority matching</span>
                    </li>
                  </ul>
                  <Button
                    variant="outline"
                    className="w-full bg-slate-700 border-slate-600 text-white hover:bg-slate-600"
                    onClick={() => setShowPricingTiers(false)}
                  >
                    Select Silver
                  </Button>
                </div>
              </Card>

              {/* Gold Tier - Recommended */}
              <Card className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-amber-500/10 dark:to-orange-500/10 border-2 border-amber-500/40 p-6 relative shadow-xl shadow-amber-500/20">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0 px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-amber-500/20 border border-amber-500/40 rounded-full">
                    <div className="w-3 h-3 rounded-full bg-amber-500" />
                    <span className="text-sm font-semibold text-amber-950 dark:text-amber-400">
                      Gold
                    </span>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-slate-950 dark:text-white">
                      $99
                    </div>
                    <div className="text-sm text-slate-800 dark:text-slate-400 mt-1">
                      per user/month
                    </div>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-950 dark:text-slate-300 text-left">
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-amber-800 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-950 dark:text-slate-300">
                        <strong className="text-slate-950 dark:text-white">
                          100 intro requests
                        </strong>
                        /month
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-amber-800 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-950 dark:text-slate-300">
                        Unlimited accounts
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-amber-800 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-950 dark:text-slate-300">
                        Advanced trust analytics
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-amber-800 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-950 dark:text-slate-300">
                        Priority support
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-amber-800 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-950 dark:text-slate-300">
                        Priority matching
                      </span>
                    </li>
                  </ul>
                  <Button
                    className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold"
                    onClick={() => setShowPricingTiers(false)}
                  >
                    <StarIcon className="w-4 h-4 mr-2 fill-current" />
                    Select Gold
                  </Button>
                </div>
              </Card>

              {/* Platinum Tier */}
              <Card className="bg-gradient-to-br from-purple-500/10 to-indigo-500/10 border-2 border-purple-500/40 p-6 hover:border-purple-500/60 transition-all">
                <div className="text-center space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-purple-500/20 border border-purple-500/40 rounded-full">
                    <div className="w-3 h-3 rounded-full bg-purple-400" />
                    <span className="text-sm font-semibold text-purple-900 dark:text-purple-400">
                      Platinum
                    </span>
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-slate-900 dark:text-white">
                      $199
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      per user/month
                    </div>
                  </div>
                  <ul className="space-y-3 text-sm text-slate-900 dark:text-white text-left">
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-purple-600 dark:text-purple-400 mt-0.5 flex-shrink-0" />
                      <span>
                        <strong>Unlimited requests</strong>
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-purple-600 dark:text-purple-400 mt-0.5 flex-shrink-0" />
                      <span>Unlimited accounts</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-purple-600 dark:text-purple-400 mt-0.5 flex-shrink-0" />
                      <span>Advanced trust analytics</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-purple-600 dark:text-purple-400 mt-0.5 flex-shrink-0" />
                      <span>24/7 priority support</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-purple-600 dark:text-purple-400 mt-0.5 flex-shrink-0" />
                      <span>White-glove onboarding</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-purple-600 dark:text-purple-400 mt-0.5 flex-shrink-0" />
                      <span>Custom integrations</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-purple-600 dark:text-purple-400 mt-0.5 flex-shrink-0" />
                      <span>Dedicated account manager</span>
                    </li>
                  </ul>
                  <Button
                    variant="outline"
                    className="w-full bg-purple-500/20 border-purple-500/40 text-purple-900 dark:text-purple-300 hover:bg-purple-500/30 hover:text-slate-900 dark:hover:text-white font-semibold"
                    onClick={() => setShowPricingTiers(false)}
                  >
                    Select Platinum
                  </Button>
                </div>
              </Card>
            </div>

            {/* Match.com Style Message */}
            <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
              <div className="flex items-start gap-3">
                <SparklesIcon className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-blue-400">
                    Just like Match.com - Find Your Perfect Partner Match
                  </h4>
                  <p className="text-xs text-slate-300">
                    Free tier gives you a taste of Hyvara's matching power.
                    Upgrade to unlock unlimited connections, advanced analytics,
                    and priority access to the best partners for your accounts.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="flex gap-3 pt-4 border-t border-slate-700">
              <Button
                variant="outline"
                onClick={() => setShowPricingTiers(false)}
                className="flex-1 bg-slate-800 border-slate-700 text-white hover:bg-slate-700"
              >
                Continue with Free ({freeRequestsRemaining} requests left)
              </Button>
              <Button
                className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-semibold"
                onClick={() => setShowPricingTiers(false)}
              >
                <StarIcon className="w-4 h-4 mr-2 fill-current" />
                Upgrade Now
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Upsell Dialog */}
      <Dialog open={showUpsellDialog} onOpenChange={setShowUpsellDialog}>
        <DialogContent className="bg-slate-900 border-amber-500/30 text-white max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-white flex items-center gap-3">
              <StarIcon className="w-6 h-6 text-amber-400 fill-current" />
              Upgrade to Hyvara Trust Gold
            </DialogTitle>
            <p className="text-sm text-slate-400 mt-2">
              Unlock unlimited account matching and advanced features
            </p>
          </DialogHeader>

          <div className="space-y-6 mt-4">
            {/* Pricing */}
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-slate-800/50 border-slate-700 p-6">
                <div className="text-center space-y-3">
                  <Badge
                    variant="outline"
                    className="border-slate-600 text-slate-400"
                  >
                    Current Plan
                  </Badge>
                  <div>
                    <div className="text-3xl font-bold text-white">Free</div>
                    <div className="text-sm text-slate-400 mt-1">
                      3 accounts max
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-slate-400 text-left">
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span>3 account matches</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span>Basic trust scores</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <XIcon className="w-4 h-4 text-slate-600 mt-0.5 flex-shrink-0" />
                      <span className="text-slate-600">Advanced analytics</span>
                    </li>
                  </ul>
                </div>
              </Card>

              <Card className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 border-2 border-amber-500/30 p-6 relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0">
                    Recommended
                  </Badge>
                </div>
                <div className="text-center space-y-3">
                  <Badge className="bg-amber-500/20 text-amber-400 border-amber-500/30">
                    Gold Plan
                  </Badge>
                  <div>
                    <div className="text-3xl font-bold text-white">$99</div>
                    <div className="text-sm text-slate-400 mt-1">
                      per user/month
                    </div>
                  </div>
                  <ul className="space-y-2 text-sm text-white text-left">
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                      <span>Unlimited accounts</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                      <span>Advanced trust analytics</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                      <span>Priority support</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircleIcon className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                      <span>Custom integrations</span>
                    </li>
                  </ul>
                </div>
              </Card>
            </div>

            {/* CTA */}
            <div className="flex gap-3 pt-4 border-t border-slate-700">
              <Button
                className="flex-1 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 !text-white font-semibold py-6 text-lg"
                onClick={() => {
                  setShowUpsellDialog(false);
                  setShowMatchResults(false);
                }}
              >
                <StarIcon className="w-5 h-5 mr-2 fill-current text-white" />
                Upgrade Now
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowUpsellDialog(false)}
                className="bg-slate-800 border-slate-700 text-white hover:bg-slate-700"
              >
                Maybe Later
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Value Statement */}
      <Card className="bg-slate-900/90 border-orange-500/30 p-6">
        <div className="flex items-start gap-3">
          <SparklesIcon className="w-5 h-5 text-orange-500 mt-0.5" />
          <div className="space-y-2">
            <h4 className="font-semibold text-white">What Changed</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                • From 12 partners to 3 high-confidence matches in seconds
              </li>
              <li>• Trust explanations show why each partner is viable</li>
              <li>• Profile differentiation highlights unique strengths</li>
              <li>• MSA status and certifications surfaced automatically</li>
              <li>
                • AE can make confident decision without hours of research
              </li>
              <li>
                • Favorite partners filter helps AEs prioritize trusted
                relationships
              </li>
              <li>
                • Mutual preference signals show when partners also prefer
                working with you
              </li>
              <li>
                •{" "}
                <span className="text-orange-400 font-medium">
                  Account selection gives AEs granular control over matching
                  scope
                </span>
              </li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
