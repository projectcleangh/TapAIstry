import { create } from 'zustand';
import { AccessibilitySettings, DEFAULT_ACCESSIBILITY } from '../constants/theme';

// Types for tracking user progress and answers
interface UserProgress {
  currentSection: 'intro' | 'eden' | 'expulsion' | string;
  currentStep: number;
  completedSections: string[];
  gamesCompleted: {
    painting: boolean;
    jigsaw: boolean;
  };
}

interface UserAnswers {
  // The threshold question from intro - saved for later comparison
  thresholdAnswer: string | null;
  // Game choice in intro
  gameChoice: 'painting' | 'jigsaw' | null;
  // Eden section answers
  creationClimaxAnswer: number | null; // Day 1-7
  locationAnswer: string | null;
}

interface AppState {
  // Progress tracking
  progress: UserProgress;

  // User answers (saved for later sections)
  answers: UserAnswers;

  // Accessibility settings (baked in, not separate mode)
  accessibility: AccessibilitySettings;

  // Actions
  setCurrentSection: (section: string) => void;
  setCurrentStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  completeSection: (section: string) => void;

  // Game completion
  completeGame: (game: 'painting' | 'jigsaw') => void;
  setGameChoice: (choice: 'painting' | 'jigsaw') => void;

  // Answers
  setThresholdAnswer: (answer: string) => void;
  setCreationClimaxAnswer: (day: number) => void;
  setLocationAnswer: (location: string) => void;

  // Accessibility
  updateAccessibility: (settings: Partial<AccessibilitySettings>) => void;

  // Reset
  resetProgress: () => void;
}

const initialProgress: UserProgress = {
  currentSection: 'intro',
  currentStep: 0,
  completedSections: [],
  gamesCompleted: {
    painting: false,
    jigsaw: false,
  },
};

const initialAnswers: UserAnswers = {
  thresholdAnswer: null,
  gameChoice: null,
  creationClimaxAnswer: null,
  locationAnswer: null,
};

export const useAppStore = create<AppState>((set) => ({
  progress: initialProgress,
  answers: initialAnswers,
  accessibility: DEFAULT_ACCESSIBILITY,

  setCurrentSection: (section) =>
    set((state) => ({
      progress: { ...state.progress, currentSection: section, currentStep: 0 },
    })),

  setCurrentStep: (step) =>
    set((state) => ({
      progress: { ...state.progress, currentStep: step },
    })),

  nextStep: () =>
    set((state) => ({
      progress: { ...state.progress, currentStep: state.progress.currentStep + 1 },
    })),

  prevStep: () =>
    set((state) => ({
      progress: {
        ...state.progress,
        currentStep: Math.max(0, state.progress.currentStep - 1),
      },
    })),

  completeSection: (section) =>
    set((state) => ({
      progress: {
        ...state.progress,
        completedSections: [...state.progress.completedSections, section],
      },
    })),

  completeGame: (game) =>
    set((state) => ({
      progress: {
        ...state.progress,
        gamesCompleted: { ...state.progress.gamesCompleted, [game]: true },
      },
    })),

  setGameChoice: (choice) =>
    set((state) => ({
      answers: { ...state.answers, gameChoice: choice },
    })),

  setThresholdAnswer: (answer) =>
    set((state) => ({
      answers: { ...state.answers, thresholdAnswer: answer },
    })),

  setCreationClimaxAnswer: (day) =>
    set((state) => ({
      answers: { ...state.answers, creationClimaxAnswer: day },
    })),

  setLocationAnswer: (location) =>
    set((state) => ({
      answers: { ...state.answers, locationAnswer: location },
    })),

  updateAccessibility: (settings) =>
    set((state) => ({
      accessibility: { ...state.accessibility, ...settings },
    })),

  resetProgress: () =>
    set({
      progress: initialProgress,
      answers: initialAnswers,
    }),
}));
