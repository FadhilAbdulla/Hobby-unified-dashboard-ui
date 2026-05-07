"use client";

import { useState } from "react";
import { 
  MessageSquare, 
  Mail, 
  Bot, 
  Search, 
  MoreVertical, 
  Paperclip, 
  Send,
  Phone,
  Video,
  UserPlus
} from "lucide-react";
import { mockConversations, mockTeam, type Channel } from "@/data/mock-chats";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const channelIcons = {
  whatsapp: <MessageSquare size={16} className="text-green-500" />,
  mail: <Mail size={16} className="text-blue-500" />,
  chatbot: <Bot size={16} className="text-purple-500" />,
};

export default function InboxPage() {
  const [filter, setFilter] = useState<Channel | 'all'>('all');
  const [selectedChatId, setSelectedChatId] = useState<string | null>(mockConversations[0]?.id || null);
  const [showAssignModal, setShowAssignModal] = useState(false);

  const filteredChats = mockConversations.filter(
    (chat) => filter === 'all' || chat.channel === filter
  );

  const selectedChat = mockConversations.find((c) => c.id === selectedChatId);

  const handleAssign = (memberId: string) => {
    console.log(`Assigned chat ${selectedChatId} to member ${memberId}`);
    setShowAssignModal(false);
    if (selectedChat) {
        selectedChat.assignedTo = mockTeam.find(m => m.id === memberId)?.name;
    }
  };

  return (
    <div className="flex h-[calc(100vh-8rem)] gap-6">
      <Dialog open={showAssignModal} onOpenChange={setShowAssignModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Assign to Team Member</DialogTitle>
          </DialogHeader>
          <div className="space-y-2 mt-4">
            {mockTeam.map((member) => (
              <Button
                key={member.id}
                variant="ghost"
                className="w-full justify-between h-auto py-3"
                onClick={() => handleAssign(member.id)}
              >
                <div className="flex items-center gap-3">
                  <div className={cn("w-2 h-2 rounded-full", {
                    'bg-green-500': member.status === 'online',
                    'bg-red-500': member.status === 'busy',
                    'bg-gray-500': member.status === 'offline'
                  })} />
                  <span>{member.name}</span>
                </div>
                <span className="text-xs text-muted-foreground">{member.role}</span>
              </Button>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Chat List */}
      <Card className="w-1/3 flex flex-col overflow-hidden">
        <div className="p-4 border-b space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Inbox</h2>
            <Badge variant="secondary">{filteredChats.length}</Badge>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {['all', 'whatsapp', 'mail', 'chatbot'].map((f) => (
              <Badge
                key={f}
                variant={filter === f ? "default" : "outline"}
                className="cursor-pointer capitalize px-3 py-1"
                onClick={() => setFilter(f as any)}
              >
                {f}
              </Badge>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
            <Input 
              placeholder="Search messages..." 
              className="pl-9 h-9"
            />
          </div>
        </div>

        <ScrollArea className="flex-1">
          <div className="flex flex-col">
            {filteredChats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setSelectedChatId(chat.id)}
                className={cn(
                  "p-4 border-b text-left hover:bg-muted/50 transition-colors",
                  selectedChatId === chat.id && "bg-muted"
                )}
              >
                <div className="flex justify-between items-start mb-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">{chat.customerName}</span>
                    {channelIcons[chat.channel]}
                  </div>
                  <span className="text-xs text-muted-foreground">{chat.timestamp}</span>
                </div>
                <p className="text-sm text-muted-foreground line-clamp-1">{chat.lastMessage}</p>
                <div className="flex justify-between items-center mt-2">
                  {chat.assignedTo && (
                     <span className="text-[10px] text-primary">Assigned: {chat.assignedTo}</span>
                  )}
                  {chat.unreadCount > 0 && (
                    <Badge className="h-5 px-1.5 text-[10px] ml-auto">
                      {chat.unreadCount}
                    </Badge>
                  )}
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </Card>

      {/* Chat Detail */}
      <Card className="flex-1 flex flex-col overflow-hidden">
        {selectedChat ? (
          <>
            <div className="p-4 border-b flex justify-between items-center bg-card">
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback className="bg-gradient-to-br from-blue-400 to-purple-500 text-white">
                    {selectedChat.customerName[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="font-bold">{selectedChat.customerName}</h3>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    {channelIcons[selectedChat.channel]}
                    <span className="capitalize">{selectedChat.channel}</span>
                    {selectedChat.email && <span>• {selectedChat.email}</span>}
                    {selectedChat.phone && <span>• {selectedChat.phone}</span>}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <Button variant="ghost" size="icon" onClick={() => setShowAssignModal(true)} title="Assign">
                  <UserPlus size={18} />
                </Button>
                <Button variant="ghost" size="icon">
                  <Phone size={18} />
                </Button>
                <Button variant="ghost" size="icon">
                  <Video size={18} />
                </Button>
                <Button variant="ghost" size="icon">
                  <MoreVertical size={18} />
                </Button>
              </div>
            </div>

            <ScrollArea className="flex-1 p-6 bg-muted/10">
              <div className="space-y-4">
                {selectedChat.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex",
                      msg.sender === 'user' ? "justify-start" : "justify-end"
                    )}
                  >
                    <div
                      className={cn(
                        "max-w-[70%] p-3 rounded-lg text-sm",
                        msg.sender === 'user'
                          ? "bg-card border shadow-sm"
                          : "bg-primary text-primary-foreground"
                      )}
                    >
                      <p>{msg.content}</p>
                      <p className={cn(
                        "text-[10px] mt-1",
                        msg.sender === 'user' ? "text-muted-foreground" : "text-primary-foreground/70"
                      )}>
                        {msg.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            <div className="p-4 border-t bg-card">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon">
                  <Paperclip size={20} />
                </Button>
                <Input
                  placeholder="Type a message..."
                  className="flex-1"
                />
                <Button size="icon">
                  <Send size={18} />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-muted-foreground">
            Select a conversation to start chatting
          </div>
        )}
      </Card>
    </div>
  );
}
