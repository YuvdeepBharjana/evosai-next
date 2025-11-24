"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAppStore } from "@/store/useAppStore";
import { useExperimentDay } from "@/lib/hooks/useClientOnly";
import { sendMessageToServer } from "@/lib/chat-ai";

export function ExperimentStrip() {
  const experimentDay = useExperimentDay();
  const onboardingData = useAppStore((state) => state.onboardingData);
  const chatMessages = useAppStore((state) => state.chatMessages);
  const metrics = useAppStore((state) => state.metrics);
  const cognitiveMap = useAppStore((state) => state.cognitiveMap);
  const identitySurveyAnswers = useAppStore((state) => state.identitySurveyAnswers);
  const getTodayEntry = useAppStore((state) => state.getTodayEntry);
  const addMessage = useAppStore((state) => state.addMessage);
  const [loading, setLoading] = useState<string | null>(null);

  // Extract suggestions from the latest AI message if available
  const latestAIMessage = chatMessages
    .filter(msg => msg.role === "system" && msg.content.includes("**Action Steps:**"))
    .slice(-1)[0];

  let suggestions: string[] = [];
  if (latestAIMessage) {
    const actionStepsMatch = latestAIMessage.content.match(/\*\*Action Steps:\*\*\n([\s\S]+?)(?:\n\n|\*\*)/);
    if (actionStepsMatch && actionStepsMatch[1]) {
      suggestions = actionStepsMatch[1].trim().split('\n').map(step => step.replace(/Step \d+:\s*/, ''));
    }
  }

  // Fallback suggestions if no action steps are found
  if (suggestions.length === 0) {
    suggestions = [
      "Review today's discipline",
      "Analyze a decision",
      "Reset after a setback",
    ];
  }

  const handleMentorClick = async (prompt: string) => {
    setLoading(prompt);
    try {
      const todayEntry = getTodayEntry();
      const response = await sendMessageToServer(
        prompt,
        onboardingData || undefined,
        metrics || undefined,
        todayEntry || undefined,
        cognitiveMap && cognitiveMap.length > 0 ? cognitiveMap : undefined,
        identitySurveyAnswers && identitySurveyAnswers.length > 0 ? identitySurveyAnswers : undefined
      );

      // Format mentor response (structured JSON)
      let formattedMessage = response.message;
      
      if (response.task) {
        formattedMessage += `\n\nToday's experiment: ${response.task}`;
      }
      
      if (response.actionSteps && Array.isArray(response.actionSteps) && response.actionSteps.length > 0) {
        formattedMessage += `\n\nAction steps:\n${response.actionSteps.map((step: string, idx: number) => `${idx + 1}. ${step}`).join('\n')}`;
      }
      
      if (response.insight) {
        formattedMessage += `\n\nWhat this tells me: ${response.insight}`;
      }
      
      if (response.nextStep) {
        formattedMessage += `\n\nWhat I'll look for next: ${response.nextStep}`;
      }

      // Strip markdown before adding
      const stripMarkdown = (text: string) => text
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/\*([^*]+)\*/g, '$1')
        .replace(/__([^_]+)__/g, '$1')
        .replace(/_([^_]+)_/g, '$1')
        .replace(/`([^`]+)`/g, '$1')
        .trim();
      
      addMessage("system", stripMarkdown(formattedMessage));
      
      // Scroll to chat section (you might want to add a ref to scroll)
      setTimeout(() => {
        const chatSection = document.querySelector('[data-chat-section]');
        chatSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (error) {
      console.error("Error calling mentor:", error);
    } finally {
      setLoading(null);
    }
  };

  return (
    <Card className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-4 py-3">
      <div className="text-xs">
        <div className="font-semibold text-foreground">
          Day {experimentDay} of 30
        </div>
        <div className="text-muted-foreground">
          Focus: {onboardingData?.focusArea || "Not set"}
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {suggestions.map((suggestion, index) => (
          <Button 
            key={index} 
            variant="outline" 
            size="sm"
            onClick={() => handleMentorClick(suggestion)}
            disabled={loading === suggestion}
          >
            {loading === suggestion ? "Loading..." : suggestion}
          </Button>
        ))}
      </div>
    </Card>
  );
}



