"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useAppStore } from "@/store/useAppStore";
import Logo from "@/components/ui/Logo";

export default function WelcomePage() {
  const router = useRouter();
  const hasCompletedIdentitySurvey = useAppStore((state) => state.hasCompletedIdentitySurvey);
  const name = "Operator"; // TODO: Get from auth/session

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-12">
      <div className="w-full max-w-2xl text-center">
        <Card className="p-12 border-2 border-gray-200 rounded-xl">
          <div className="flex justify-center mb-8">
            <Logo variant="icon" size="xl" className="hover:scale-105 transition-transform duration-200" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Welcome aboard, {name}. Evos has been listening.
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Based on your answers, we've started building your personalized growth profile.
          </p>
          <div className="space-y-4">
            <Button
              size="lg"
              className="text-lg px-8 py-6 rounded-full w-full"
              onClick={() => router.push("/app")}
            >
              Enter the Cognitive Dashboard
            </Button>
            
            {!hasCompletedIdentitySurvey && (
              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-3 text-center">
                  Want a deeper understanding? Complete the full identity survey.
                </p>
                <Button
                  variant="outline"
                  size="lg"
                  className="text-base px-6 py-3 rounded-full w-full"
                  onClick={() => router.push("/identity-survey")}
                >
                  Complete Full Onboarding
                </Button>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

