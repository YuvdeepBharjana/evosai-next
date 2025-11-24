import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function VisionPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            The world is getting noisier. Your decisions can't afford to be.
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            AI is amplifying output for everyone. The edge now is not knowledge, but cognitive stability, identity alignment, and execution consistency.
          </p>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">The current reality</h2>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start">
                  <span className="mr-2 text-red-500">•</span>
                  Mental noise, not clarity
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-red-500">•</span>
                  Knowledge overload, not decision accuracy
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-red-500">•</span>
                  Motivation cycles, not identity reinforcement
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-red-500">•</span>
                  Short-term dopamine loops, not long-term evolution
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-6">What's missing</h2>
              <ul className="space-y-4 text-gray-600">
                <li className="flex items-start">
                  <span className="mr-2 text-primary">•</span>
                  No system that engineers identity
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-primary">•</span>
                  No metrics for decision quality
                </li>
                <li className="flex items-start">
                  <span className="mr-2 text-primary">•</span>
                  No OS for disciplined execution
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Category Definition */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-6">
            The Identity Engineering Operating System
          </h2>
          <p className="text-lg leading-8 text-gray-600">
            EvosAI is not a chatbot, journaling app, or habit tracker. It is an Identity Engineering OS that diagnoses identity misalignment, improves decision quality, and engineers disciplined execution over time.
          </p>
        </div>

        {/* I.C.E. Framework */}
        <div className="grid gap-8 md:grid-cols-3 mb-16">
          <Card className="p-6 text-center border-2 border-gray-200 rounded-xl">
            <div className="text-3xl font-bold text-primary mb-3">I</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Identity</h3>
            <p className="text-sm text-gray-600">Define who you must become.</p>
          </Card>
          <Card className="p-6 text-center border-2 border-gray-200 rounded-xl">
            <div className="text-3xl font-bold text-primary mb-3">C</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Clarity</h3>
            <p className="text-sm text-gray-600">Remove mental fog and optimize decisions.</p>
          </Card>
          <Card className="p-6 text-center border-2 border-gray-200 rounded-xl">
            <div className="text-3xl font-bold text-primary mb-3">E</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Execution</h3>
            <p className="text-sm text-gray-600">Install friction-driven consistency.</p>
          </Card>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-12">
            Evolution you can measure
          </h2>
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="p-8 border-2 border-gray-200 rounded-xl">
              <div className="mb-4">
                <span className="text-2xl font-bold text-gray-900">Walking Your Talk</span>
                <span className="text-sm text-gray-500 ml-2">How your actions match who you're becoming</span>
              </div>
              <p className="text-gray-600">Are your actions aligned with who you claim you want to be?</p>
            </Card>
            <Card className="p-8 border-2 border-gray-200 rounded-xl">
              <div className="mb-4">
                <span className="text-2xl font-bold text-gray-900">How You Decide</span>
                <span className="text-sm text-gray-500 ml-2">The quality of your thinking when it matters</span>
              </div>
              <p className="text-gray-600">I learn how you think through important choices and help you make better ones.</p>
            </Card>
            <Card className="p-8 border-2 border-gray-200 rounded-xl">
              <div className="mb-4">
                <span className="text-2xl font-bold text-gray-900">Your Rhythm</span>
                <span className="text-sm text-gray-500 ml-2">How you stay on track when things get hard</span>
              </div>
              <p className="text-gray-600">I learn how you recover from tough days and help you stay consistent.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="mx-auto max-w-4xl px-4 py-20 sm:px-6 lg:px-8">
        <Card className="p-12 text-center border-2 border-gray-200 rounded-xl bg-gray-50">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-4">
            Join the 30-Day Cognitive Optimization Experiment
          </h2>
          <Link href="/auth">
            <Button size="lg" className="mt-6 text-lg px-8 py-6">
              Start the 5-Question Blueprint
            </Button>
          </Link>
        </Card>
      </section>
    </div>
  );
}

