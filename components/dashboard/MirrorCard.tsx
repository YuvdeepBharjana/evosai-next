"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain } from "lucide-react";

export default function MirrorCard() {
  // Hard-coded patterns for now
  const patterns = [
    { label: "Morning Energy", value: "High" },
    { label: "Decision Style", value: "Analytical" },
    { label: "Focus Pattern", value: "Deep Work" },
  ];

  return (
    <Card className="p-5 rounded-2xl border border-slate-200/60 bg-white shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <Brain className="h-5 w-5 text-purple-600" />
        <h3 className="text-lg font-semibold text-gray-900">Psychological Mirror</h3>
      </div>
      <p className="text-sm text-gray-600 mb-4">
        Patterns I'm noticing about how you operate.
      </p>
      <div className="space-y-2">
        {patterns.map((pattern, idx) => (
          <div key={idx} className="flex items-center justify-between p-2 rounded-lg bg-gray-50">
            <span className="text-sm text-gray-700">{pattern.label}</span>
            <Badge variant="secondary" className="text-xs">
              {pattern.value}
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}




