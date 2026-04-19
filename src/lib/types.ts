
export type Quiz = {
  quiz_id: string;
  title: string;
  description: string;
  total_areas: number;
  questions_per_area: number;
};

export type Area = {
  area_id: string;
  quiz_id: string;
  name: string;
  order: number;
};

export type Question = {
  question_id: string;
  quiz_id: string;
  area_id: string;
  question_text: string;
  order: number;
};

export type Tier = {
  tier: string;
  min: number;
  max: number;
  description: string;
};

export type Tip = {
  area_id: string;
  tier: string;
  tips: string[];
};

export type Submission = {
  user_email: string;
  quiz_id: string;
  answers: { [key: string]: number };
  area_scores: { [key: string]: number };
  tiers: { [key: string]: string };
  created_at: Date;
};

export type UserLead = {
  name: string;
  email: string;
  phone: string;
  quizId: string;
  createdAt?: Date;
}

export type QuizData = {
  quiz: Quiz;
  areas: Area[];
  questions: Question[];
  tiers: Tier[];
  tips: Tip[];
};

export type AreaResult = {
  area_id: string;
  name: string;
  score: number;
  tier: string;
  tierDescription: string;
  tips: string[];
};

export type Answer = {
  questionId: string;
  value: number;
};

// Deprecated types from old structure, kept for reference during transition
export type OldQuizSubmission = {
  firstName: string;
  email: string;
  phone?: string;
  answers: Answer[];
};

export type CategoryScore = {
  id: string;
  title:string;
  score: number;
  interpretation: string;
};

export type EnergyState = {
  label: string;
  interpretation: string;
};

export type OldResults = {
  overallScore: number;
  energyState: EnergyState;
  categoryScores: CategoryScore[];
};
