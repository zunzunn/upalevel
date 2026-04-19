"use server";

import { z } from 'zod';
import { 
  getQuiz, 
  getAreas, 
  getQuestions, 
  getTiers, 
  getTips,
  saveLead,
  saveSubmission
} from '@/lib/firebase';
import { quizData as fallbackData } from '@/lib/quiz-data';
import type { QuizData, Question, Tier, Tip, Submission, AreaResult, UserLead } from '@/lib/types';

// --- Type Definitions ---
const emailSchema = z.string().email("Please enter a valid email address.");

// --- Data Fetching Actions ---

export async function getQuizData(quizId: string): Promise<QuizData> {
  try {
    const [quiz, areas, questions, tiers, tips] = await Promise.all([
      getQuiz(quizId),
      getAreas(quizId),
      getQuestions(quizId),
      getTiers(quizId),
      getTips(quizId)
    ]);

    // If any of the core data is missing from Firestore, use the local fallback.
    // This makes the app functional even with an empty database.
    if (!quiz || areas.length === 0 || questions.length === 0 || tiers.length === 0) {
      console.log("Using local fallback data.");
      const fallbackQuiz = fallbackData.quiz.quiz_id === quizId ? fallbackData : null;
      if (!fallbackQuiz) throw new Error("Quiz not found in fallback data.");
      return {
        quiz: fallbackQuiz.quiz,
        areas: fallbackQuiz.areas,
        questions: fallbackQuiz.questions,
        tiers: fallbackQuiz.tiers,
        tips: fallbackQuiz.tips,
      } as QuizData;
    }

    return { quiz, areas, questions, tiers, tips };
  } catch (error) {
    console.error("Error fetching quiz data:", error);
    // On any error, attempt to return fallback data for the requested quiz
    const fallbackQuiz = fallbackData.quiz.quiz_id === quizId ? fallbackData : null;
    if (fallbackQuiz) return fallbackQuiz as QuizData;
    throw new Error(`Could not load quiz with ID: ${quizId}`);
  }
}

// --- User and Submission Actions ---

type SaveLeadResponse = {
  success: boolean;
  error?: string;
};

type SaveLeadPayload = Omit<UserLead, 'createdAt' | 'id'>;


export async function saveUserLead(payload: SaveLeadPayload): Promise<SaveLeadResponse> {
  const validation = emailSchema.safeParse(payload.email);
  if (!validation.success) {
    return { success: false, error: "Please enter a valid email address." };
  }

  try {
    await saveLead(payload as UserLead);
    return { success: true };
  } catch (error) {
    console.error("Error saving user lead:", error);
    return { success: false, error: "Could not save your information. Please try again." };
  }
}


type SubmitQuizResponse = {
  success: boolean;
  results?: AreaResult[];
  error?: string;
};

// This is the main logic for processing the quiz submission.
export async function submitQuizAction(payload: {
  quizId: string;
  userEmail: string;
  answers: { [key: string]: number };
}): Promise<SubmitQuizResponse> {
  
  const { quizId, userEmail, answers } = payload;

  if (!userEmail) {
    return { success: false, error: "User email not found." };
  }

  try {
    // 1. Fetch all necessary data for calculation
    const { areas, questions, tiers, tips } = await getQuizData(quizId);

    // 2. Calculate score for each area
    const areaScores: { [key: string]: number } = {};
    const areaTiers: { [key: string]: string } = {};

    for (const area of areas) {
      const questionsInArea = questions.filter(q => q.area_id === area.area_id);
      const maxScorePerArea = questionsInArea.length * 5; // 5 questions * 5 points max
      const userScoreForArea = questionsInArea.reduce((sum, q) => {
        return sum + (answers[q.question_id] || 0);
      }, 0);
      
      const scorePercentage = Math.round((userScoreForArea / maxScorePerArea) * 100);
      areaScores[area.area_id] = scorePercentage;
    }

    // 3. Determine tier for each area
    for (const areaId in areaScores) {
      const score = areaScores[areaId];
      const tier = tiers.find(t => score >= t.min && score <= t.max);
      areaTiers[areaId] = tier ? tier.tier : 'depleted';
    }

    // 4. Construct the final results object with tips and descriptions
    const results: AreaResult[] = areas.map(area => {
      const areaId = area.area_id;
      const score = areaScores[areaId];
      const tierName = areaTiers[areaId];
      const tierDetails = tiers.find(t => t.tier === tierName);
      const relevantTips = tips.find(t => t.area_id === areaId && t.tier === tierName)?.tips || [];

      return {
        area_id: areaId,
        name: area.name,
        score,
        tier: tierName,
        tierDescription: tierDetails?.description || "No description available.",
        tips: relevantTips
      };
    });

    // 5. Create submission document
    const submission: Submission = {
      user_email: userEmail,
      quiz_id: quizId,
      answers,
      area_scores: areaScores,
      tiers: areaTiers,
      created_at: new Date(),
    };
    await saveSubmission(submission);

    return { success: true, results };

  } catch (error) {
    console.error("Error submitting quiz:", error);
    return { success: false, error: "An unexpected error occurred while calculating your results." };
  }
}
