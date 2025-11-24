"use client";

import { Card } from "@/components/ui/card";
import { useAppStore } from "@/store/useAppStore";
import { CheckCircle2, Circle, Calendar } from "lucide-react";
import { useState } from "react";
import { useExperimentDay } from "@/lib/hooks/useClientOnly";

export default function DailyHistory() {
  const dailyEntries = useAppStore((state) => state.dailyEntries);
  const experimentDay = useExperimentDay();
  const [showAll, setShowAll] = useState(false);
  
  // Sort entries by date (newest first)
  const sortedEntries = [...dailyEntries].sort((a, b) => 
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );
  
  const displayedEntries = showAll ? sortedEntries : sortedEntries.slice(0, 7);
  
  if (dailyEntries.length === 0) {
    return (
      <Card className="p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="h-5 w-5 text-gray-700" />
          <h3 className="text-base font-semibold text-gray-900">Daily History</h3>
        </div>
        <p className="text-sm text-gray-500">No entries yet. Start logging your daily actions!</p>
      </Card>
    );
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    }
  };

  return (
    <Card className="p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-gray-700" />
          <h3 className="text-base font-semibold text-gray-900">Daily History</h3>
        </div>
        <span className="text-xs text-gray-500">{dailyEntries.length} days</span>
      </div>
      
      <div className="space-y-2">
        {displayedEntries.map((entry) => {
          const hasProtocol = entry.eveningReflection?.protocolFollowed;
          const hasDecision = !!entry.middayDecision;
          const hasReflection = !!entry.eveningReflection;
          
          return (
            <div
              key={entry.date}
              className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 border border-gray-100"
            >
              <div className="flex items-center gap-3 flex-1">
                <div className="flex items-center gap-1.5">
                  {hasProtocol ? (
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                  ) : (
                    <Circle className="h-4 w-4 text-gray-300" />
                  )}
                  {hasDecision && (
                    <CheckCircle2 className="h-4 w-4 text-blue-500" />
                  )}
                  {hasReflection && (
                    <CheckCircle2 className="h-4 w-4 text-purple-500" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{formatDate(entry.date)}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    {hasProtocol && (
                      <span className="text-xs text-gray-500">Protocol</span>
                    )}
                    {hasDecision && (
                      <span className="text-xs text-gray-500">Decision</span>
                    )}
                    {hasReflection && (
                      <span className="text-xs text-gray-500">Reflection</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {sortedEntries.length > 7 && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-3 text-xs text-blue-600 hover:text-blue-700 font-medium"
        >
          {showAll ? "Show less" : `Show all ${sortedEntries.length} days`}
        </button>
      )}
    </Card>
  );
}

