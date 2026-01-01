
export enum StressLevel {
  LOW = 'Low',
  MODERATE = 'Moderate',
  HIGH = 'High',
  CRITICAL = 'Critical'
}

export interface CopingStrategy {
  title: string;
  description: string;
  type: 'breathing' | 'mindfulness' | 'physical' | 'creative';
}

export interface AnalysisResult {
  score: number; // 0-10
  level: StressLevel;
  dominantEmotion: string;
  summary: string;
  empatheticResponse: string;
  copingStrategies: CopingStrategy[];
  isCrisis: boolean;
}

export interface HistoryItem {
  id: string;
  timestamp: number;
  text: string;
  analysis: AnalysisResult;
}
