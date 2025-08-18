export interface ColorPlate {
  id: number;
  name: string;
  description: string;
  correctAnswers: {
    normal: string[];
    protan: string[];
    deutan: string[];
    tritan: string[];
  };
  colors: {
    background: string[];
    number: string[];
  };
  numberPattern: number[][];
  difficulty: 'easy' | 'medium' | 'hard';
  medicalNote: string;
}

export interface RealTimeAnalysis {
  currentAnswer: string;
  confidenceLevel: number; // 0-100%
  likelyDeficiency: string | null;
  recommendedAction: string;
  partialMatch: boolean;
  responseTime: number;
}

export interface PlateResult {
  plateId: string;
  userAnswer: string | null;
  correctAnswers: {
    normal: string[];
    protan: string[];
    deutan: string[];
    tritan: string[];
  };
  isCorrect: boolean;
  deficiencyType?: string;
  timeTaken: number;
}

export interface TestSession {
  id: string;
  timestamp: Date;
  results: PlateResult[];
  classification: ColorVisionType;
  accuracy: number;
  totalTime: number;
  recommendationsShown: boolean;
}

export type ColorVisionType = 
  | 'normal'
  | 'protanomaly'
  | 'protanopia'
  | 'deuteranomaly'
  | 'deuteranopia'
  | 'tritanomaly'
  | 'tritanopia'
  | 'monochromacy';

export interface TestConfig {
  plateCount: number;
  timePerPlate: number;
  showTimer: boolean;
  allowRetake: boolean;
  difficulty: 'quick' | 'standard' | 'comprehensive';
}

export interface ColorVisionResult {
  type: ColorVisionType;
  severity: 'mild' | 'moderate' | 'strong' | 'complete';
  confidence: number;
  affectedColors: string[];
  prevalence: string;
  description: string;
  recommendations: string[];
  dailyImpact: string[];
}

export interface DotPattern {
  x: number;
  y: number;
  radius: number;
  color: string;
  isNumberDot: boolean;
}

export interface CanvasConfig {
  width: number;
  height: number;
  centerX: number;
  centerY: number;
  plateRadius: number;
  dotCount: number;
  minDotSize: number;
  maxDotSize: number;
}
