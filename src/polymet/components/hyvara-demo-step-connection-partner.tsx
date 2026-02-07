import {
  MessageSquareIcon,
  CalendarIcon,
  UsersIcon,
  SparklesIcon,
  CheckCircleIcon,
  BellIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

interface InboundMessage {
  sender: string;
  brand: string;
  avatar: string;
  message: string;
  time: string;
  account: string;
  unread?: boolean;
}

const inboundMessages: InboundMessage[] = [
  {
    sender: "Sarah Chen",
    brand: "Adobe",
    avatar: "https://github.com/kdrnp.png",
    message: "Hi! Nike is looking for AEM expertise for their digital commerce expansion. Would love to connect.",
    time: "5 min ago",
    account: "Nike",
    unread: true,
  },
  {
    sender: "Tom Mitchell",
    brand: "Microsoft",
    avatar: "https://github.com/yusufhilmi.png",
    message: "JPMorgan Chase needs Azure migration support. Saw your financial services experience - perfect fit.",
    time: "1 hour ago",
    account: "JPMorgan Chase",
    unread: true,
  },
  {
    sender: "Lisa Park",
    brand: "ServiceNow",
    avatar: "https://github.com/shoaibux1.png",
    message: "Walmart is expanding their ITSM implementation. Can we schedule a call this week?",
    time: "3 hours ago",
    account: "Walmart",
  },
];

const accountAssignments = [
  {
    account: "Nike",
    brand: "Adobe",
    role: "Primary Lead",
    status: "active" as const,
    brandAE: "Sarah Chen",
  },
  {
    account: "JPMorgan Chase",
    brand: "Microsoft",
    role: "Primary Lead",
    status: "active" as const,
    brandAE: "Tom Mitchell",
  },
  {
    account: "Walmart",
    brand: "ServiceNow",
    role: "Co-Sell",
    status: "pending" as const,
    brandAE: "Lisa Park",
  },
];

const upcomingMeetings = [
  {
    title: "Nike Discovery Call",
    brand: "Adobe",
    time: "Tomorrow, 2:00 PM",
    attendees: ["Sarah Chen", "You"],
  },
  {
    title: "JPMorgan Chase Technical Review",
    brand: "Microsoft",
    time: "Friday, 10:00 AM",
    attendees: ["Tom Mitchell", "You"],
  },
];

export function HyvaraDemoStepConnectionPartner() {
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
          Brands Are Reaching Out
        </h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Multiple Brand AEs want to work with you. Coordinate across brands without context switching.
          <br />
          All your conversations and assignments in one place.
        </p>
      </div>

      {/* Notification Banner */}
      <Card className="bg-gradient-to-r from-orange-500/10 to-orange-600/10 border-orange-500/20 p-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-orange-500 to-orange-600 flex items-center justify-center">
            <BellIcon className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-base font-semibold text-white mb-1">
              3 New Match Requests
            </h3>
            <p className="text-sm text-slate-300">
              Brand AEs from Adobe, Microsoft, and ServiceNow want to connect on high-value accounts
            </p>
          </div>
          <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0">
            2 Unread
          </Badge>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Inbound Messages */}
        <Card className="bg-slate-900/50 border-slate-800">
          <div className="p-4 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquareIcon className="w-4 h-4 text-slate-400" />
              <h3 className="font-semibold text-white">Inbound Requests</h3>
            </div>
            <Badge
              variant="outline"
              className="border-orange-500/30 text-orange-400 bg-orange-500/5 text-xs"
            >
              Multi-Brand
            </Badge>
          </div>

          <div className="p-4 space-y-3 max-h-[400px] overflow-y-auto">
            {inboundMessages.map((msg, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg border transition-all ${
                  msg.unread
                    ? "bg-slate-800/80 border-orange-500/30"
                    : "bg-slate-800/40 border-slate-700"
                }`}
              >
                <div className="flex gap-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={msg.avatar} alt={msg.sender} />
                    <AvatarFallback>{msg.sender[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-white">
                          {msg.sender}
                        </span>
                        <Badge
                          variant="outline"
                          className="border-slate-700 text-slate-400 text-xs"
                        >
                          {msg.brand}
                        </Badge>
                      </div>
                      <span className="text-xs text-slate-500">{msg.time}</span>
                    </div>
                    <p className="text-sm text-slate-300 mb-2">{msg.message}</p>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-slate-700 text-slate-300 border-0 text-xs">
                        {msg.account}
                      </Badge>
                      {msg.unread && (
                        <Badge className="bg-orange-500/20 text-orange-400 border-orange-500/30 text-xs">
                          New
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-slate-800">
            <Button
              size="sm"
              className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
            >
              View All Messages
            </Button>
          </div>
        </Card>

        {/* Meetings & Assignments */}
        <div className="space-y-4">
          {/* Upcoming Meetings */}
          <Card className="bg-slate-900/50 border-slate-800 p-4">
            <div className="flex items-center gap-2 mb-3">
              <CalendarIcon className="w-4 h-4 text-slate-400" />
              <h3 className="font-semibold text-white">Upcoming Meetings</h3>
            </div>
            <div className="space-y-2">
              {upcomingMeetings.map((meeting, index) => (
                <div
                  key={index}
                  className="bg-slate-800/50 border border-slate-700 rounded-lg p-3 space-y-2"
                >
                  <div className="flex items-center justify-between">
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
                  <div className="text-xs text-slate-400">{meeting.time}</div>
                  <div className="flex items-center gap-1">
                    <UsersIcon className="w-3 h-3 text-slate-500" />
                    <span className="text-xs text-slate-500">
                      {meeting.attendees.join(", ")}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Account Assignments */}
          <Card className="bg-slate-900/50 border-slate-800 p-4">
            <div className="flex items-center gap-2 mb-3">
              <UsersIcon className="w-4 h-4 text-slate-400" />
              <h3 className="font-semibold text-white">Your Assignments</h3>
            </div>
            <div className="space-y-2">
              {accountAssignments.map((assignment, index) => (
                <div
                  key={index}
                  className="bg-slate-800/50 border border-slate-700 rounded-lg p-3 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-white">
                      {assignment.account}
                    </span>
                    <Badge
                      variant="outline"
                      className="border-slate-700 text-slate-400 text-xs"
                    >
                      {assignment.brand}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0 text-xs">
                      {assignment.role}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        assignment.status === "active"
                          ? "border-green-500/30 text-green-400 bg-green-500/5"
                          : "border-yellow-500/30 text-yellow-400 bg-yellow-500/5"
                      }`}
                    >
                      {assignment.status === "active" ? (
                        <span className="flex items-center gap-1">
                          <CheckCircleIcon className="w-3 h-3" />
                          Active
                        </span>
                      ) : (
                        "Pending"
                      )}
                    </Badge>
                  </div>
                  <div className="text-xs text-slate-500">
                    Brand AE: {assignment.brandAE}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Connection Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-slate-900/30 border-slate-800 p-4">
          <MessageSquareIcon className="w-5 h-5 text-orange-400 mb-2" />
          <h4 className="font-semibold text-white mb-1 text-sm">
            Multi-Brand Inbox
          </h4>
          <p className="text-xs text-slate-400">
            All Brand AE conversations in one place - no context switching
          </p>
        </Card>

        <Card className="bg-slate-900/30 border-slate-800 p-4">
          <CalendarIcon className="w-5 h-5 text-orange-400 mb-2" />
          <h4 className="font-semibold text-white mb-1 text-sm">
            Unified Calendar
          </h4>
          <p className="text-xs text-slate-400">
            See all brand meetings and coordination in one view
          </p>
        </Card>

        <Card className="bg-slate-900/30 border-slate-800 p-4">
          <UsersIcon className="w-5 h-5 text-orange-400 mb-2" />
          <h4 className="font-semibold text-white mb-1 text-sm">
            Clear Ownership
          </h4>
          <p className="text-xs text-slate-400">
            Track your role across all accounts: Primary Lead, Co-Sell, Advisory
          </p>
        </Card>
      </div>

      {/* Value Statement */}
      <Card className="bg-gradient-to-br from-green-500/5 to-green-600/5 border-green-500/20 p-6">
        <div className="flex items-start gap-3">
          <SparklesIcon className="w-5 h-5 text-green-400 mt-0.5" />
          <div className="space-y-2">
            <h4 className="font-semibold text-white">
              What This Enables for Partner AEs
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>• Multi-brand coordination without switching tools</li>
              <li>• Clear visibility into all active Brand AE relationships</li>
              <li>• Prioritize responses based on account readiness</li>
              <li>• Track assignments and ownership across your portfolio</li>
              <li>• Start collaborating immediately - no setup friction</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
