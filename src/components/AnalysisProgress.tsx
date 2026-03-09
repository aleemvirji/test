'use client';

interface AnalysisProgressProps {
  progress: number;
  currentStep?: string;
}

export default function AnalysisProgress({ progress, currentStep }: AnalysisProgressProps) {
  return (
    <div className="progress-container">
      <div className="spinner" />
      <h3>Analyzing Data Room</h3>
      <div className="progress-bar-track">
        <div className="progress-bar-fill" style={{ width: `${progress}%` }} />
      </div>
      {currentStep && <p className="progress-step">{currentStep}</p>}
    </div>
  );
}
