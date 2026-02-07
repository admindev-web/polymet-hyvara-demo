import {
  SparklesIcon,
  TrendingUpIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  UsersIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

interface BrandRequest {
  brand: string;
  brandAE: string;
  avatar: string;
  reason: string;
  status: "new" | "accepted" | "pending";
  role: "Primary Lead" | "Co-Sell" | "Advisory";
  nextStep?: string;
}

interface CustomerInbound {
  customer: string;
  requests: BrandRequest[];
  momentum: "high" | "medium" | "low";
}

const inboundRequests: CustomerInbound[] = [
  {
    customer: "Nike",
    momentum: "high",
    requests: [
      {
        brand: "Adobe",
        brandAE: "Sarah Chen",
        avatar: "https://github.com/kdrnp.png",
        reason: "AEM Commerce expansion - needs implementation partner",
        status: "new",
        role: "Primary Lead",
        nextStep: "Discovery call",
      },
      {
        brand: "Microsoft",
        brandAE: "Tom Mitchell",
        avatar: "https://github.com/yusufhilmi.png",
        reason: "Azure migration for digital commerce platform",
        status: "accepted",
        role: "Co-Sell",
        nextStep: "Technical scoping",
      },
    ],
  },
  {
    customer: "JPMorgan Chase",
    momentum: "high",
    requests: [
      {
        brand: "Microsoft",
        brandAE: "Tom Mitchell",
        avatar: "https://github.com/yusufhilmi.png",
        reason: "Financial services cloud implementation",
        status: "accepted",
        role: "Primary Lead",
        nextStep: "Joint call Friday",
      },
    ],
  },
  {
    customer: "Walmart",
    momentum: "medium",
    requests: [
      {
        brand: "Adobe",
        brandAE: "Sarah Chen",
        avatar: "https://github.com/kdrnp.png",
        reason: "Exploring co-sell on retail analytics",
        status: "pending",
        role: "Co-Sell",
      },
      {
        brand: "ServiceNow",
        brandAE: "Lisa Park",
        avatar: "https://github.com/shoaibux1.png",
        reason: "ITSM expansion - partner expertise needed",
        status: "new",
        role: "Primary Lead",
        nextStep: "Intro call",
      },
      {
        brand: "Microsoft",
        brandAE: "Tom Mitchell",
        avatar: "https://github.com/yusufhilmi.png",
        reason: "Monitoring for Azure opportunities",
        status: "pending",
        role: "Advisory",
      },
    ],
  },
  {
    customer: "Boeing",
    momentum: "medium",
    requests: [
      {
        brand: "Microsoft",
        brandAE: "Tom Mitchell",
        avatar: "https://github.com/yusufhilmi.png",
        reason: "Enterprise architecture review",
        status: "accepted",
        role: "Primary Lead",
        nextStep: "Technical review",
      },
      {
        brand: "ServiceNow",
        brandAE: "Lisa Park",
        avatar: "https://github.com/shoaibux1.png",
        reason: "Manufacturing operations platform",
        status: "new",
        role: "Co-Sell",
      },
    ],
  },
];

const upcomingMeetings = [
  {
    title: "Nike Discovery Call",
    customer: "Nike",
    brand: "Adobe",
    brandAE: "Sarah Chen",
    time: "Tomorrow, 2:00 PM",
    type: "Discovery",
  },
  {
    title: "JPMorgan Chase Joint Call",
    customer: "JPMorgan Chase",
    brand: "Microsoft",
    brandAE: "Tom Mitchell",
    time: "Friday, 10:00 AM",
    type: "Technical Review",
  },
  {
    title: "Boeing Technical Review",
    customer: "Boeing",
    brand: "Microsoft",
    brandAE: "Tom Mitchell",
    time: "Next Tuesday, 3:00 PM",
    type: "Technical Review",
  },
];

export function HyvaraPartnerConnectionStep() {
  const totalRequests = inboundRequests.reduce(
    (sum, customer) => sum + customer.requests.length,
    0
  );
  const newRequests = inboundRequests.reduce(
    (sum, customer) =>
      sum + customer.requests.filter((r) => r.status === "new").length,
    0
  );
  const activeCustomers = inboundRequests.length;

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
          Multiple brands are pulling you into active accounts you already own
        </h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          {totalRequests} inbound requests across {activeCustomers} customers
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="bg-slate-900/50 border-slate-800 p-6 text-center">
          <div className="text-3xl font-bold text-white mb-1">
            {activeCustomers}
          </div>
          <div className="text-sm text-slate-400">Customers in Motion</div>
        </Card>
        <Card className="bg-slate-900/50 border-slate-800 p-6 text-center">
          <div className="text-3xl font-bold text-white mb-1">
            {totalRequests}
          </div>
          <div className="text-sm text-slate-400">Brand Requests</div>
        </Card>
        <Card className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 border-orange-500/20 p-6 text-center">
          <div className="text-3xl font-bold text-orange-400 mb-1">
            {newRequests}
          </div>
          <div className="text-sm text-slate-400">New Requests</div>
        </Card>
      </div>

      {/* Inbound Requests by Customer */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-white">
            Inbound Brand Requests
          </h3>
          <Badge
            variant="outline"
            className="border-slate-700 text-slate-400"
          >
            Grouped by Customer
          </Badge>
        </div>

        {inboundRequests.map((customer, index) => (
          <Card
            key={index}
            className={`border transition-all ${
              customer.momentum === "high"
                ? "bg-gradient-to-r from-green-500/5 to-green-600/5 border-green-500/20"
                : "bg-slate-900/50 border-slate-800"
            }`}
          >
            <div className="p-6">
              {/* Customer Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <h4 className="text-xl font-semibold text-white">
                    {customer.customer}
                  </h4>
                  <Badge
                    className={`${
                      customer.momentum === "high"
                        ? "bg-green-500/20 text-green-400 border-green-500/30"
                        : "bg-slate-700 text-slate-300 border-slate-600"
                    }`}
                  >
                    {customer.requests.length} brand
                    {customer.requests.length > 1 ? "s" : ""} reaching out
                  </Badge>
                </div>
                {customer.momentum === "high" && (
                  <div className="flex items-center gap-2 text-green-400">
                    <TrendingUpIcon className="w-5 h-5" />
                    <span className="text-sm font-medium">High momentum</span>
                  </div>
                )}
              </div>

              {/* Brand Requests */}
              <div className="space-y-3">
                {customer.requests.map((request, requestIndex) => (
                  <div
                    key={requestIndex}
                    className={`p-4 rounded-lg border transition-all ${
                      request.status === "new"
                        ? "bg-gradient-to-r from-orange-500/10 to-orange-600/10 border-orange-500/30"
                        : request.status === "accepted"
                        ? "bg-slate-800/50 border-green-500/30"
                        : "bg-slate-800/30 border-slate-700"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage
                          src={request.avatar}
                          alt={request.brandAE}
                        />
                        <AvatarFallback>{request.brandAE[0]}</AvatarFallback>
                      </Avatar>

                      <div className="flex-1 min-w-0">
                        {/* Brand AE Info */}
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-base font-semibold text-white">
                            {request.brandAE}
                          </span>
                          <Badge
                            variant="outline"
                            className="border-slate-700 text-slate-400 text-xs"
                          >
                            {request.brand}
                          </Badge>
                          {request.status === "new" && (
                            <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0 text-xs">
                              New
                            </Badge>
                          )}
                          {request.status === "accepted" && (
                            <Badge className="bg-green-500/20 text-green-400 border-green-500/30 text-xs">
                              <CheckCircleIcon className="w-3 h-3 mr-1" />
                              Accepted
                            </Badge>
                          )}
                          {request.status === "pending" && (
                            <Badge className="bg-slate-700 text-slate-400 border-slate-600 text-xs">
                              <ClockIcon className="w-3 h-3 mr-1" />
                              Pending
                            </Badge>
                          )}
                        </div>

                        {/* Reason */}
                        <p className="text-sm text-slate-300 mb-3">
                          {request.reason}
                        </p>

                        {/* Role & Next Step */}
                        <div className="flex items-center gap-3">
                          <Badge
                            className={`text-xs ${
                              request.role === "Primary Lead"
                                ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0"
                                : request.role === "Co-Sell"
                                ? "bg-blue-500/20 text-blue-400 border-blue-500/30"
                                : "bg-slate-700 text-slate-300 border-slate-600"
                            }`}
                          >
                            You are {request.role}
                          </Badge>
                          {request.nextStep && (
                            <span className="text-xs text-slate-400">
                              Next: {request.nextStep}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Action Button */}
                      {request.status === "new" && (
                        <Button
                          size="sm"
                          className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
                        >
                          Accept
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Upcoming Meetings */}
      <Card className="bg-slate-900/50 border-slate-800">
        <div className="p-4 border-b border-slate-800 flex items-center gap-2">
          <CalendarIcon className="w-4 h-4 text-slate-400" />
          <h3 className="font-semibold text-white">Upcoming Meetings</h3>
          <Badge
            variant="outline"
            className="border-slate-700 text-slate-400 text-xs ml-auto"
          >
            Multi-Brand Coordination
          </Badge>
        </div>
        <div className="p-4 space-y-3">
          {upcomingMeetings.map((meeting, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-3 bg-slate-800/50 border border-slate-700 rounded-lg"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-white">
                    {meeting.title}
                  </span>
                  <Badge
                    variant="outline"
                    className="border-slate-700 text-slate-400 text-xs"
                  >
                    {meeting.brand}
                  </Badge>
                </div>
                <div className="flex items-center gap-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <CalendarIcon className="w-3 h-3" />
                    {meeting.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <UsersIcon className="w-3 h-3" />
                    {meeting.brandAE} + You
                  </span>
                  <Badge className="bg-slate-700 text-slate-300 border-0 text-xs">
                    {meeting.type}
                  </Badge>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Bottom Message */}
      <Card className="bg-gradient-to-br from-green-500/5 to-green-600/5 border-green-500/20 p-6">
        <div className="flex items-start gap-3">
          <SparklesIcon className="w-5 h-5 text-green-400 mt-0.5" />
          <div>
            <h4 className="font-semibold text-white mb-2">
              Inbound momentum around your existing relationships
            </h4>
            <p className="text-sm text-slate-300">
              Brands are coordinating through Hyvara — you focus on moving the
              right accounts forward.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
