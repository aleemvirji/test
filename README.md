# Investment Diligence Analyzer

AI-powered due diligence analysis tool for investment decisions. Upload a company's data room documents and get a comprehensive investment analysis report.

## Features

- **Data Room Upload** — Drag-and-drop upload supporting PDF, Excel, Word, PowerPoint, CSV, and text files
- **Automatic Document Classification** — Files are auto-categorized (financial, legal, pitch deck, cap table, etc.)
- **AI-Powered Analysis** — Claude analyzes documents across 6 key diligence dimensions:
  - Financial Health
  - Market & Competitive Position
  - Product & Technology
  - Team & Organization
  - Legal & Compliance
  - Customer & Revenue Quality
- **Investment Scorecard** — Overall score (0-100) with pass/fail recommendation
- **Risk Detection** — Automatic identification of critical, high, medium, and low risks
- **Key Metrics Extraction** — Financial and operational metrics with trend indicators
- **Management Questions** — Auto-generated questions to ask the management team

## Getting Started

### Prerequisites

- Node.js 18+
- An Anthropic API key

### Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env.local` file with your API key:
   ```
   ANTHROPIC_API_KEY=your-api-key-here
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000)

### Usage

1. Upload data room documents (financial statements, pitch decks, legal docs, cap tables, etc.)
2. Click **Run Diligence Analysis**
3. Review the comprehensive report with scores, risks, and recommendations

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **AI**: Claude API (Anthropic)
- **Document Parsing**: pdf-parse, mammoth (Word), xlsx (Excel)
