import {
  MessageSquareIcon,
  CalendarIcon,
  UsersIcon,
  SparklesIcon,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export function HyvaraDemoStepConnection() {
  const messages = [
    {
      sender: "Sarah Chen",
      avatar: "https://github.com/kdrnp.png",
      message:
        "Hi Marcus! Excited to connect on GlobalRetail Corp. They're looking for AEM expertise for a major digital transformation.",
      time: "2 min ago",
      isCurrentUser: true,
    },
    {
      sender: "Marcus Rodriguez",
      avatar: "https://github.com/yusufhilmi.png",
      message:
        "Thanks Sarah! We've worked with similar retail accounts. I'd love to learn more about their specific needs and timeline.",
      time: "Just now",
      isCurrentUser: false,
    },
  ];

  const assignedAccounts = [
    {
      name: "GlobalRetail Corp",
      role: "Primary Lead",
      status: "active" as const,
      value: "$2.5M",
    },
  ];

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
          Secure Communication, Clear Ownership
        </h2>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto">
          Match established. Partners can now communicate securely and
          coordinate on shared accounts.
          <br />
          No spreadsheets. No "who owns this?" confusion.
        </p>
      </div>

      {/* Match Established Banner */}
      <Card className="bg-gradient-to-r from-green-500/10 to-green-600/10 border-green-500/20 p-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-r from-green-500 to-green-600 flex items-center justify-center">
            <SparklesIcon className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">
              Match Established!
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-200">
              Sarah Chen (Adobe) and Marcus Rodriguez (Accenture) are now
              connected
            </p>
          </div>
          <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
            Active
          </Badge>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Secure Messaging */}
        <Card className="bg-slate-900/50 border-slate-800">
          <div className="p-4 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquareIcon className="w-4 h-4 text-slate-400" />
              <h3 className="font-semibold text-white">Secure Chat</h3>
            </div>
            <Badge
              variant="outline"
              className="border-green-500/30 text-green-400 bg-green-500/5 text-xs"
            >
              In-App
            </Badge>
          </div>

          <div className="p-4 space-y-4 h-[300px] overflow-y-auto">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-3 ${msg.isCurrentUser ? "flex-row-reverse" : ""}`}
              >
                <Avatar className="w-8 h-8">
                  <AvatarImage src={msg.avatar} alt={msg.sender} />
                  <AvatarFallback>{msg.sender[0]}</AvatarFallback>
                </Avatar>
                <div
                  className={`flex-1 ${msg.isCurrentUser ? "text-right" : ""}`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-medium text-slate-400">
                      {msg.sender}
                    </span>
                    <span className="text-xs text-slate-500">{msg.time}</span>
                  </div>
                  <div
                    className={`inline-block px-3 py-2 rounded-lg text-sm ${
                      msg.isCurrentUser
                        ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white"
                        : "bg-slate-800 text-slate-300"
                    }`}
                  >
                    {msg.message}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-slate-800">
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Type a message..."
                className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder:text-slate-500"
                disabled
              />
              <Button
                size="sm"
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700"
                disabled
              >
                Send
              </Button>
            </div>
          </div>
        </Card>

        {/* Meeting & Account Assignment */}
        <div className="space-y-4">
          {/* Meeting Request */}
          <Card className="bg-slate-900/50 border-slate-800 p-4">
            <div className="flex items-center gap-2 mb-3">
              <CalendarIcon className="w-4 h-4 text-slate-400" />
              <h3 className="font-semibold text-white">Meeting Scheduled</h3>
            </div>
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-3 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-300">Discovery Call</span>
                <Badge
                  variant="outline"
                  className="border-green-500/30 text-green-400 bg-green-500/5 text-xs"
                >
                  Confirmed
                </Badge>
              </div>
              <div className="text-xs text-slate-500">
                Tomorrow, 2:00 PM EST
              </div>
              <div className="text-xs text-slate-400">
                Discuss GlobalRetail Corp AEM requirements and timeline
              </div>
            </div>
          </Card>

          {/* Account Assignment */}
          <Card className="bg-slate-900/50 border-slate-800 p-4">
            <div className="flex items-center gap-2 mb-3">
              <UsersIcon className="w-4 h-4 text-slate-400" />
              <h3 className="font-semibold text-white">Account Assignments</h3>
            </div>
            <div className="space-y-2">
              {assignedAccounts.map((account, index) => (
                <div
                  key={index}
                  className="bg-slate-800/50 border border-slate-700 rounded-lg p-3"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-white">
                      {account.name}
                    </span>
                    <Badge
                      variant="outline"
                      className="border-slate-700 text-slate-400 text-xs"
                    >
                      {account.value}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <Badge className="bg-gradient-to-r from-orange-500 to-orange-600 text-white border-0 text-xs">
                      {account.role}
                    </Badge>
                    <Badge
                      variant="outline"
                      className="border-green-500/30 text-green-400 bg-green-500/5 text-xs"
                    >
                      {account.status}
                    </Badge>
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
            Secure Messaging
          </h4>
          <p className="text-xs text-slate-400">
            In-app chat for quick coordination without leaving Hyvara
          </p>
        </Card>

        <Card className="bg-slate-900/30 border-slate-800 p-4">
          <CalendarIcon className="w-5 h-5 text-orange-400 mb-2" />
          <h4 className="font-semibold text-white mb-1 text-sm">
            Meeting Requests
          </h4>
          <p className="text-xs text-slate-400">
            Simple scheduling without email back-and-forth
          </p>
        </Card>

        <Card className="bg-slate-900/30 border-slate-800 p-4">
          <UsersIcon className="w-5 h-5 text-orange-400 mb-2" />
          <h4 className="font-semibold text-white mb-1 text-sm">
            Clear Ownership
          </h4>
          <p className="text-xs text-slate-400">
            Account roles defined: Primary Lead, Co-Sell, Advisory
          </p>
        </Card>
      </div>

      {/* Value Statement */}
      <Card className="bg-gradient-to-br from-green-500/5 to-green-600/5 border-green-500/20 p-6">
        <div className="flex items-start gap-3">
          <SparklesIcon className="w-5 h-5 text-green-600 dark:text-green-500 mt-0.5" />
          <div className="space-y-2">
            <h4 className="font-semibold text-slate-900 dark:text-white">
              What This Enables
            </h4>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-300">
              <li>• Reduced friction - start collaborating immediately</li>
              <li>• Clear ownership - no "who owns this account?" confusion</li>
              <li>• No spreadsheets - coordination state lives in Hyvara</li>
              <li>
                • Stickiness without replacement - complements Slack/Email,
                doesn't replace
              </li>
              <li>• Privacy-first - only matched partners can communicate</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
}
