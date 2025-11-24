"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/store/useAppStore";
import { TrendingUp, Calendar, CheckCircle2 } from "lucide-react";
import { useExperimentDay } from "@/lib/hooks/useClientOnly";

export default function WeeklyProgress() {
  const dailyEntries = useAppStore((state) => state.dailyEntries);
  const experimentDay = useExperimentDay();
  
  // Calculate this week's stats
  const today = new Date();
  const weekStart = new Date(today);
  weekStart.setDate(today.getDate() - today.getDay()); // Start of week (Sunday)
  weekStart.setHours(0, 0, 0, 0);
  
  const thisWeekEntries = dailyEntries.filter(entry => {
    const entryDate = new Date(entry.date);
    return entryDate >= weekStart;
  });
  
  const weekProtocolCompleted = thisWeekEntries.filter(
    e => e.eveningReflection?.protocolFollowed
  ).length;
  
  const weekDecisionsLogged = thisWeekEntries.filter(
    e => e.middayDecision
  ).length;
  
  const weekDays = Math.min(7, experimentDay);
  const completionRate = weekDays > 0 ? Math.round((weekProtocolCompleted / weekDays) * 100) : 0;
  
  // Don't show if no activity this week
  if (thisWeekEntries.length === 0 && experimentDay < 7) {
    return null;
  }

  return (
    <Card className="p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="h-5 w-5 text-gray-700" />
        <h3 className="text-base font-semibold text-gray-900">This Week</h3>
      </div>
      
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600">Protocol completed</span>
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-gray-900">
              {weekProtocolCompleted} of {weekDays}
            </span>
            {completionRate >= 80 && (
              <TrendingUp className="h-4 w-4 text-green-500" />
            )}
          </div>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className={`h-2 rounded-full ${
              completionRate >= 80
                ? "bg-green-500"
                : completionRate >= 50
                ? "bg-yellow-500"
                : "bg-gray-400"
            }`}
            style={{ width: `${Math.min(100, completionRate)}%` }}
          />
        </div>
        
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <span className="text-sm text-gray-600">Decisions logged</span>
          <div className="flex items-center gap-1">
            <CheckCircle2 className="h-4 w-4 text-blue-500" />
            <span className="text-sm font-semibold text-gray-900">{weekDecisionsLogged}</span>
          </div>
        </div>
        
        {experimentDay >= 7 && (
          <div className="pt-2 border-t border-gray-100">
            <Badge variant="secondary" className="text-xs">
              Week {Math.floor((experimentDay - 1) / 7) + 1} of 4
            </Badge>
          </div>
        )}
      </div>
    </Card>
  );
}

