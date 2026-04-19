"use client";

import { useState, useEffect, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useQuizStore } from "@/hooks/use-quiz-store";
import { getQuizData, submitQuizAction } from "@/app/actions";
import { ProgressBar } from "@/components/ProgressBar";
import { QuestionCard } from "@/components/QuestionCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Loader2, ServerCrash } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { QuizData, Area, Question } from "@/lib/types";

export function QuizClient() {
  const router = useRouter();
  const { toast } = useToast();
  const [isPending, startTransition] = useTransition();

  // Zustand state
  const { 
    quizId, 
    userEmail, 
    answers, 
    setResults, 
    currentAreaIndex, 
    nextArea, 
    previousArea 
  } = useQuizStore();

  // Local component state
  const [quizData, setQuizData] = useState<QuizData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!userEmail || !quizId) {
      router.replace('/start');
      return;
    }
    
    startTransition(async () => {
      try {
        const data = await getQuizData(quizId);
        setQuizData(data);
      } catch (e) {
        setError("Failed to load quiz. Please try again later.");
        console.error(e);
      }
    });
  }, [userEmail, quizId, router]);

  const handleSubmit = () => {
    startTransition(async () => {
      if (Object.keys(answers).length !== quizData?.questions.length) {
        toast({
          title: "Incomplete Quiz",
          description: "Please answer all questions before submitting.",
          variant: "destructive",
        });
        return;
      }
      
      const result = await submitQuizAction({ quizId, userEmail, answers });

      if (result.success && result.results) {
        setResults(result.results);
        router.push("/results");
      } else {
        toast({
          title: "Submission Error",
          description: result.error || "An unexpected error occurred.",
          variant: "destructive",
        });
      }
    });
  };

  if (isPending && !quizData) {
    return <div className="text-center"><Loader2 className="animate-spin mx-auto text-primary h-12 w-12"/> <p className="mt-4">Loading Quiz...</p></div>;
  }

  if (error) {
    return (
      <div className="text-center text-destructive">
        <ServerCrash className="mx-auto h-12 w-12" />
        <p className="mt-4 text-lg">{error}</p>
        <Button onClick={() => router.push('/')} variant="outline" className="mt-4">Go Home</Button>
      </div>
    );
  }
  
  if (!quizData) {
    return null; // Should be covered by loading state
  }
  
  const { areas, questions } = quizData;
  const currentArea: Area = areas[currentAreaIndex];
  const questionsInCurrentArea: Question[] = questions.filter(q => q.area_id === currentArea.area_id);

  const totalAreas = areas.length;
  const isLastArea = currentAreaIndex === totalAreas - 1;
  
  const allQuestionsInAreaAnswered = questionsInCurrentArea.every(q => answers[q.question_id]);

  return (
    <div className="flex flex-col gap-8">
      <ProgressBar
        current={currentAreaIndex + 1}
        total={totalAreas}
        category={currentArea.name}
      />
      
      <QuestionCard
        key={currentArea.area_id}
        area={currentArea}
        questions={questionsInCurrentArea}
      />

      <div className="flex justify-between items-center mt-4">
        <Button
          variant="outline"
          onClick={previousArea}
          disabled={currentAreaIndex === 0 || isPending}
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        {isLastArea ? (
          <Button onClick={handleSubmit} disabled={isPending || !allQuestionsInAreaAnswered} size="lg">
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Calculating...
              </>
            ) : (
              "Finish & See Results"
            )}
          </Button>
        ) : (
          <Button onClick={nextArea} disabled={!allQuestionsInAreaAnswered || isPending}>
            Next
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}
      </div>
    </div>
  );
}
