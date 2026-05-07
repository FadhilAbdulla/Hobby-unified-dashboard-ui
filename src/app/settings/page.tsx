"use client";

import { 
  MessageSquare, 
  Mail, 
  Bot, 
  CheckCircle, 
  Plus,
  RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-2xl font-bold">Settings</h1>

      <Tabs defaultValue="channels" className="w-full">
        <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
          <TabsTrigger 
            value="channels" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2"
          >
            Channels
          </TabsTrigger>
          <TabsTrigger 
            value="general" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2"
          >
            General
          </TabsTrigger>
          <TabsTrigger 
            value="billing" 
            className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-2"
          >
            Billing
          </TabsTrigger>
        </TabsList>

        <TabsContent value="channels" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* WhatsApp Connection */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center text-green-500">
                    <MessageSquare size={24} />
                  </div>
                  <div>
                    <CardTitle className="text-base">WhatsApp Business API</CardTitle>
                    <CardDescription>Connected to +1 234 567 8900</CardDescription>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-green-500/20 text-green-500 hover:bg-green-500/30">
                  <CheckCircle size={12} className="mr-1" />
                  Active
                </Badge>
              </CardHeader>
              <CardContent className="space-y-4 pt-4">
                <div className="p-3 rounded-lg bg-muted text-sm">
                  <div className="flex justify-between mb-1">
                    <span className="text-muted-foreground">Messages Sent (Today)</span>
                    <span className="font-bold">1,240</span>
                  </div>
                  <div className="w-full h-1.5 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 w-[65%]" />
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">Configure</Button>
                  <Button variant="outline" className="text-destructive hover:text-destructive">Disconnect</Button>
                </div>
              </CardContent>
            </Card>

            {/* Mail Connection */}
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-500">
                    <Mail size={24} />
                  </div>
                  <div>
                    <CardTitle className="text-base">Email Integration</CardTitle>
                    <CardDescription>support@company.com</CardDescription>
                  </div>
                </div>
                <Badge variant="secondary" className="bg-green-500/20 text-green-500 hover:bg-green-500/30">
                  <CheckCircle size={12} className="mr-1" />
                  Active
                </Badge>
              </CardHeader>
              <CardContent className="space-y-4 pt-4">
                <div className="p-3 rounded-lg bg-muted text-sm">
                  <div className="flex justify-between mb-1">
                    <span className="text-muted-foreground">Sync Status</span>
                    <span className="font-bold text-green-500">Synced 2m ago</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1">Settings</Button>
                  <Button variant="outline" size="icon">
                    <RefreshCw size={16} />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Chatbot Connection */}
            <Card className="border-dashed border-2 bg-transparent flex flex-col items-center justify-center text-center min-h-[200px]">
              <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center text-muted-foreground mb-3">
                <Bot size={24} />
              </div>
              <h3 className="font-bold">Website Chatbot</h3>
              <p className="text-sm text-muted-foreground mb-4">Add a chat widget to your website</p>
              <Button>
                <Plus size={18} className="mr-2" />
                Connect
              </Button>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="general">
          <Card>
            <CardContent className="p-6">
              <p className="text-muted-foreground">General settings placeholder...</p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="billing">
          <Card>
             <CardContent className="p-6">
               <p className="text-muted-foreground">Billing settings placeholder...</p>
             </CardContent>
           </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
