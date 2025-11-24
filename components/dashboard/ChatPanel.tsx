"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { useAppStore } from "@/store/useAppStore";
import { sendMessageToAssistant, sendMessageToServer, getAIMessage, type EvosResponse } from "@/lib/chat-ai";
import { streamChatFromServer } from "@/lib/chat-stream";
import { ensureAuthenticated } from "@/lib/auth";
import { useExperimentDay } from "@/lib/hooks/useClientOnly";
// Removed ChatHistory import - it's now in ConversationSection

// Strip markdown formatting from text
function stripMarkdown(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, '$1') // **bold** -> bold
    .replace(/\*([^*]+)\*/g, '$1')     // *italic* -> italic
    .replace(/__([^_]+)__/g, '$1')     // __bold__ -> bold
    .replace(/_([^_]+)_/g, '$1')       // _italic_ -> italic
    .replace(/`([^`]+)`/g, '$1')       // `code` -> code
    .replace(/#{1,6}\s+/g, '')         // # headers -> remove
    .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1') // [link](url) -> link
    .trim();
}

type ChatMode = "idle" | "new" | "existing";

type ChatPanelProps = {
  currentSessionId?: string | null;
  onSessionChange?: (sessionId: string | null) => void;
};

export default function ChatPanel({ currentSessionId: propSessionId, onSessionChange }: ChatPanelProps = {}) {
  const chatMessages = useAppStore((state) => state.chatMessages);
  const addMessage = useAppStore((state) => state.addMessage);
  const clearChat = useAppStore((state) => state.clearChat);
  const setChatMessages = useAppStore((state) => {
    // We need to set messages directly, but Zustand doesn't expose this
    // So we'll use a workaround with addMessage
    return state.addMessage;
  });
  const onboardingData = useAppStore((state) => state.onboardingData);
  const metrics = useAppStore((state) => state.metrics);
  const cognitiveMap = useAppStore((state) => state.cognitiveMap);
  const identitySurveyAnswers = useAppStore((state) => state.identitySurveyAnswers);
  const getTodayEntry = useAppStore((state) => state.getTodayEntry);
  const experimentDay = useExperimentDay();
  
  const [mode, setMode] = useState<ChatMode>("new");
  const [internalSessionId, setInternalSessionId] = useState<string | null>(null);
  const currentSessionId = propSessionId !== undefined ? propSessionId : internalSessionId;
  
  const setCurrentSessionId = (id: string | null) => {
    if (onSessionChange) {
      onSessionChange(id);
    } else {
      setInternalSessionId(id);
    }
  };
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamingMessage, setStreamingMessage] = useState("");
  const stopStreamRef = useRef<(() => void) | null>(null);
  const streamingMessageIdRef = useRef<string | null>(null);
  const accumulatedMessageRef = useRef<string>("");

  // Initialize - if we have a sessionId prop, we're in existing mode
  useEffect(() => {
    ensureAuthenticated().catch((error) => {
      console.error("Auto-authentication failed:", error);
    });

    if (propSessionId) {
      setMode("existing");
    } else {
      setMode("new");
    }
  }, [propSessionId]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopStreamRef.current?.();
    };
  }, []);

  const handleStartNew = () => {
    clearChat();
    setCurrentSessionId(null);
    setMode("new");
  };


  const handleContinueLast = async () => {
    if (!currentSessionId) return;
    await loadSession(currentSessionId);
  };

  const loadSession = async (sessionId: string) => {
    try {
      let res;
      try {
        res = await fetch(`/api/chat/session/${sessionId}`, {
          credentials: "include",
        });
      } catch (fetchError) {
        console.warn("Next.js API route not available, trying direct backend:", fetchError);
        // Fallback: try direct backend call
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
      
      if (data.messages && Array.isArray(data.messages)) {
        // Load messages into store
        clearChat();
        data.messages.forEach((msg: { id: string; role: "user" | "system"; content: string; timestamp: string }) => {
          addMessage(msg.role, msg.content);
        });
        setCurrentSessionId(sessionId);
        setMode("existing");
      }
    } catch (error) {
      console.error("Error loading session messages:", error);
    }
  };

  const handleSelectSession = async (sessionId: string) => {
    await loadSession(sessionId);
  };

  const handleNewChat = () => {
    clearChat();
    setCurrentSessionId(null);
    setMode("new");
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading || isStreaming) return;
    
    const userMessage = input.trim();
    const todayEntry = getTodayEntry();
    
    console.log("Sending message:", userMessage, "SessionId:", currentSessionId);
    
    // Add user message to UI immediately
    addMessage("user", userMessage);
    setInput("");
    setIsLoading(true);
    setStreamingMessage("");
    
    // Use POST endpoint directly (skip streaming for now)
    handleFallbackSend(userMessage, todayEntry);
  };

  const handleFallbackSend = async (userMessage: string, todayEntry: any) => {
    try {
      console.log("Sending message to assistant (operator mode)");
      
      // Use assistant mode for regular chat (plain text responses)
      const data = await sendMessageToAssistant(
        userMessage,
        onboardingData || undefined,
        metrics || undefined,
        todayEntry || undefined,
        cognitiveMap && cognitiveMap.length > 0 ? cognitiveMap : undefined,
        identitySurveyAnswers && identitySurveyAnswers.length > 0 ? identitySurveyAnswers : undefined,
        currentSessionId || undefined
      );

      console.log("Assistant response received:", data.reply?.substring(0, 100) + "...");
      
      // Assistant mode returns plain text in reply field
      if (data.reply) {
        addMessage("system", stripMarkdown(data.reply));
      } else {
        throw new Error("No reply in response");
      }
      
      // Update sessionId if returned
      if (data.sessionId) {
        console.log("Session ID received:", data.sessionId);
        setCurrentSessionId(data.sessionId);
        setMode("existing");
        // Notify parent if callback provided
        if (onSessionChange) {
          onSessionChange(data.sessionId);
        }
      }
      
    } catch (error) {
      console.error("Error sending message:", error);
      // Final fallback to simulated response
      const fallbackResponse = getAIMessage(
        userMessage,
        onboardingData || undefined,
        metrics || undefined
      );
      console.log("Using fallback response");
      addMessage("system", fallbackResponse);
    } finally {
      setStreamingMessage("");
      streamingMessageIdRef.current = null;
      setIsStreaming(false);
      setIsLoading(false);
      stopStreamRef.current = null;
    }
  };

  const handleStop = () => {
    stopStreamRef.current?.();
    
    // Save accumulated message before clearing
    const messageToSave = accumulatedMessageRef.current;
    setStreamingMessage("");
    accumulatedMessageRef.current = "";
    streamingMessageIdRef.current = null;
    setIsStreaming(false);
    setIsLoading(false);
    stopStreamRef.current = null;
    
    // Save the accumulated message
    if (messageToSave) {
      addMessage("system", messageToSave);
    }
  };

  // If no session and in idle mode, show empty state
  if (mode === "idle" && !currentSessionId) {
    return (
      <div className="flex-1 flex items-center justify-center p-8 min-h-0">
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-4">Start a conversation with Evos</p>
          <Button
            onClick={handleStartNew}
            className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
          >
            Start a new reflection
          </Button>
        </div>
      </div>
    );
  }

  // Render active chat - show all messages (don't filter)
  // The DailyInsightCard shows a summary, but we still want to show the full conversation
  const filteredMessages = chatMessages;

  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
        {filteredMessages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-sm text-muted-foreground text-center">
              Start a conversation with Evos to get your daily insight.
            </p>
          </div>
        ) : (
          filteredMessages.map((msg, index) => (
            <div
              key={msg.id}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-fade-in`}
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <div
                className={`max-w-[75%] rounded-2xl px-5 py-4 text-sm ${
                  msg.role === "user"
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-white border border-slate-200/60 text-gray-900 shadow-sm"
                }`}
              >
                <p className="text-sm leading-relaxed whitespace-pre-wrap transition-opacity duration-300">{stripMarkdown(msg.content)}</p>
              </div>
            </div>
          ))
        )}
        
        {/* Streaming message */}
        {isStreaming && streamingMessage && (
          <div className="flex justify-start">
            <div className="max-w-[70%] rounded-xl px-4 py-3 text-sm bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200/60 shadow-sm">
              <p className="text-sm text-gray-900 leading-relaxed">
                {streamingMessage}
                <span className="inline-block w-2 h-4 ml-1 bg-blue-500 animate-pulse rounded">|</span>
              </p>
            </div>
          </div>
        )}
        
        {/* Loading indicator */}
        {isLoading && !streamingMessage && (
          <div className="flex justify-start">
            <div className="max-w-[70%] rounded-lg px-4 py-2 text-sm bg-gray-100 text-gray-900">
              <p className="text-sm text-gray-500">Thinking...</p>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="flex-shrink-0 border-t border-gray-200/60 p-4 bg-gradient-to-r from-gray-50/50 to-blue-50/30">
        <div className="flex gap-3">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Evos anything, or describe your day..."
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                if (isStreaming) {
                  handleStop();
                } else {
                  handleSend();
                }
              }
            }}
            disabled={isLoading || isStreaming}
            className="flex-1 border-2 border-gray-200 focus:border-blue-400 focus:ring-blue-400 rounded-xl bg-white/80 backdrop-blur-sm"
          />
          {isStreaming ? (
            <Button 
              onClick={handleStop} 
              variant="destructive"
              className="rounded-xl bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700"
            >
              Stop
            </Button>
          ) : (
            <Button 
              onClick={handleSend} 
              disabled={isLoading || !input.trim()}
              className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50"
            >
              Send
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
