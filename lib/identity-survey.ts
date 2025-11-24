/**
 * Deep Identity Survey - 35 Questions
 * 7 sections, 5 questions each
 */

export type QuestionType = "multiple-choice" | "textarea" | "scale";

export type SurveyQuestion = {
  id: string;
  question: string;
  type: QuestionType;
  options?: string[]; // For multiple choice
  scaleLabels?: { min: string; max: string }; // For scale questions
};

export type SurveySection = {
  id: string;
  title: string;
  subtitle?: string;
  questions: SurveyQuestion[];
};

export const IDENTITY_SURVEY_SECTIONS: SurveySection[] = [
  {
    id: "core-identity",
    title: "Core Identity",
    subtitle: "Understanding who you are and who you're becoming",
    questions: [
      {
        id: "core-1",
        question: "When you describe yourself to someone new, what are the first 3 labels you use?",
        type: "textarea",
      },
      {
        id: "core-2",
        question: "What do you want to be known for 5 years from now?",
        type: "multiple-choice",
        options: [
          "A leader in my field",
          "Someone who makes a real impact",
          "A creative innovator",
          "A person of integrity and character",
          "Someone who helps others succeed",
          "A master of my craft",
          "Other (describe below)"
        ],
      },
      {
        id: "core-3",
        question: "What parts of your current identity feel outdated or misaligned with where you're going?",
        type: "textarea",
      },
      {
        id: "core-4",
        question: "Where do you feel like you're 'underperforming your potential' the most?",
        type: "multiple-choice",
        options: [
          "Career/Professional growth",
          "Personal relationships",
          "Health and fitness",
          "Financial decisions",
          "Creative expression",
          "Learning and knowledge",
          "Emotional intelligence",
          "Other"
        ],
      },
      {
        id: "core-5",
        question: "If someone close to you described your character honestly, what strengths and flaws would they list?",
        type: "textarea",
      },
    ],
  },
  {
    id: "goals-fears",
    title: "Goals & Fears",
    subtitle: "Understanding what drives you and what holds you back",
    questions: [
      {
        id: "goals-1",
        question: "What is the most important goal you're pursuing right now?",
        type: "multiple-choice",
        options: [
          "Career advancement or business growth",
          "Financial independence or wealth building",
          "Health and physical transformation",
          "Building meaningful relationships",
          "Creative or artistic achievement",
          "Personal development and self-mastery",
          "Making a positive impact on others",
          "Other"
        ],
      },
      {
        id: "goals-2",
        question: "If you failed at that goal completely, what would you be most afraid of losing?",
        type: "multiple-choice",
        options: [
          "Respect from others",
          "Self-respect and confidence",
          "Financial security",
          "Future opportunities",
          "Time and effort already invested",
          "The identity I'm building",
          "Hope for the future",
          "Other"
        ],
      },
      {
        id: "goals-3",
        question: "How much of your ambition is driven by fear versus genuine desire?",
        type: "scale",
        scaleLabels: { min: "Mostly fear", max: "Mostly genuine desire" },
      },
      {
        id: "goals-4",
        question: "Which area of your life do you secretly fear will never change?",
        type: "multiple-choice",
        options: [
          "My career trajectory",
          "My financial situation",
          "My health and fitness",
          "My relationships",
          "My emotional patterns",
          "My procrastination habits",
          "My self-confidence",
          "Other"
        ],
      },
      {
        id: "goals-5",
        question: "What outcome would make you feel like all of this effort was worth it?",
        type: "textarea",
      },
    ],
  },
  {
    id: "habits-discipline",
    title: "Habits & Discipline",
    subtitle: "Understanding your patterns and consistency",
    questions: [
      {
        id: "habits-1",
        question: "Which 2–3 habits are currently helping you the most?",
        type: "multiple-choice",
        options: [
          "Morning routine or ritual",
          "Exercise or physical activity",
          "Meditation or mindfulness",
          "Reading or learning",
          "Planning and organization",
          "Social connection",
          "Creative practice",
          "Other"
        ],
      },
      {
        id: "habits-2",
        question: "Which 2–3 habits are clearly holding you back but you keep repeating?",
        type: "multiple-choice",
        options: [
          "Procrastination or avoidance",
          "Social media or screen time",
          "Poor sleep schedule",
          "Unhealthy eating patterns",
          "Negative self-talk",
          "Avoiding difficult conversations",
          "Overcommitting or saying yes too much",
          "Other"
        ],
      },
      {
        id: "habits-3",
        question: "On a scale from 1–10, how consistent are you at keeping promises to yourself?",
        type: "scale",
        scaleLabels: { min: "1 - Rarely keep promises", max: "10 - Always keep promises" },
      },
      {
        id: "habits-4",
        question: "When you break a promise to yourself, what usually happens next?",
        type: "multiple-choice",
        options: [
          "I feel guilty and try harder next time",
          "I make excuses and justify it",
          "I give up on that goal entirely",
          "I feel disappointed but move on",
          "I analyze what went wrong",
          "I don't think about it much",
          "Other"
        ],
      },
      {
        id: "habits-5",
        question: "What does a 'disciplined version of you' actually look like day-to-day?",
        type: "textarea",
      },
    ],
  },
  {
    id: "decisions-stress",
    title: "Decisions & Stress",
    subtitle: "Understanding how you make choices under pressure",
    questions: [
      {
        id: "decisions-1",
        question: "What type of decision do you struggle with the most?",
        type: "multiple-choice",
        options: [
          "Financial decisions",
          "Career or professional choices",
          "Relationship decisions",
          "Health and lifestyle choices",
          "Time management decisions",
          "Creative or artistic choices",
          "All of the above equally",
          "Other"
        ],
      },
      {
        id: "decisions-2",
        question: "What is your default reaction when you feel overloaded or stressed?",
        type: "multiple-choice",
        options: [
          "I shut down and avoid decisions",
          "I make quick, impulsive choices",
          "I overthink and analyze everything",
          "I seek advice from others",
          "I take a break and come back to it",
          "I push through and make a decision anyway",
          "I get emotional and reactive",
          "Other"
        ],
      },
      {
        id: "decisions-3",
        question: "Describe a recent decision you regret and why you regret it.",
        type: "textarea",
      },
      {
        id: "decisions-4",
        question: "When you're emotional, what patterns show up in your choices?",
        type: "multiple-choice",
        options: [
          "I become more impulsive",
          "I become more cautious",
          "I avoid making decisions",
          "I make decisions to please others",
          "I make decisions to prove something",
          "I don't notice a pattern",
          "Other"
        ],
      },
      {
        id: "decisions-5",
        question: "What would a 'high-quality decision process' look like for you in practice?",
        type: "textarea",
      },
    ],
  },
  {
    id: "environment-relationships",
    title: "Environment & Relationships",
    subtitle: "Understanding how your surroundings and people shape you",
    questions: [
      {
        id: "env-1",
        question: "Who in your life raises your standards just by being around them?",
        type: "multiple-choice",
        options: [
          "A mentor or coach",
          "A close friend",
          "A family member",
          "A colleague or peer",
          "A romantic partner",
          "I don't have someone like this",
          "Multiple people",
          "Other"
        ],
      },
      {
        id: "env-2",
        question: "Who in your life lowers your standards or pulls you into behaviors you don't respect?",
        type: "multiple-choice",
        options: [
          "A friend or social group",
          "A family member",
          "A colleague or peer",
          "A romantic partner",
          "Online communities or social media",
          "I don't have this issue",
          "Multiple people",
          "Other"
        ],
      },
      {
        id: "env-3",
        question: "How aligned is your physical environment (room, desk, phone, apps) with the person you want to become?",
        type: "scale",
        scaleLabels: { min: "1 - Completely misaligned", max: "10 - Perfectly aligned" },
      },
      {
        id: "env-4",
        question: "Where do you feel most like your future self?",
        type: "multiple-choice",
        options: [
          "At work or in my professional space",
          "In nature or outdoors",
          "At home in my personal space",
          "In a creative or artistic environment",
          "During exercise or physical activity",
          "In social settings with like-minded people",
          "I don't feel like my future self yet",
          "Other"
        ],
      },
      {
        id: "env-5",
        question: "Where do you feel most like your old self?",
        type: "textarea",
      },
    ],
  },
  {
    id: "self-story-beliefs",
    title: "Self-Story & Beliefs",
    subtitle: "Understanding the stories you tell yourself",
    questions: [
      {
        id: "story-1",
        question: "What story do you tell yourself about why you are the way you are?",
        type: "textarea",
      },
      {
        id: "story-2",
        question: "What belief about yourself have you outgrown, but still act as if it's true?",
        type: "multiple-choice",
        options: [
          "I'm not good enough",
          "I'm not smart enough",
          "I'm not disciplined enough",
          "I'm not creative enough",
          "I'm not worthy of success",
          "I always fail at this",
          "I don't have what it takes",
          "Other"
        ],
      },
      {
        id: "story-3",
        question: "What do you believe you 'always' or 'never' can do?",
        type: "textarea",
      },
      {
        id: "story-4",
        question: "If you removed all excuses, what would change first in your life?",
        type: "multiple-choice",
        options: [
          "My career or business",
          "My health and fitness",
          "My relationships",
          "My financial situation",
          "My daily habits",
          "My emotional patterns",
          "My creative projects",
          "Other"
        ],
      },
      {
        id: "story-5",
        question: "What does 'deserving success' mean to you?",
        type: "textarea",
      },
    ],
  },
  {
    id: "risk-ambition-future",
    title: "Risk, Ambition & Future Self",
    subtitle: "Understanding your relationship with risk and your future vision",
    questions: [
      {
        id: "future-1",
        question: "When was the last time you took a real risk for your future?",
        type: "multiple-choice",
        options: [
          "Within the last month",
          "Within the last 3 months",
          "Within the last year",
          "More than a year ago",
          "I can't remember",
          "I rarely take risks",
          "I take calculated risks regularly",
          "Other"
        ],
      },
      {
        id: "future-2",
        question: "Where are you playing smaller than you know you could?",
        type: "multiple-choice",
        options: [
          "In my career or business",
          "In my relationships",
          "In my creative pursuits",
          "In my financial decisions",
          "In my health and fitness",
          "In my learning and growth",
          "In my leadership or influence",
          "Other"
        ],
      },
      {
        id: "future-3",
        question: "Describe your future self 3 years from now as if it already happened.",
        type: "textarea",
      },
      {
        id: "future-4",
        question: "What would this future self be disappointed about if you don't change now?",
        type: "textarea",
      },
      {
        id: "future-5",
        question: "If I (EVOS) could help you re-engineer ONE part of your identity first, what should it be?",
        type: "multiple-choice",
        options: [
          "My relationship with discipline and consistency",
          "My decision-making process",
          "My emotional patterns and reactions",
          "My relationship with risk and failure",
          "My self-confidence and self-worth",
          "My ability to follow through",
          "My relationship with time and priorities",
          "Other"
        ],
      },
    ],
  },
];

// Helper to get all questions flattened
export function getAllSurveyQuestions(): Array<{ id: string; section: string; question: string }> {
  const questions: Array<{ id: string; section: string; question: string }> = [];
  
  IDENTITY_SURVEY_SECTIONS.forEach((section) => {
    section.questions.forEach((q) => {
      questions.push({
        id: q.id,
        section: section.title,
        question: q.question,
      });
    });
  });
  
  return questions;
}

// Helper to get total question count
export const TOTAL_SURVEY_QUESTIONS = IDENTITY_SURVEY_SECTIONS.reduce(
  (sum, section) => sum + section.questions.length,
  0
);

