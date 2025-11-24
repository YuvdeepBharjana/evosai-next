"use client";

import { useAppStore } from "@/store/useAppStore";
import { useEffect, useState } from "react";

export function DailyInsightDetails() {
  const chatMessages = useAppStore((state) => state.chatMessages);
  const [latestSystemMessage, setLatestSystemMessage] = useState<string | null>(null);

  useEffect(() => {
    // Find the most recent system message with structured content
    const systemMsg = [...chatMessages]
      .reverse()
      .find(msg => msg.role === "system" && msg.content.includes("**Today's Experiment:**"));
    
    if (systemMsg) {
      setLatestSystemMessage(systemMsg.content);
    } else {
      // Fallback to first system message or default
      const firstSystem = chatMessages.find(msg => msg.role === "system");
      setLatestSystemMessage(firstSystem?.content || null);
    }
  }, [chatMessages]);

  if (!latestSystemMessage) {
    return (
      <div className="text-sm text-gray-600">
        <p>I'm still learning about you. Complete a few interactions so I can provide insights.</p>
      </div>
    );
  }

  // Parse the structured message
  const messagePart = latestSystemMessage.split("**Today's Experiment:**")[0]?.trim() || "";
  const experimentMatch = latestSystemMessage.match(/\*\*Today's Experiment:\*\*\n([\s\S]+?)(?:\n\n|\*\*)/);
  const experiment = experimentMatch?.[1]?.trim() || "";
  
  const actionStepsMatch = latestSystemMessage.match(/\*\*Action Steps:\*\*\n([\s\S]+?)(?:\n\n|\*\*)/);
  const actionSteps = actionStepsMatch?.[1]?.trim().split('\n') || [];
  
  const insightMatch = latestSystemMessage.match(/\*\*What This Tells Me:\*\*\n([\s\S]+?)(?:\n\n|\*\*)/);
  const insight = insightMatch?.[1]?.trim() || "";
  
  const nextStepMatch = latestSystemMessage.match(/\*\*What I'll Look For Next:\*\*\n([\s\S]+)/);
  const nextStep = nextStepMatch?.[1]?.trim() || "";

  return (
    <div className="space-y-4">
      {messagePart && (
        <div>
          <p className="text-sm text-gray-700 leading-relaxed">{messagePart}</p>
        </div>
      )}
      
      {experiment && (
        <div className="pt-2 border-t border-gray-200">
          <p className="text-xs font-semibold text-gray-700 mb-1">Today's Experiment</p>
          <p className="text-sm text-gray-900">{experiment}</p>
        </div>
      )}
      
      {actionSteps.length > 0 && (
        <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
          <p className="text-xs font-semibold text-blue-700 mb-2">Action Steps</p>
          <div className="space-y-2">
            {actionSteps.map((step, idx) => (
              <div key={idx} className="flex items-start gap-2 text-sm text-gray-800">
                <span className="font-semibold text-blue-600 mt-0.5">{step.match(/Step \d+:/)?.[0]}</span>
                <span>{step.replace(/Step \d+:\s*/, '')}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {insight && (
        <div className="pt-2 border-t border-gray-200">
          <p className="text-xs font-semibold text-gray-700 mb-1">What This Tells Me</p>
          <p className="text-sm text-gray-700">{insight}</p>
        </div>
      )}
      
      {nextStep && (
        <div className="pt-2 border-t border-gray-200">
          <p className="text-xs font-semibold text-gray-700 mb-1">What I'll Look For Next</p>
          <p className="text-sm text-gray-600">{nextStep}</p>
        </div>
      )}
    </div>
  );
}

