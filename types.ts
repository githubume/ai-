export interface Landmark {
  x: number;
  y: number;
  z: number;
}

export interface FaceRatio {
  upper: number; // Forehead
  middle: number; // Nose area
  lower: number; // Chin area
  fwhr: number; // Facial Width-to-Height Ratio
}

export interface AnalysisReport {
  title: string;
  description: string;
  tags: string[];
  score: number; // 0-100
  dimensions: {
    subject: string;
    A: number; // Value for chart
    fullMark: number;
  }[];
  advice: string;
}

export enum AppState {
  INTRO = 'INTRO',
  CAMERA = 'CAMERA',
  ANALYZING = 'ANALYZING',
  RESULT = 'RESULT',
  ERROR = 'ERROR'
}

export type ScanStatus = 'idle' | 'detecting' | 'locked' | 'complete';