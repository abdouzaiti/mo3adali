
export interface Course {
  id: string;
  name: string;
  examGrade: number; // 60%
  ccGrade: number;   // 40%
  coefficient: number;
}

export interface AIAnalysis {
  summary: string;
  recommendations: string[];
  prediction: string;
}
