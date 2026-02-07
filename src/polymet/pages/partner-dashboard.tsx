import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BuildingIcon,
  SearchIcon,
  FilterIcon,
  TrendingUpIcon,
  UsersIcon,
  PackageIcon,
  ZapIcon,
  ChevronDownIcon,
  ExternalLinkIcon,
  AlertCircleIcon,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { HyvaraTrustBadge } from "@/polymet/components/hyvara-trust-badge";
import { HyvaraLogo } from "@/polymet/components/hyvara-logo";

interface BrandMapping {
  brandName: string;
  brandAE: string;
  brandAEInitials: string;
  trustScore: number;
  trustTier: "high" | "medium" | "low";
  dealStage?: string;
}

interface PartnerAccount {
  id: string;
  accountName: string;
  relationshipType: "Customer" | "Prospect";
  industry: string;
  region: string;
  employeeCount: string;
  brandMappings: BrandMapping[];
  partnerCapabilities: {
    delivery: boolean;
    presales: boolean;
    expansion: boolean;
  };
  revenueOpportunity?: string;
  lastActivity?: string;
}

const mockAccounts: PartnerAccount[] = [
  {
    id: "1",
    accountName: "GlobalRetail Corp",
    relationshipType: "Customer",
    industry: "Retail",
    region: "North America",
    employeeCount: "5,000+",
    brandMappings: [
      {
        brandName: "Adobe",
        brandAE: "Sarah Mitchell",
        brandAEInitials: "SM",
        trustScore: 87,
        trustTier: "high",
        dealStage: "Discovery",
      },
      {
        brandName: "Microsoft",
        brandAE: "James Wilson",
        brandAEInitials: "JW",
        trustScore: 72,
        trustTier: "medium",
        dealStage: "Qualification",
      },
    ],
    partnerCapabilities: {
      delivery: true,
      presales: true,
      expansion: true,
    },
    revenueOpportunity: "$450K",
    lastActivity: "2 days ago",
  },
  {
    id: "2",
    accountName: "TechVentures Inc",
    relationshipType: "Prospect",
    industry: "Technology",
    region: "North America",
    employeeCount: "1,000-5,000",
    brandMappings: [
      {
        brandName: "ServiceNow",
        brandAE: "Emily Rodriguez",
        brandAEInitials: "ER",
        trustScore: 91,
        trustTier: "high",
        dealStage: "Proposal",
      },
    ],
    partnerCapabilities: {
      delivery: true,
      presales: true,
      expansion: false,
    },
    revenueOpportunity: "$280K",
    lastActivity: "5 hours ago",
  },
  {
    id: "3",
    accountName: "FinanceHub Solutions",
    relationshipType: "Customer",
    industry: "Financial Services",
    region: "North America",
    employeeCount: "10,000+",
    brandMappings: [
      {
        brandName: "Adobe",
        brandAE: "Michael Chen",
        brandAEInitials: "MC",
        trustScore: 78,
        trustTier: "medium",
        dealStage: "Expansion",
      },
      {
        brandName: "ServiceNow",
        brandAE: "Lisa Park",
        brandAEInitials: "LP",
        trustScore: 85,
        trustTier: "high",
        dealStage: "Discovery",
      },
      {
        brandName: "Microsoft",
        brandAE: "David Kumar",
        brandAEInitials: "DK",
        trustScore: 68,
        trustTier: "medium",
      },
    ],
    partnerCapabilities: {
      delivery: true,
      presales: true,
      expansion: true,
    },
    revenueOpportunity: "$720K",
    lastActivity: "1 day ago",
  },
  {
    id: "4",
    accountName: "HealthCare Dynamics",
    relationshipType: "Prospect",
    industry: "Healthcare",
    region: "North America",
    employeeCount: "5,000+",
    brandMappings: [
      {
        brandName: "Microsoft",
        brandAE: "Rachel Green",
        brandAEInitials: "RG",
        trustScore: 82,
        trustTier: "high",
        dealStage: "Discovery",
      },
    ],
    partnerCapabilities: {
      delivery: true,
      presales: false,
      expansion: false,
    },
    revenueOpportunity: "$320K",
    lastActivity: "3 days ago",
  },
  {
    id: "5",
    accountName: "Manufacturing Pro Ltd",
    relationshipType: "Customer",
    industry: "Manufacturing",
    region: "North America",
    employeeCount: "1,000-5,000",
    brandMappings: [
      {
        brandName: "Adobe",
        brandAE: "Tom Anderson",
        brandAEInitials: "TA",
        trustScore: 75,
        trustTier: "medium",
      },
    ],
    partnerCapabilities: {
      delivery: true,
      presales: true,
      expansion: true,
    },
    revenueOpportunity: "$180K",
    lastActivity: "1 week ago",
  },
];

