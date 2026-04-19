import { QuizLayout } from '@/components/QuizLayout';
import { StartForm } from '@/components/StartForm';

export default function StartPage() {
  return (
    <QuizLayout className="bg-stone-50 dark:bg-zinc-900">
      <StartForm />
    </QuizLayout>
  );
}
