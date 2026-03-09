import Anthropic from '@anthropic-ai/sdk';
import { UploadedDocument, DiligenceReport } from '@/types';

const SYSTEM_PROMPT = `You are an expert investment analyst conducting due diligence on a potential investment target. You have deep expertise in:
- Financial analysis (revenue models, unit economics, margins, burn rate, runway)
- Market analysis (TAM/SAM/SOM, competitive positioning, market trends)
- Legal and compliance review
- Technical due diligence
- Team and organizational assessment
- Risk identification and mitigation

Analyze the provided data room documents thoroughly and produce a comprehensive diligence report. Be rigorous, balanced, and evidence-based. Flag genuine risks but also highlight real strengths. Your analysis should help an investor make an informed decision.`;

function buildAnalysisPrompt(documents: UploadedDocument[]): string {
  const docSections = documents
    .filter((d) => d.content)
    .map(
      (d) =>
        `--- Document: ${d.name} (Type: ${d.type}) ---\n${d.content!.slice(0, 15000)}\n--- End of ${d.name} ---`
    )
    .join('\n\n');

  return `I have uploaded the following documents to a data room for investment due diligence. Please analyze them comprehensively.

DOCUMENTS:
${docSections}

Based on these documents, produce a comprehensive investment due diligence report. You MUST respond with ONLY valid JSON matching this exact structure (no markdown, no code fences):

{
  "companyName": "Name of the company (infer from documents)",
  "analysisDate": "${new Date().toISOString().split('T')[0]}",
  "overallScore": <number 0-100>,
  "recommendation": "<strong_pass|pass|conditional|fail>",
  "executiveSummary": "2-3 paragraph executive summary of the investment opportunity",
  "categories": [
    {
      "name": "Financial Health",
      "score": <0-100>,
      "maxScore": 100,
      "findings": ["finding1", "finding2"],
      "risks": [{"severity": "<critical|high|medium|low>", "description": "...", "category": "Financial"}],
      "opportunities": ["opportunity1"]
    },
    {
      "name": "Market & Competitive Position",
      "score": <0-100>,
      "maxScore": 100,
      "findings": ["..."],
      "risks": [{"severity": "...", "description": "...", "category": "Market"}],
      "opportunities": ["..."]
    },
    {
      "name": "Product & Technology",
      "score": <0-100>,
      "maxScore": 100,
      "findings": ["..."],
      "risks": [{"severity": "...", "description": "...", "category": "Technology"}],
      "opportunities": ["..."]
    },
    {
      "name": "Team & Organization",
      "score": <0-100>,
      "maxScore": 100,
      "findings": ["..."],
      "risks": [{"severity": "...", "description": "...", "category": "Team"}],
      "opportunities": ["..."]
    },
    {
      "name": "Legal & Compliance",
      "score": <0-100>,
      "maxScore": 100,
      "findings": ["..."],
      "risks": [{"severity": "...", "description": "...", "category": "Legal"}],
      "opportunities": ["..."]
    },
    {
      "name": "Customer & Revenue Quality",
      "score": <0-100>,
      "maxScore": 100,
      "findings": ["..."],
      "risks": [{"severity": "...", "description": "...", "category": "Customer"}],
      "opportunities": ["..."]
    }
  ],
  "risks": [
    {"severity": "<critical|high|medium|low>", "description": "Top risk across all categories", "category": "..."}
  ],
  "keyMetrics": [
    {"label": "Metric Name", "value": "Metric Value", "trend": "<up|down|flat>", "context": "Brief context"}
  ],
  "strengths": ["Key strength 1", "Key strength 2"],
  "weaknesses": ["Key weakness 1", "Key weakness 2"],
  "questionsForManagement": ["Question 1 to ask the management team", "Question 2"]
}

Be thorough. If information is missing from the documents, note what's missing and score conservatively. Include at least 3 items in each array field. Include at least 5 key metrics, 5 risks, 5 strengths, 5 weaknesses, and 5 questions for management.`;
}

export async function runDiligenceAnalysis(
  documents: UploadedDocument[]
): Promise<DiligenceReport> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error(
      'ANTHROPIC_API_KEY environment variable is required. Set it in your .env.local file.'
    );
  }

  const client = new Anthropic({ apiKey });

  const prompt = buildAnalysisPrompt(documents);

  const message = await client.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 8192,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: prompt }],
  });

  const responseText =
    message.content[0].type === 'text' ? message.content[0].text : '';

  // Extract JSON from response (handle potential markdown wrapping)
  let jsonStr = responseText;
  const jsonMatch = responseText.match(/```(?:json)?\s*([\s\S]*?)```/);
  if (jsonMatch) {
    jsonStr = jsonMatch[1];
  }

  const report: DiligenceReport = JSON.parse(jsonStr.trim());
  return report;
}
