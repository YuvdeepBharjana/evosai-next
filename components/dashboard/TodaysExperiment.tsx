"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/store/useAppStore";
import { Lightbulb, Target, Eye } from "lucide-react";
import { useExperimentDay } from "@/lib/hooks/useClientOnly";

export default function TodaysExperiment() {
  const experimentDay = useExperimentDay();
  const chatMessages = useAppStore((state) => state.chatMessages);
  
  // Extract today's experiment from the latest AI message
  const latestAIMessage = chatMessages
    .filter(msg => msg.role === "system")
    .slice(-1)[0];
  
  const hasExperiment = latestAIMessage?.content.includes("**Today's Experiment:**");
  
  let experimentTask = "";
  let insight = "";
  let nextStep = "";
  
  if (hasExperiment && latestAIMessage) {
    const content = latestAIMessage.content;
    const taskMatch = content.match(/\*\*Today's Experiment:\*\*\n([\s\S]+?)(?:\n\n|\*\*)/);
    const insightMatch = content.match(/\*\*What This Tells Me:\*\*\n([\s\S]+?)(?:\n\n|\*\*)/);
    const nextStepMatch = content.match(/\*\*What I'll Look For Next:\*\*\n([\s\S]+)/);
    
    experimentTask = taskMatch?.[1]?.trim() || "";
    insight = insightMatch?.[1]?.trim() || "";
    nextStep = nextStepMatch?.[1]?.trim() || "";
  }

  if (!hasExperiment) {
    return (
      <Card className="p-5 rounded-2xl border border-slate-200/60 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Target className="h-5 w-5 text-blue-600" />
          <h3 className="text-base font-semibold text-gray-900">Today's Experiment</h3>
          {experimentDay > 0 && (
            <Badge variant="secondary" className="ml-auto text-xs">Day {experimentDay}</Badge>
          )}
        </div>
        <p className="text-sm text-gray-700 leading-relaxed">
          Start a conversation with Evos to get today's personalized experiment.
        </p>
      </Card>
    );
  }

  return (
    <Card className="p-5 rounded-2xl border border-slate-200/60 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Target className="h-5 w-5 text-blue-600" />
        <h3 className="text-base font-semibold text-gray-900">Today's Experiment</h3>
        {experimentDay > 0 && (
          <Badge variant="secondary" className="ml-auto text-xs">Day {experimentDay}</Badge>
        )}
      </div>
      
      {experimentTask && (
        <div className="mb-4 p-3 rounded-xl bg-white border border-blue-100">
          <p className="text-sm font-medium text-gray-900 leading-relaxed">{experimentTask}</p>
        </div>
      )}
      
      {insight && (
        <div className="mb-3 flex items-start gap-2">
          <Lightbulb className="h-4 w-4 text-yellow-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs font-semibold text-gray-700 mb-1">What This Tells Me</p>
            <p className="text-xs text-gray-600 leading-relaxed">{insight}</p>
          </div>
        </div>
      )}
      
      {nextStep && (
        <div className="flex items-start gap-2 pt-3 border-t border-blue-100">
          <Eye className="h-4 w-4 text-blue-600 mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-xs font-semibold text-gray-700 mb-1">What I'll Look For Next</p>
            <p className="text-xs text-gray-600 leading-relaxed">{nextStep}</p>
          </div>
        </div>
      )}
    </Card>
  );
}

