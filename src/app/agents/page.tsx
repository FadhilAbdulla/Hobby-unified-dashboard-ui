"use client";

import { 
  Bot, 
  Plus, 
  GitBranch, 
  Play, 
  MoreHorizontal,
  Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function AgentsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">AI Agents & Flows</h1>
        <Button>
          <Plus size={18} className="mr-2" />
          New Agent
        </Button>
      </div>

      <Tabs defaultValue="agents" className="w-full">
        <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
          <TabsTrigger 
            value="agents" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2"
          >
            Agents
          </TabsTrigger>
          <TabsTrigger 
            value="flows" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2"
          >
            Flows
          </TabsTrigger>
        </TabsList>

        <TabsContent value="agents" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Support Bot", role: "Customer Service", status: "active", color: "text-blue-500", bg: "bg-blue-500/20" },
              { name: "Sales Assistant", role: "Lead Qualification", status: "active", color: "text-purple-500", bg: "bg-purple-500/20" },
              { name: "Onboarding AI", role: "User Education", status: "paused", color: "text-orange-500", bg: "bg-orange-500/20" },
            ].map((agent, i) => (
              <Card key={i}>
                <CardHeader className="flex flex-row items-start justify-between pb-2">
                  <div className={`w-12 h-12 rounded-lg ${agent.bg} flex items-center justify-center ${agent.color}`}>
                    <Bot size={24} />
                  </div>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal size={18} />
                  </Button>
                </CardHeader>
                <CardContent>
                  <CardTitle className="text-lg">{agent.name}</CardTitle>
                  <CardDescription className="mb-4">{agent.role}</CardDescription>
                  
                  <div className="flex items-center justify-between pt-4 border-t">
                    <Badge variant={agent.status === 'active' ? 'default' : 'secondary'} className={agent.status === 'active' ? 'bg-green-500 hover:bg-green-600' : ''}>
                      {agent.status}
                    </Badge>
                    <Button variant="outline" size="sm">Configure</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="flows" className="mt-6">
          <div className="flex flex-col gap-6">
            <Card className="min-h-[400px] flex flex-col relative overflow-hidden">
              <div className="absolute inset-0 opacity-5 pointer-events-none" 
                   style={{ 
                     backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', 
                     backgroundSize: '20px 20px' 
                   }} 
              />
              
              <div className="flex justify-between items-center p-6 relative z-10 border-b bg-card/50 backdrop-blur">
                <h3 className="font-bold flex items-center gap-2">
                  <GitBranch size={18} />
                  Welcome Flow
                </h3>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Play size={14} className="mr-2" /> Test Flow
                  </Button>
                  <Button size="sm">Save Changes</Button>
                </div>
              </div>

              {/* Visual Flow Builder Placeholder */}
              <div className="flex-1 flex items-center justify-center relative z-10 p-6">
                <div className="flex flex-col items-center gap-8">
                  <div className="p-4 rounded-lg bg-card border shadow-lg w-64 text-center">
                    <div className="flex justify-center mb-2 text-green-500"><Zap size={20} /></div>
                    <p className="font-bold text-sm">Trigger: New Message</p>
                    <p className="text-xs text-muted-foreground">Source: WhatsApp</p>
                  </div>
                  
                  <div className="h-8 w-[2px] bg-border"></div>
                  
                  <div className="p-4 rounded-lg bg-card border shadow-lg w-64 text-center">
                    <div className="flex justify-center mb-2 text-blue-500"><Bot size={20} /></div>
                    <p className="font-bold text-sm">Action: AI Response</p>
                    <p className="text-xs text-muted-foreground">Model: GPT-4o</p>
                  </div>

                  <div className="h-8 w-[2px] bg-border"></div>

                  <div className="flex gap-8">
                    <div className="flex flex-col items-center">
                       <div className="h-8 w-[2px] bg-border absolute -mt-8 rotate-45 origin-top"></div>
                       <div className="p-4 rounded-lg bg-card border shadow-lg w-48 text-center mt-4">
                          <p className="font-bold text-sm">If: Intent = Sales</p>
                          <p className="text-xs text-muted-foreground">Assign to Sales Team</p>
                       </div>
                    </div>
                    <div className="flex flex-col items-center">
                       <div className="h-8 w-[2px] bg-border absolute -mt-8 -rotate-45 origin-top"></div>
                       <div className="p-4 rounded-lg bg-card border shadow-lg w-48 text-center mt-4">
                          <p className="font-bold text-sm">If: Intent = Support</p>
                          <p className="text-xs text-muted-foreground">Create Ticket</p>
                       </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
