"use client";

import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";

interface Props {
  value?: string;
  onChange: (value: string) => void;
}

export default function OnboardingStep3({ value, onChange }: Props) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        What keeps you up at night?
      </h2>
      <Textarea
        value={value || ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Share what challenges or concerns occupy your thoughts..."
        className="min-h-[200px] text-base"
      />
      <Card className="mt-4 p-4 bg-blue-50 border-blue-200">
        <p className="text-sm text-gray-700">
          <strong>EvosAI learns your challenges</strong> to better guide your focus and balance.
        </p>
      </Card>
    </div>
  );
}

