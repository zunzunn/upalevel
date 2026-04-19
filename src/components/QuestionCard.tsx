"use client";

import { useQuizStore } from "@/hooks/use-quiz-store";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import type { Question, Area } from "@/lib/types";

export const answerOptions = [
  { value: 1, label: "1" },
  { value: 2, label: "2" },
  { value: 3, label: "3" },
  { value: 4, label: "4" },
  { value: 5, label: "5" },
];

interface QuestionCardProps {
  area: Area;
  questions: Question[];
}

export function QuestionCard({ area, questions }: QuestionCardProps) {
  const { answers, setAnswer } = useQuizStore();

  return (
    <Card className="w-full shadow-soft animate-in fade-in-50 duration-500">
      <CardHeader>
        <CardTitle className="text-xl md:text-2xl font-headline text-center">{area.name}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        {questions.map((question, index) => (
          <div key={question.question_id}>
            <p className="font-medium mb-3 text-left">{`${index + 1}. ${question.question_text}`}</p>
            <RadioGroup
              onValueChange={(value) => setAnswer(question.question_id, parseInt(value))}
              value={answers[question.question_id]?.toString()}
              className="grid grid-cols-1 sm:grid-cols-5 gap-3"
            >
              {answerOptions.map((option) => {
                const isSelected = answers[question.question_id] === option.value;
                return (
                  <Label
                    key={option.value}
                    htmlFor={`${question.question_id}-${option.value}`}
                    className={`flex flex-col items-center justify-center rounded-md border-2 p-4 text-center text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground cursor-pointer 
                    ${isSelected ? "border-primary bg-primary/10" : "border-input"}`}
                  >
                    <RadioGroupItem
                      value={option.value.toString()}
                      id={`${question.question_id}-${option.value}`}
                      className="sr-only"
                    />
                    {option.label}
                  </Label>
                );
              })}
            </RadioGroup>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
