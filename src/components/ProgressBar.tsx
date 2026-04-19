"use client";
import { Progress } from "@/components/ui/progress";

interface ProgressBarProps {
  current: number;
  total: number;
  category?: string;
}

export function ProgressBar({ current, total, category }: ProgressBarProps) {
  const percentage = (current / total) * 100;

  return (
    <div className="w-full text-center">
      {category && <p className="text-lg font-medium text-primary mb-1">{category}</p>}
      <p className="text-sm text-muted-foreground mb-2">
        Area {current} of {total}
      </p>
      <Progress value={percentage} className="w-full" />
    </div>
  );
}
