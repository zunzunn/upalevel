import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { AreaResult } from '@/lib/types';

type State = {
  quizId: string;
  userEmail: string;
  answers: { [key: string]: number }; // question_id: value
  results: AreaResult[] | null;
  currentAreaIndex: number;
};

type Actions = {
  startQuiz: (quizId: string, userEmail: string) => void;
  setAnswer: (questionId: string, value: number) => void;
  setResults: (results: AreaResult[] | null) => void;
  nextArea: () => void;
  previousArea: () => void;
  reset: () => void;
};

const initialState: State = {
  quizId: '',
  userEmail: '',
  answers: {},
  results: null,
  currentAreaIndex: 0,
};

export const useQuizStore = create<State & Actions>()(
  persist(
    (set) => ({
      ...initialState,
      startQuiz: (quizId, userEmail) => set({ 
        quizId, 
        userEmail, 
        currentAreaIndex: 0, 
        answers: {}, 
        results: null 
      }),
      setAnswer: (questionId, value) =>
        set((state) => ({
          answers: { ...state.answers, [questionId]: value },
        })),
      setResults: (results) => set({ results }),
      nextArea: () => set((state) => ({ currentAreaIndex: state.currentAreaIndex + 1 })),
      previousArea: () => set((state) => ({ currentAreaIndex: state.currentAreaIndex - 1 })),
      reset: () => {
        set(initialState);
      },
    }),
    {
      name: 'life-energy-assessment-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
