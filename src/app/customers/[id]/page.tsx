"use client";

import { use } from "react";
import { 
  Mail, 
  Phone, 
  Tag, 
  Clock, 
  MessageSquare,
  Ticket,
  Eye,
  ShoppingCart,
  CheckCircle,
  MapPin,
  Calendar,
  ArrowRight
} from "lucide-react";
import { mockCustomers } from "@/data/mock-customers";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";

const eventIcons = {
  page_view: <Eye size={16} />,
  purchase: <ShoppingCart size={16} />,
  ticket: <Ticket size={16} />,
  chat: <MessageSquare size={16} />,
  email: <Mail size={16} />,
};

const eventColors = {
  page_view: "bg-blue-500/10 text-blue-500",
  purchase: "bg-green-500/10 text-green-500",
  ticket: "bg-red-500/10 text-red-500",
  chat: "bg-purple-500/10 text-purple-500",
  email: "bg-yellow-500/10 text-yellow-500",
};

export default function CustomerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const customer = mockCustomers.find((c) => c.id === id);

  if (!customer) {
    return <div>Customer not found</div>;
  }

  return (
    <div className="flex flex-col gap-6 h-[calc(100vh-8rem)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Avatar className="h-16 w-16">
            <AvatarFallback className="bg-gradient-to-tr from-indigo-500 to-pink-500 text-white text-xl">
              {customer.name[0]}
            </AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-2xl font-bold">{customer.name}</h1>
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <Mail size={14} /> {customer.email}
              <span className="mx-1">•</span>
              <Phone size={14} /> {customer.phone}
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Edit Profile</Button>
          <Button>Create Ticket</Button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 flex-1 overflow-hidden">
        {/* Left Column: Info & Summary */}
        <div className="col-span-1 flex flex-col gap-6 overflow-y-auto pr-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">Customer Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  <CheckCircle size={14} /> Status
                </span>
                <Badge variant={customer.status === 'active' ? 'default' : 'secondary'}>
                  {customer.status}
                </Badge>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  <MapPin size={14} /> Location
                </span>
                <span className="text-sm font-medium">{customer.location}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  <Calendar size={14} /> Joined
                </span>
                <span className="text-sm font-medium">{customer.joinDate}</span>
              </div>
              <div className="flex flex-col gap-2 py-2">
                <span className="text-sm text-muted-foreground flex items-center gap-2">
                  <Tag size={14} /> Tags
                </span>
                <div className="flex flex-wrap gap-1">
                  {customer.tags.map(tag => (
                    <Badge key={tag} variant="outline">{tag}</Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-indigo-500/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-indigo-500">
                <MessageSquare size={18} />
                AI Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {customer.aiSummary}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Journey Timeline */}
        <Card className="col-span-2 flex flex-col overflow-hidden">
          <CardHeader>
            <CardTitle>Customer Journey</CardTitle>
          </CardHeader>
          <ScrollArea className="flex-1 p-6">
            <div className="relative border-l-2 border-muted ml-4 space-y-8">
              {customer.journey.map((event, index) => (
                <div key={index} className="relative pl-8">
                  <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 border-background ${
                    event.type === 'purchase' ? 'bg-green-500' :
                    event.type === 'ticket' ? 'bg-red-500' :
                    event.type === 'page_view' ? 'bg-blue-500' : 'bg-gray-500'
                  }`} />
                  
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock size={12} /> {event.date}
                      </span>
                      <Badge variant="outline" className="capitalize text-[10px]">
                        {event.type.replace('_', ' ')}
                      </Badge>
                    </div>
                    <h4 className="font-bold text-sm">{event.title}</h4>
                    <p className="text-sm text-muted-foreground">{event.description}</p>
                    
                    {event.type === 'purchase' && (
                      <div className="mt-2 p-3 bg-muted/50 rounded-lg flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-500/20 rounded flex items-center justify-center text-green-500 font-bold text-xs">
                          $
                        </div>
                        <div>
                          <p className="text-xs font-bold">Order #12345</p>
                          <p className="text-[10px] text-muted-foreground">Completed successfully</p>
                        </div>
                        <Button variant="ghost" size="sm" className="ml-auto h-6 text-xs">
                          View Invoice <ArrowRight size={12} className="ml-1" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </Card>
      </div>
    </div>
  );
}
