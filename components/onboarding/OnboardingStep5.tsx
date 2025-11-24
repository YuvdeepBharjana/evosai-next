"use client";

import type { GuidanceStyle } from "@/types/onboarding";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const options: GuidanceStyle[] = [
  "Direct and honest – I prefer tough love",
  "Balanced – challenge me, but with encouragement",
  "Gentle and reflective – I need empathy first",
];

interface Props {
  value?: GuidanceStyle;
  onChange: (value: GuidanceStyle) => void;
}

export default function OnboardingStep5({ value, onChange }: Props) {
  return (
    <div>
      <Badge variant="secondary" className="mb-4">
        I'll adapt how I speak to you from here
      </Badge>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        How do you prefer to be guided?
      </h2>
      <div className="space-y-3">
        {options.map((option) => (
          <Button
            key={option}
            variant={value === option ? "default" : "outline"}
            className="w-full justify-start text-left h-auto py-4"
            onClick={() => onChange(option)}
          >
            {option}
          </Button>
        ))}
      </div>
    </div>
  );
}

