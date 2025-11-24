"use client";

import { useMemo } from "react";
import { CenterColumn } from "@/components/layout/CenterColumn";
import { RightPanel } from "@/components/layout/RightPanel";
import MetricsPanel from "@/components/dashboard/MetricsPanel";
import MirrorCard from "@/components/dashboard/MirrorCard";
import { DailyBriefingCard } from "@/components/dashboard/DailyBriefingCard";
import { ActionListCard } from "@/components/dashboard/ActionListCard";
import CompleteOnboardingPrompt from "@/components/dashboard/CompleteOnboardingPrompt";
import { TodayHeader } from "@/components/dashboard/TodayHeader";
import { DailyInsightCard } from "@/components/dashboard/DailyInsightCard";
import { ExperimentStrip } from "@/components/dashboard/ExperimentStrip";
import { DailyInsightDetails } from "@/components/dashboard/DailyInsightDetails";
import { ConversationSection } from "@/components/dashboard/ConversationSection";
import { useAppStore } from "@/store/useAppStore";
import { useExperimentDay } from "@/lib/hooks/useClientOnly";

export default function DashboardPage() {
  const experimentDay = useExperimentDay();
  const metrics = useAppStore((state) => state.metrics);
  const streak = useAppStore((state) => state.streak);
  const onboardingData = useAppStore((state) => state.onboardingData);
  const chatMessages = useAppStore((state) => state.chatMessages);

  // Extract summary from latest system message
  const summary = useMemo(() => {
    const systemMsg = [...chatMessages]
      .reverse()
      .find(msg => msg.role === "system" && msg.content.includes("**Today's Experiment:**"));
    
    if (systemMsg) {
      const messagePart = systemMsg.content.split("**Today's Experiment:**")[0]?.trim();
      if (messagePart) {
        const sentences = messagePart.split(/[.!?]+/).filter(s => s.trim().length > 0);
        const summarySentences = sentences.slice(0, 3);
        return summarySentences.join(". ").trim() + (summarySentences.length > 0 ? "." : "");
      }
    }
    
    return "Start a conversation with Evos to get your daily insight.";
  }, [chatMessages]);

        return (
          <>
            <CenterColumn>
              <CompleteOnboardingPrompt />
              <TodayHeader
          dayLabel={`Day ${experimentDay} of 30`}
          focusLabel={onboardingData?.focusArea || undefined}
          ias={metrics?.ias}
          dqi={metrics?.dqi}
          streak={streak}
        />
        <DailyInsightCard
          summary={summary}
          details={<DailyInsightDetails />}
        />
        <ExperimentStrip />
        <ConversationSection />
      </CenterColumn>

      <RightPanel>
        <DailyBriefingCard />
        <ActionListCard />
        <MirrorCard />
        <MetricsPanel />
      </RightPanel>
    </>
  );
}

