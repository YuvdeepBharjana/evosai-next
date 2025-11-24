"use client";

import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";

interface Props {
  value?: string;
  onChange: (value: string) => void;
}

export default function OnboardingStep4({ value, onChange }: Props) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        If EvosAI could help you achieve one thing in the next 90 days, what would it be?
      </h2>
      <Textarea
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Describe your goal or milestone..."
        className="min-h-[200px] text-base"
      />
      <Card className="mt-4 p-4 bg-blue-50 border-blue-200">
        <p className="text-sm text-gray-700">
          <strong>This becomes your first milestone</strong> — measurable and personal.
        </p>
      </Card>
    </div>
  );
}

