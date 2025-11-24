"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useAppStore, type IdentitySurveyAnswer } from "@/store/useAppStore";
import { IDENTITY_SURVEY_SECTIONS, TOTAL_SURVEY_QUESTIONS, type SurveyQuestion } from "@/lib/identity-survey";
import Link from "next/link";
import Logo from "@/components/ui/Logo";
import LearningProgressBar from "./LearningProgressBar";

export default function DeepIdentitySurvey() {
  const router = useRouter();
  const identitySurveyAnswers = useAppStore((state) => state.identitySurveyAnswers);
  const setIdentitySurveyAnswers = useAppStore((state) => state.setIdentitySurveyAnswers);
  const markIdentitySurveyComplete = useAppStore((state) => state.markIdentitySurveyComplete);
  
  const [currentSectionIndex, setCurrentSectionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  // Load existing answers from store
  useEffect(() => {
    const existingAnswers: Record<string, string> = {};
    identitySurveyAnswers.forEach((ans) => {
      existingAnswers[ans.id] = ans.answer;
    });
    setAnswers(existingAnswers);
  }, [identitySurveyAnswers]);

  const currentSection = IDENTITY_SURVEY_SECTIONS[currentSectionIndex];
  const totalSections = IDENTITY_SURVEY_SECTIONS.length;

  // Calculate progress
  const questionsInPreviousSections = IDENTITY_SURVEY_SECTIONS.slice(0, currentSectionIndex).reduce(
    (sum, section) => sum + section.questions.length,
    0
  );
  const currentQuestionStart = questionsInPreviousSections + 1;
  const currentQuestionEnd = questionsInPreviousSections + currentSection.questions.length;

  const canProceed = () => {
    return currentSection.questions.every((q) => answers[q.id]?.trim());
  };

  const handleAnswerChange = (questionId: string, value: string) => {
    const updatedAnswers = { ...answers, [questionId]: value };
    setAnswers(updatedAnswers);

    // Save to store on each change (triggers learning progress bar update)
    const surveyAnswers: IdentitySurveyAnswer[] = Object.entries(updatedAnswers)
      .filter(([_, answer]) => answer?.trim())
      .map(([id, answer]) => {
        // Find the question to get section
        for (const section of IDENTITY_SURVEY_SECTIONS) {
          const question = section.questions.find((q) => q.id === id);
          if (question) {
            return {
              id,
              section: section.title,
              question: question.question,
              answer: answer,
            };
          }
        }
        return null;
      })
      .filter((ans): ans is IdentitySurveyAnswer => ans !== null);

    setIdentitySurveyAnswers(surveyAnswers);
  };

  // Calculate answered questions count for progress bar
  const answeredCount = Object.values(answers).filter(a => a?.trim()).length;

  const handleNext = () => {
    if (currentSectionIndex < totalSections - 1) {
      setCurrentSectionIndex((prev) => prev + 1);
      // Scroll to top
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    if (currentSectionIndex > 0) {
      setCurrentSectionIndex((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleFinish = () => {
    // Ensure all answers are saved
    const allAnswers: IdentitySurveyAnswer[] = IDENTITY_SURVEY_SECTIONS.flatMap((section) =>
      section.questions
        .filter((q) => answers[q.id]?.trim())
        .map((q) => ({
          id: q.id,
          section: section.title,
          question: q.question,
          answer: answers[q.id],
        }))
    );

    setIdentitySurveyAnswers(allAnswers);
    markIdentitySurveyComplete();
    router.push("/welcome");
  };

  const renderQuestion = (question: SurveyQuestion, index: number) => {
    const questionId = question.id;
    const currentAnswer = answers[questionId] || "";

    if (question.type === "multiple-choice" && question.options) {
      return (
        <div key={questionId} className="space-y-3">
          <Label htmlFor={questionId} className="text-base font-medium text-gray-900 block">
            {index + 1}. {question.question}
          </Label>
          <RadioGroup
            value={currentAnswer}
            onValueChange={(value) => handleAnswerChange(questionId, value)}
            className="space-y-3"
          >
            {question.options.map((option, optIdx) => (
              <div
                key={optIdx}
                className={`flex items-center space-x-3 p-4 rounded-xl border-2 transition-all duration-300 cursor-pointer ${
                  currentAnswer === option
                    ? "border-blue-500 bg-blue-50 shadow-sm"
                    : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                }`}
                onClick={() => handleAnswerChange(questionId, option)}
              >
                <RadioGroupItem value={option} id={`${questionId}-${optIdx}`} />
                <Label
                  htmlFor={`${questionId}-${optIdx}`}
                  className="flex-1 cursor-pointer text-sm leading-relaxed"
                >
                  {option}
                </Label>
              </div>
            ))}
          </RadioGroup>
          {currentAnswer === "Other (describe below)" && (
            <Textarea
              placeholder="Please describe..."
              value={answers[`${questionId}_other`] || ""}
              onChange={(e) => {
                const otherValue = e.target.value;
                setAnswers(prev => ({ ...prev, [`${questionId}_other`]: otherValue }));
                if (otherValue.trim()) {
                  handleAnswerChange(questionId, `Other: ${otherValue}`);
                } else {
                  handleAnswerChange(questionId, "Other (describe below)");
                }
              }}
              className="min-h-[80px] rounded-xl border-slate-200 mt-2"
            />
          )}
        </div>
      );
    }

    if (question.type === "scale" && question.scaleLabels) {
      return (
        <div key={questionId} className="space-y-3">
          <Label htmlFor={questionId} className="text-base font-medium text-gray-900 block">
            {index + 1}. {question.question}
          </Label>
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
              <span>{question.scaleLabels.min}</span>
              <span>{question.scaleLabels.max}</span>
            </div>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => handleAnswerChange(questionId, num.toString())}
                  className={`flex-1 py-3 rounded-xl border-2 font-semibold text-sm transition-all duration-300 ${
                    currentAnswer === num.toString()
                      ? "border-blue-500 bg-blue-500 text-white scale-110 shadow-md"
                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
            {currentAnswer && (
              <p className="text-sm text-gray-600 text-center">
                You selected: <span className="font-semibold text-gray-900">{currentAnswer}/10</span>
              </p>
            )}
          </div>
        </div>
      );
    }

    // Default: textarea
    return (
      <div key={questionId} className="space-y-3">
        <Label htmlFor={questionId} className="text-base font-medium text-gray-900 block">
          {index + 1}. {question.question}
        </Label>
        <Textarea
          id={questionId}
          value={currentAnswer}
          onChange={(e) => handleAnswerChange(questionId, e.target.value)}
          placeholder="Type your answer here..."
          className="min-h-[120px] rounded-xl border-slate-200 text-base leading-relaxed"
        />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30">
      {/* Learning Progress Bar - Fixed at top */}
      <LearningProgressBar answeredCount={answeredCount} totalQuestions={TOTAL_SURVEY_QUESTIONS} />
      
      <div className="mx-auto max-w-4xl px-4 pt-24 pb-12">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center space-x-2 mb-6 group">
            <Logo variant="full" size="lg" className="group-hover:scale-105 transition-transform duration-200" />
          </Link>
          
          <h1 className="text-4xl font-semibold text-gray-900 mb-3">Deep Identity Survey</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Before we begin, I need to see the full picture of who you are and who you're becoming.
            This survey helps me understand your identity beyond a single focus area.
          </p>
        </div>

        {/* Section Progress */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-medium text-gray-700">
              Section {currentSectionIndex + 1} of {totalSections} · Questions {currentQuestionStart}–{currentQuestionEnd} of {TOTAL_SURVEY_QUESTIONS}
            </span>
            <span className="text-sm text-gray-500">
              {answeredCount} answered · {Math.round(((answeredCount / TOTAL_SURVEY_QUESTIONS) * 100))}% complete
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-500 ease-out"
              style={{ width: `${(answeredCount / TOTAL_SURVEY_QUESTIONS) * 100}%` }}
            />
          </div>
        </div>

        {/* Section Card */}
        <Card className="rounded-3xl border border-slate-200/60 bg-white/80 p-8 md:p-12 shadow-md mb-8">
          {/* Section Header */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">{currentSection.title}</h2>
            <p className="text-sm text-gray-500">
              {currentSection.subtitle || "Take your time. Answer honestly, not ideally."}
            </p>
          </div>

          {/* Questions */}
          <div className="space-y-8">
            {currentSection.questions.map((question, index) => 
              renderQuestion(question, index)
            )}
          </div>

          {/* Navigation */}
          <div className="flex justify-between mt-12 pt-8 border-t border-gray-100">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentSectionIndex === 0}
              className="rounded-full px-6 py-2.5"
            >
              Back
            </Button>
            {currentSectionIndex < totalSections - 1 ? (
              <Button
                onClick={handleNext}
                disabled={!canProceed()}
                className="rounded-full px-6 py-2.5"
                size="lg"
              >
                Next Section
              </Button>
            ) : (
              <Button
                onClick={handleFinish}
                disabled={!canProceed()}
                className="rounded-full px-6 py-2.5"
                size="lg"
              >
                Complete Survey
              </Button>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

