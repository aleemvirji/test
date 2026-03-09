'use client';

import { useState } from 'react';
import FileUpload from '@/components/FileUpload';
import AnalysisProgress from '@/components/AnalysisProgress';
import DiligenceReportView from '@/components/DiligenceReport';
import { UploadedDocument, DiligenceReport, AnalysisState } from '@/types';

export default function Home() {
  const [state, setState] = useState<AnalysisState>({
    status: 'idle',
    progress: 0,
    documents: [],
  });

  async function handleUpload(files: File[]) {
    setState((prev) => ({ ...prev, status: 'uploading' }));

    const formData = new FormData();
    for (const file of files) {
      formData.append('files', file);
    }

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || 'Upload failed');

      setState((prev) => ({
        ...prev,
        status: 'idle',
        documents: [...prev.documents, ...data.documents],
      }));
    } catch (error) {
      setState((prev) => ({
        ...prev,
        status: 'error',
        error: error instanceof Error ? error.message : 'Upload failed',
      }));
    }
  }

  async function handleRemoveDocument(id: string) {
    await fetch(`/api/documents?id=${id}`, { method: 'DELETE' });
    setState((prev) => ({
      ...prev,
      documents: prev.documents.filter((d) => d.id !== id),
    }));
  }

  async function handleClearAll() {
    await fetch('/api/documents?id=all', { method: 'DELETE' });
    setState((prev) => ({ ...prev, documents: [] }));
  }

  async function handleAnalyze() {
    setState((prev) => ({
      ...prev,
      status: 'analyzing',
      progress: 0,
      currentStep: 'Preparing documents for analysis...',
    }));

    // Simulate progress steps
    const steps = [
      { progress: 15, step: 'Parsing and extracting document content...' },
      { progress: 30, step: 'Analyzing financial statements and metrics...' },
      { progress: 50, step: 'Evaluating market position and competitive landscape...' },
      { progress: 65, step: 'Reviewing legal documents and compliance...' },
      { progress: 80, step: 'Assessing team and organizational structure...' },
      { progress: 90, step: 'Identifying risks and generating recommendations...' },
    ];

    const progressInterval = setInterval(() => {
      setState((prev) => {
        const nextStep = steps.find((s) => s.progress > prev.progress);
        if (nextStep) {
          return { ...prev, progress: nextStep.progress, currentStep: nextStep.step };
        }
        return prev;
      });
    }, 3000);

    try {
      const res = await fetch('/api/analyze', { method: 'POST' });
      const data = await res.json();

      clearInterval(progressInterval);

      if (!res.ok) throw new Error(data.error || 'Analysis failed');

      setState((prev) => ({
        ...prev,
        status: 'complete',
        progress: 100,
        report: data.report,
      }));
    } catch (error) {
      clearInterval(progressInterval);
      setState((prev) => ({
        ...prev,
        status: 'error',
        error: error instanceof Error ? error.message : 'Analysis failed',
      }));
    }
  }

  function handleNewAnalysis() {
    handleClearAll();
    setState({
      status: 'idle',
      progress: 0,
      documents: [],
    });
  }

  return (
    <div className="app-container">
      <header className="header">
        <h1>Investment Diligence Analyzer</h1>
        <p>Upload your data room documents and get AI-powered investment analysis</p>
      </header>

      {state.status === 'error' && (
        <div className="error-container">
          <h3>Error</h3>
          <p>{state.error}</p>
          <button
            className="btn btn-primary"
            style={{ marginTop: '1rem' }}
            onClick={() => setState((prev) => ({ ...prev, status: 'idle', error: undefined }))}
          >
            Try Again
          </button>
        </div>
      )}

      {state.status === 'complete' && state.report ? (
        <DiligenceReportView report={state.report} onNewAnalysis={handleNewAnalysis} />
      ) : state.status === 'analyzing' ? (
        <AnalysisProgress progress={state.progress} currentStep={state.currentStep} />
      ) : (
        <>
          <FileUpload
            documents={state.documents}
            onUpload={handleUpload}
            onRemove={handleRemoveDocument}
            onClearAll={handleClearAll}
            disabled={state.status === 'uploading'}
          />

          {state.documents.length > 0 && (
            <div style={{ textAlign: 'center', marginTop: '2rem' }}>
              <button
                className="btn btn-primary"
                onClick={handleAnalyze}
                disabled={state.status === 'uploading'}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
                Run Diligence Analysis
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
