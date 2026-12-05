export type Language = 'en' | 'bn';

export interface BilingualText {
  en: string;
  bn: string;
}

export type StudyCategory = 'all' | 'classroom' | 'coding' | 'outdoor';

export interface StudyStory {
  id: string;
  indexLabel: string;
  category: Exclude<StudyCategory, 'all'>;
  categoryLabel: BilingualText;
  title: BilingualText;
  summary: BilingualText;
  imageSrc: string;
  imageAlt: BilingualText;
  studySteps: BilingualText[];
  scheduleWindow: BilingualText;
}

export interface DailyStage {
  id: string;
  stepNumber: string;
  time: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  methodDetail: BilingualText;
  studentRole: BilingualText;
  keyHabit: BilingualText;
  quickCheckQuestion: BilingualText;
  quickCheckOptions: BilingualText[];
  correctIndex: number;
}

export type QuestionType = 'multiple_choice' | 'quiz' | 'rating' | 'short_text';

export interface SurveyQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  required: boolean;
  options?: string[];
  correctOptionIndex?: number;
}

export interface SurveyConfig {
  id: string;
  title: string;
  description: string;
  sessionDate: string;
  hostName: string;
  questions: SurveyQuestion[];
}

export type RespondentRole = 'Class 8 Student' | 'Student' | 'Teacher' | 'Workshop Guest';

export interface SurveyResponse {
  id: string;
  respondentName: string;
  role: RespondentRole;
  submittedAt: string;
  answers: Record<string, string | number>;
}
