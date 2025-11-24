"use client";

import type { FocusArea } from "@/types/onboarding";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const options: FocusArea[] = [
  "Productivity & Focus",
  "Mental Clarity / Emotional Balance",
  "Financial Growth",
  "Relationship / Communication",
  "Health & Fitness",
  "Career or Academic Success",
  "Self-Discipline & Fitness",
];

interface Props {
  value?: FocusArea;
  onChange: (value: FocusArea) => void;
}

export default function OnboardingStep1({ value, onChange }: Props) {
  return (
    <div>
      <Badge variant="secondary" className="mb-4">
        Let's start with what matters most
      </Badge>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        What area of your life are you most interested in improving right now?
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