export function PartnerDashboard() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState<string>("all");

  const filteredAccounts = mockAccounts.filter((account) => {
    const matchesSearch = account.accountName
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesFilter =
      filterType === "all" || account.relationshipType.toLowerCase() === filterType;
    return matchesSearch && matchesFilter;
  });

  const stats = {
    totalAccounts: mockAccounts.length,
    customers: mockAccounts.filter((a) => a.relationshipType === "Customer").length,
    prospects: mockAccounts.filter((a) => a.relationshipType === "Prospect").length,
    totalOpportunity: "$1.95M",
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="max-w-[1600px] mx-auto px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <HyvaraLogo variant="full" size="lg" theme="dark" />
              <div className="h-6 w-px bg-border" />
              <div>
                <h1 className="text-xl font-bold text-foreground">Partner Dashboard</h1>
                <p className="text-xs text-muted-foreground">Command Center</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/demo/partner">
                <Button variant="outline" size="sm" className="border-border">
                  Back to Demo
                </Button>
              </Link>
              <Button variant="outline" size="sm" className="border-border">
                <FilterIcon className="w-4 h-4 mr-2" />
                Filters
              </Button>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-semibold text-sm shadow-lg">
                RC
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-[1600px] mx-auto px-8 py-8 space-y-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-card border border-border rounded-xl p-6 space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Total Accounts</p>
              <BuildingIcon className="w-4 h-4 text-muted-foreground" />
            </div>
            <p className="text-3xl font-bold text-foreground">{stats.totalAccounts}</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Customers</p>
              <UsersIcon className="w-4 h-4 text-muted-foreground" />
            </div>
            <p className="text-3xl font-bold text-foreground">{stats.customers}</p>
          </div>
          <div className="bg-card border border-border rounded-xl p-6 space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Prospects</p>
              <TrendingUpIcon className="w-4 h-4 text-muted-foreground" />
            </div>
            <p className="text-3xl font-bold text-foreground">{stats.prospects}</p>
          </div>
          <div className="bg-card border border-orange-500/30 rounded-xl p-6 space-y-2 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent pointer-events-none" />
            <div className="relative flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Pipeline Value</p>
              <ZapIcon className="w-4 h-4 text-orange-400" />
            </div>
            <p className="relative text-3xl font-bold text-foreground">{stats.totalOpportunity}</p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search accounts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-card border-border"
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-[180px] bg-card border-border">
              <SelectValue placeholder="Filter by type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Accounts</SelectItem>
              <SelectItem value="customer">Customers</SelectItem>
              <SelectItem value="prospect">Prospects</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Accounts Table */}
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-muted/30 border-b border-border text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            <div className="col-span-3">Account</div>
            <div className="col-span-1">Type</div>
            <div className="col-span-4">Brand Mappings</div>
            <div className="col-span-2">Capabilities</div>
            <div className="col-span-2 text-right">Opportunity</div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-border">
            {filteredAccounts.map((account) => (
              <div
                key={account.id}
                className="grid grid-cols-12 gap-4 px-6 py-5 hover:bg-muted/20 transition-colors group"
              >
                {/* Account Info */}
                <div className="col-span-3 space-y-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground group-hover:text-orange-400 transition-colors">
                      {account.accountName}
                    </h3>
                    <ExternalLinkIcon className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {account.industry} • {account.region}
                  </p>
                  <p className="text-xs text-muted-foreground">{account.employeeCount} employees</p>
                </div>

                {/* Relationship Type */}
                <div className="col-span-1 flex items-start pt-1">
                  <Badge
                    variant={account.relationshipType === "Customer" ? "default" : "outline"}
                    className={
                      account.relationshipType === "Customer"
                        ? "bg-orange-500/20 text-orange-400 border-orange-500/30"
                        : "border-border text-muted-foreground"
                    }
                  >
                    {account.relationshipType}
                  </Badge>
                </div>

                {/* Brand Mappings */}
                <div className="col-span-4 space-y-2">
                  {account.brandMappings.map((mapping, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-2 bg-popover border border-border rounded-lg hover:border-orange-500/30 transition-colors"
                    >
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-semibold text-xs shadow-md flex-shrink-0">
                          {mapping.brandAEInitials}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-foreground truncate">
                            {mapping.brandAE}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {mapping.brandName}
                            {mapping.dealStage && ` • ${mapping.dealStage}`}
                          </p>
                        </div>
                      </div>
                      <HyvaraTrustBadge
                        tier={mapping.trustTier}
                        score={mapping.trustScore}
                        size="sm"
                        showLabel={false}
                      />
                    </div>
                  ))}
                  {account.brandMappings.length > 1 && (
                    <div className="flex items-center gap-1 text-xs text-orange-400 pt-1">
                      <AlertCircleIcon className="w-3 h-3" />
                      <span className="font-medium">
                        {account.brandMappings.length} parallel opportunities
                      </span>
                    </div>
                  )}
                </div>

                {/* Partner Capabilities */}
                <div className="col-span-2 flex items-start pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {account.partnerCapabilities.delivery && (
                      <Badge
                        variant="outline"
                        className="border-orange-500/30 text-orange-400 bg-orange-500/10 text-xs"
                      >
                        <PackageIcon className="w-3 h-3 mr-1" />
                        Delivery
                      </Badge>
                    )}
                    {account.partnerCapabilities.presales && (
                      <Badge
                        variant="outline"
                        className="border-orange-500/30 text-orange-400 bg-orange-500/10 text-xs"
                      >
                        <UsersIcon className="w-3 h-3 mr-1" />
                        Presales
                      </Badge>
                    )}
                    {account.partnerCapabilities.expansion && (
                      <Badge
                        variant="outline"
                        className="border-orange-500/30 text-orange-400 bg-orange-500/10 text-xs"
                      >
                        <TrendingUpIcon className="w-3 h-3 mr-1" />
                        Expansion
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Opportunity Value */}
                <div className="col-span-2 flex flex-col items-end justify-start pt-1 space-y-1">
                  {account.revenueOpportunity && (
                    <p className="text-lg font-bold text-foreground">
                      {account.revenueOpportunity}
                    </p>
                  )}
                  {account.lastActivity && (
                    <p className="text-xs text-muted-foreground">{account.lastActivity}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Insight Banner */}
        <div className="bg-gradient-to-r from-orange-500/10 via-orange-500/5 to-transparent border border-orange-500/30 rounded-xl p-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center">
              <ZapIcon className="w-5 h-5 text-orange-400" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-foreground">
                Hidden Leverage Discovered
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                You have <span className="text-orange-400 font-semibold">3 accounts</span> with
                multiple brand overlaps. Each brand represents a parallel, non-competing sales
                motion you can activate simultaneously. This is your unfair advantage.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}