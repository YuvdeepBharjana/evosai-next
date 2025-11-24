"use client";

import type { DecisionStyle } from "@/types/onboarding";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const options: DecisionStyle[] = [
  "I trust my instincts",
  "I analyze data and logic",
  "I ask for advice from people I trust",
  "I procrastinate until I have no choice",
  "I act fast and fix things later",
];

interface Props {
  value?: DecisionStyle;
  onChange: (value: DecisionStyle) => void;
}

export default function OnboardingStep2({ value, onChange }: Props) {
  return (
    <div>
      <Badge variant="secondary" className="mb-4">
        Every decision shows what you value most
      </Badge>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        How do you usually make big decisions?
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

