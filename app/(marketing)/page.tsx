import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Logo from "@/components/ui/Logo";

export default function LandingPage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5 lg:gap-16">
          {/* Left Column */}
          <div className="lg:col-span-3">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Join the EVOS.AI 30-Day Cognitive Optimization Experiment
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              We're testing a personalized AI system that adapts to your psychology and builds a daily performance protocol around you.
            </p>
            <div className="mt-10">
              <Link href="/auth">
                <Button size="lg" className="text-lg px-8 py-6">
                  Start the 5-Question Blueprint
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-2">
            <Card className="p-8 h-full flex flex-col items-center justify-center border-2 border-gray-200 rounded-xl">
              <div className="mb-4">
                <Logo variant="icon" size="xl" className="hover:scale-105 transition-transform duration-200" />
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-500 mt-4">Founding Cohort · Limited early access</p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Middle Explanation */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Evos is a cognitive operating system
          </h2>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            It analyzes your habits, decision-making patterns, emotional responses, and performance tendencies to generate a personalized protocol.
          </p>
        </div>
      </section>

      {/* What You Get Section */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-12">
            What You Get During the 30-Day Experiment
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="p-8 border-2 border-gray-200 rounded-xl">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Personalized EVOS Protocol
              </h3>
              <p className="text-gray-600 leading-relaxed">
                EVOS analyzes your answers and builds a cognitive protocol around your habits, discipline level, and psychological patterns.
              </p>
            </Card>

            <Card className="p-8 border-2 border-gray-200 rounded-xl">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Daily Cognitive Guidance
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Receive daily insights, decision cues, and execution frameworks tailored to how you operate, helping you stay consistent and perform at your best.
              </p>
            </Card>

            <Card className="p-8 border-2 border-gray-200 rounded-xl">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                Founding Cohort Access
              </h3>
              <p className="text-gray-600 leading-relaxed">
                Be one of the first users shaping EVOS. Early features, direct founder access, and a permanent Founding User profile badge.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
            <p className="text-sm text-gray-600">
              Built for traders, founders, and high-intent operators.
            </p>
            <Link href="/vision">
              <Button variant="ghost" className="text-sm">
                Read the EVOS Vision →
              </Button>
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

