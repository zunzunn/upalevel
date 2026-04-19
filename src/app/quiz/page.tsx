import { QuizLayout } from '@/components/QuizLayout';
import { QuizClient } from '@/components/QuizClient';
import { Suspense } from 'react';

function QuizFallback() {
  return <div>Loading Quiz...</div>
}

export default function QuizPage() {
  return (
    <QuizLayout>
      <Suspense fallback={<QuizFallback />}>
        <QuizClient />
      </Suspense>
    </QuizLayout>
  );
}
