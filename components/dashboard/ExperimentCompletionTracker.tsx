"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/store/useAppStore";
import { useExperimentDay } from "@/lib/hooks/useClientOnly";
import { CheckCircle2, Target, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function ExperimentCompletionTracker() {
  const experimentDay = useExperimentDay();
  const dailyEntries = useAppStore((state) => state.dailyEntries);
  const experimentStartDate = useAppStore((state) => state.experimentStartDate);
  
  const completedDays = dailyEntries.filter(e => e.eveningReflection?.protocolFollowed).length;
  const completionRate = experimentDay > 0 ? Math.round((completedDays / experimentDay) * 100) : 0;
  const isComplete = experimentDay >= 30;
  
  // Calculate completion stats
  const totalPossibleDays = 30;
  const daysRemaining = Math.max(0, totalPossibleDays - experimentDay);
  
  return (
    <Card className="p-5 rounded-2xl border border-slate-200/60 bg-gradient-to-br from-purple-50 to-indigo-50 shadow-lg transition-all duration-300 hover:shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Target className="h-5 w-5 text-purple-600" />
          <h3 className="text-base font-semibold text-gray-900">30-Day Experiment</h3>
        </div>
        {isComplete && (
          <Badge className="bg-green-500 text-white">Complete!</Badge>
        )}
      </div>
      
      <div className="space-y-4">
        {/* Progress Bar */}
        <div>
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-gray-600">Progress</span>
            <span className="font-semibold text-gray-900">{experimentDay} / {totalPossibleDays} days</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-purple-500 to-indigo-500 h-3 rounded-full transition-all duration-1000 ease-out relative"
              style={{ width: `${Math.min(100, (experimentDay / totalPossibleDays) * 100)}%` }}
            >
              <div className="absolute inset-0 bg-white/30 animate-shimmer" />
            </div>
          </div>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded-lg bg-white/60 backdrop-blur-sm">
            <div className="text-2xl font-bold text-gray-900">{completionRate}%</div>
            <div className="text-xs text-gray-600">Completion Rate</div>
          </div>
          <div className="p-3 rounded-lg bg-white/60 backdrop-blur-sm">
            <div className="text-2xl font-bold text-gray-900">{completedDays}</div>
            <div className="text-xs text-gray-600">Days Completed</div>
          </div>
        </div>
        
        {/* CTA */}
        <Link href="/experiment">
          <div className="w-full p-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-center font-semibold text-sm transition-all duration-300 hover:from-purple-700 hover:to-indigo-700 hover:scale-105 cursor-pointer">
            {isComplete ? "View Results" : "View Full Progress"}
          </div>
        </Link>
      </div>
    </Card>
  );
}




