import { 
  MessageSquare, 
  Users, 
  TrendingUp, 
  AlertCircle,
  ArrowUpRight,
  Clock
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function Home() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, here's what's happening today.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Download Report</Button>
          <Button>View Live Analytics</Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: "Total Conversations", value: "1,284", change: "+12%", icon: MessageSquare, color: "text-blue-500" },
          { title: "Active Customers", value: "842", change: "+5%", icon: Users, color: "text-purple-500" },
          { title: "Response Rate", value: "98.5%", change: "+1.2%", icon: TrendingUp, color: "text-green-500" },
          { title: "Pending Tickets", value: "14", change: "-2", icon: AlertCircle, color: "text-orange-500" },
        ].map((stat, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon size={16} className={stat.color} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className={stat.change.startsWith('+') ? "text-green-500" : "text-red-500"}>
                  {stat.change}
                </span> from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="col-span-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {[
                { user: "Alice Smith", action: "started a new conversation", time: "2m ago", icon: MessageSquare, bg: "bg-blue-500/10 text-blue-500" },
                { user: "Bob Jones", action: "completed a purchase", time: "15m ago", icon: TrendingUp, bg: "bg-green-500/10 text-green-500" },
                { user: "System", action: "flagged a high priority ticket", time: "1h ago", icon: AlertCircle, bg: "bg-red-500/10 text-red-500" },
              ].map((activity, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${activity.bg}`}>
                    <activity.icon size={18} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">
                      <span className="font-bold">{activity.user}</span> {activity.action}
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock size={12} /> {activity.time}
                    </p>
                  </div>
                  <Button variant="ghost" size="icon">
                    <ArrowUpRight size={16} />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start" variant="outline">
              <MessageSquare className="mr-2 h-4 w-4" /> New Broadcast
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Users className="mr-2 h-4 w-4" /> Add Customer
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <AlertCircle className="mr-2 h-4 w-4" /> Create Ticket
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
