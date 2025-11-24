"use client";

import { CenterColumn } from "@/components/layout/CenterColumn";
import { RightPanel } from "@/components/layout/RightPanel";
import ExperimentMain from "@/components/dashboard/ExperimentMain";
import WeeklyProgress from "@/components/dashboard/WeeklyProgress";
import MilestoneTracker from "@/components/dashboard/MilestoneTracker";
import { useAppStore } from "@/store/useAppStore";
import { useExperimentDay } from "@/lib/hooks/useClientOnly";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Award, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function ExperimentPage() {
  const experimentDay = useExperimentDay();
  const dailyEntries = useAppStore((state) => state.dailyEntries);
  const streak = useAppStore((state) => state.streak);
  const [showCompletion, setShowCompletion] = useState(false);

  useEffect(() => {
    if (experimentDay >= 30) {
      setShowCompletion(true);
    }
  }, [experimentDay]);

  const completionRate = dailyEntries.length > 0 
    ? Math.round((dailyEntries.filter(e => e.eveningReflection?.protocolFollowed).length / experimentDay) * 100)
    : 0;

  if (showCompletion) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-indigo-50 flex items-center justify-center p-6">
        <Card className="max-w-2xl w-full p-12 border-2 border-purple-200 bg-white/90 backdrop-blur-sm shadow-2xl">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 mb-6 animate-pulse">
              <Award className="h-12 w-12 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
              Experiment Complete!
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              You've completed all 30 days. Evos has learned a lot about how you operate.
            </p>
            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span className="text-gray-700">Final Streak: {streak} days</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span className="text-gray-700">Completion Rate: {completionRate}%</span>
              </div>
            </div>
            <Link href="/app">
              <Button size="lg" className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                Continue to Dashboard
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <>
      <CenterColumn>
        <ExperimentMain />
      </CenterColumn>

      <RightPanel>
        <WeeklyProgress />
        <MilestoneTracker />
      </RightPanel>
    </>
  );
}

