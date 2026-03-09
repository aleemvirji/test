'use client';

import { DiligenceReport as DiligenceReportType } from '@/types';

function getScoreColor(score: number): string {
  if (score >= 75) return 'var(--accent-green)';
  if (score >= 50) return 'var(--accent-blue)';
  if (score >= 35) return 'var(--accent-amber)';
  return 'var(--accent-red)';
}

function getRecommendationLabel(rec: string): string {
  const labels: Record<string, string> = {
    strong_pass: 'Strong Pass',
    pass: 'Pass',
    conditional: 'Conditional',
    fail: 'Fail',
  };
  return labels[rec] || rec;
}

interface DiligenceReportProps {
  report: DiligenceReportType;
  onNewAnalysis: () => void;
}

export default function DiligenceReport({ report, onNewAnalysis }: DiligenceReportProps) {
  return (
    <div>
      {/* Header */}
      <div className="report-header">
        <div className="report-title">
          <div>
            <h2>{report.companyName}</h2>
            <p style={{ color: 'var(--text-muted)', marginTop: '0.25rem' }}>
              Due Diligence Report — {report.analysisDate}
            </p>
          </div>
          <div className={`score-badge ${report.recommendation}`}>
            <span className="score-number">{report.overallScore}</span>
            <span className="score-label">{getRecommendationLabel(report.recommendation)}</span>
          </div>
        </div>
        <p className="executive-summary">{report.executiveSummary}</p>
      </div>

      {/* Key Metrics */}
      {report.keyMetrics && report.keyMetrics.length > 0 && (
        <>
          <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Key Metrics</h3>
          <div className="metrics-grid">
            {report.keyMetrics.map((metric, i) => (
              <div key={i} className="metric-card">
                <div className="metric-label">{metric.label}</div>
                <div className="metric-value">{metric.value}</div>
                {metric.trend && (
                  <div className={`metric-trend ${metric.trend}`}>
                    {metric.trend === 'up' ? '↑' : metric.trend === 'down' ? '↓' : '→'}{' '}
                    {metric.trend}
                  </div>
                )}
                {metric.context && <div className="metric-context">{metric.context}</div>}
              </div>
            ))}
          </div>
        </>
      )}

      {/* Category Scores */}
      <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Diligence Categories</h3>
      <div className="categories-grid">
        {report.categories.map((cat, i) => (
          <div key={i} className="category-card">
            <div className="category-header">
              <h3>{cat.name}</h3>
              <span className="category-score" style={{ color: getScoreColor(cat.score) }}>
                {cat.score}
              </span>
            </div>
            <div className="category-score-bar">
              <div
                className="category-score-fill"
                style={{
                  width: `${(cat.score / cat.maxScore) * 100}%`,
                  background: getScoreColor(cat.score),
                }}
              />
            </div>

            {cat.findings.length > 0 && (
              <>
                <div className="section-label">Key Findings</div>
                <ul className="findings-list">
                  {cat.findings.map((f, j) => (
                    <li key={j}>{f}</li>
                  ))}
                </ul>
              </>
            )}

            {cat.risks.length > 0 && (
              <>
                <div className="section-label">Risks</div>
                <div className="risk-list">
                  {cat.risks.map((r, j) => (
                    <div key={j} className="risk-item">
                      <span className={`risk-severity ${r.severity}`}>{r.severity}</span>
                      <span className="risk-desc">{r.description}</span>
                    </div>
                  ))}
                </div>
              </>
            )}

            {cat.opportunities.length > 0 && (
              <>
                <div className="section-label">Opportunities</div>
                <ul className="opp-list">
                  {cat.opportunities.map((o, j) => (
                    <li key={j}>{o}</li>
                  ))}
                </ul>
              </>
            )}
          </div>
        ))}
      </div>

      {/* Top Risks */}
      {report.risks.length > 0 && (
        <div className="report-section">
          <h3>Top Risks</h3>
          <div className="risk-list">
            {report.risks.map((r, i) => (
              <div key={i} className="risk-item">
                <span className={`risk-severity ${r.severity}`}>{r.severity}</span>
                <span className="risk-desc">
                  <strong>[{r.category}]</strong> {r.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Strengths & Weaknesses */}
      <div className="two-column">
        <div className="report-section">
          <h3 style={{ color: 'var(--accent-green)' }}>Strengths</h3>
          <ul>
            {report.strengths.map((s, i) => (
              <li key={i} className="strength-item">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="report-section">
          <h3 style={{ color: 'var(--accent-red)' }}>Weaknesses</h3>
          <ul>
            {report.weaknesses.map((w, i) => (
              <li key={i} className="weakness-item">
                {w}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Questions for Management */}
      {report.questionsForManagement.length > 0 && (
        <div className="report-section">
          <h3>Questions for Management</h3>
          <ul>
            {report.questionsForManagement.map((q, i) => (
              <li key={i} className="question-item">
                {q}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="new-analysis-btn">
        <button className="btn btn-primary" onClick={onNewAnalysis}>
          Start New Analysis
        </button>
      </div>
    </div>
  );
}
