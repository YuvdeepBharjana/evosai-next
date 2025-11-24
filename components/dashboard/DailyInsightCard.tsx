"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronDown, ChevronUp } from "lucide-react";

type DailyInsightCardProps = {
  title?: string;
  summary: string; // short 2–3 sentence version
  details: React.ReactNode; // full long-form content (existing text & sections)
};

export function DailyInsightCard({ 
  title = "Daily Cognitive Session", 
  summary, 
  details 
}: DailyInsightCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card className="p-4 sm:p-6 space-y-3">
      <div className="flex flex-col gap-1">
        <div className="text-xs font-medium text-muted-foreground">
          {title}
        </div>
        <p className="text-sm leading-relaxed text-foreground">
          {summary}
        </p>
      </div>
      {expanded && (
        <div className="pt-2 border-t border-border text-sm leading-relaxed space-y-2">
          {details}
        </div>
      )}
      <div className="flex justify-between items-center pt-1">
        <Button
          variant="ghost"
          size="sm"
          className="px-0 text-xs"
          onClick={() => setExpanded((v) => !v)}
        >
          {expanded ? (
            <>
              Show less <ChevronUp className="h-3 w-3 ml-1" />
            </>
          ) : (
            <>
              Show full breakdown <ChevronDown className="h-3 w-3 ml-1" />
            </>
          )}
        </Button>
      </div>
    </Card>
  );
}

