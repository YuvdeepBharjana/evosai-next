"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageSquare, Plus, Clock } from "lucide-react";
import { useAppStore } from "@/store/useAppStore";
import ChatPanelContent from "@/components/dashboard/ChatPanel";

type ChatSession = {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  preview: string;
};

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
  if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
  return 'just now';
}

export function ConversationSection() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const clearChat = useAppStore((state) => state.clearChat);

  useEffect(() => {
    async function fetchSessions() {
      try {
        const res = await fetch("/api/chat/sessions", {
          credentials: "include",
        });

        if (res.ok) {
          const data = await res.json();
          setSessions(data.sessions || []);
        }
      } catch (error) {
        console.error("Error fetching sessions:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchSessions();
    
    // Refresh sessions every 30 seconds
    const interval = setInterval(fetchSessions, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleSelectSession = async (sessionId: string) => {
    if (sessionId === currentSessionId) return; // Already selected
    
    try {
      let res;
      try {
        res = await fetch(`/api/chat/session/${sessionId}`, {
          credentials: "include",
        });
      } catch (fetchError) {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";
        res = await fetch(`${API_URL}/chat/session/${sessionId}`, {
          credentials: "include",
        });
      }
      
      if (!res.ok) {
        console.error("Failed to load session messages:", res.status);
        return;
      }
      
      const data = await res.json();
      const addMessage = useAppStore.getState().addMessage;
      
      if (data.messages && Array.isArray(data.messages)) {
        clearChat();
        data.messages.forEach((msg: { id: string; role: "user" | "system"; content: string; timestamp: string }) => {
          addMessage(msg.role, msg.content);
        });
        setCurrentSessionId(sessionId);
      }
    } catch (error) {
      console.error("Error loading session messages:", error);
    }
  };

  const handleNewChat = () => {
    clearChat();
    setCurrentSessionId(null);
    // Refresh sessions after a short delay
    setTimeout(async () => {
      try {
        const res = await fetch("/api/chat/sessions", {
          credentials: "include",
        });
        if (res.ok) {
          const data = await res.json();
          setSessions(data.sessions || []);
        }
      } catch (error) {
        console.error("Error refreshing sessions:", error);
      }
    }, 1000);
  };

  return (
    <Card className="mt-4 p-0 overflow-hidden rounded-2xl border border-border/60" data-chat-section>
      <div className="flex h-[420px]">
        {/* Chat history column */}
        <div className="w-64 border-r border-border bg-muted/40 flex flex-col">
          <div className="p-3 border-b border-border flex items-center justify-between">
            <span className="text-xs font-semibold text-muted-foreground">
              Chats
            </span>
            <Button 
              size="xs" 
              className="text-[11px] px-2 py-1"
              onClick={handleNewChat}
            >
              <Plus className="h-3 w-3 mr-1" />
              New Chat
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto">
            <div className="p-2 space-y-1">
              {isLoading ? (
                <div className="h-full flex items-center justify-center px-3 text-center">
                  <p className="text-xs text-muted-foreground">Loading...</p>
                </div>
              ) : sessions.length === 0 ? (
                <div className="h-full flex items-center justify-center px-3 text-center">
                  <p className="text-xs text-muted-foreground">
                    No chat history yet.<br />
                    Start a new reflection to see it here.
                  </p>
                </div>
              ) : (
                sessions.map((session) => (
                  <Card
                    key={session.id}
                    className={`p-3 cursor-pointer transition-all hover:bg-white ${
                      currentSessionId === session.id
                        ? "bg-white border-blue-300 shadow-sm"
                        : "bg-transparent border-transparent hover:border-gray-200"
                    }`}
                    onClick={() => handleSelectSession(session.id)}
                  >
                    <div className="flex items-start gap-2">
                      <MessageSquare className="h-4 w-4 text-gray-400 mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-medium text-gray-900 truncate mb-1">
                          {session.title}
                        </div>
                        <div className="text-xs text-gray-500 line-clamp-2 mb-1">
                          {session.preview}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-gray-400">
                          <Clock className="h-3 w-3" />
                          {formatTimeAgo(new Date(session.updatedAt))}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Active conversation column */}
        <div className="flex-1 flex flex-col min-h-0">
          <div className="px-4 pt-3 pb-2 border-b border-border">
            <h3 className="text-sm font-semibold">Conversation</h3>
            <p className="text-xs text-muted-foreground">
              Chat with Evos about your day.
            </p>
          </div>

          <div className="flex-1 flex flex-col min-h-0">
            <ChatPanelContent currentSessionId={currentSessionId} onSessionChange={setCurrentSessionId} />
          </div>
        </div>
      </div>
    </Card>
  );
}

