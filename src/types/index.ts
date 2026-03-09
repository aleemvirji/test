export interface UploadedDocument {
  id: string;
  name: string;
  type: DocumentType;
  size: number;
  uploadedAt: string;
  content?: string;
  summary?: string;
}

export type DocumentType =
  | 'financial'
  | 'legal'
  | 'pitch_deck'
  | 'cap_table'
  | 'customer_data'
  | 'technical'
  | 'hr'
  | 'other';

export interface DiligenceCategory {
  name: string;
  score: number;
  maxScore: number;
  findings: string[];
  risks: Risk[];
  opportunities: string[];
}

export interface Risk {
  severity: 'critical' | 'high' | 'medium' | 'low';
  description: string;
  category: string;
}

export interface DiligenceReport {
  companyName: string;
  analysisDate: string;
  overallScore: number;
  recommendation: 'strong_pass' | 'pass' | 'conditional' | 'fail';
  executiveSummary: string;
  categories: DiligenceCategory[];
  risks: Risk[];
  keyMetrics: KeyMetric[];
  strengths: string[];
  weaknesses: string[];
  questionsForManagement: string[];
}

export interface KeyMetric {
  label: string;
  value: string;
  trend?: 'up' | 'down' | 'flat';
  context?: string;
}

export interface AnalysisState {
  status: 'idle' | 'uploading' | 'parsing' | 'analyzing' | 'complete' | 'error';
  progress: number;
  currentStep?: string;
  documents: UploadedDocument[];
  report?: DiligenceReport;
  error?: string;
}
