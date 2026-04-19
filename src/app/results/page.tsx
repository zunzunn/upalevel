import { QuizLayout } from '@/components/QuizLayout';
import { ResultsClient } from '@/components/ResultsClient';
import { Suspense } from 'react';

function ResultsFallback() {
    return <div>Calculating your results...</div>
}

export default function ResultsPage() {
  return (
    <QuizLayout>
      <Suspense fallback={<ResultsFallback/>}>
        <ResultsClient />
      </Suspense>
    </QuizLayout>
  );
}
