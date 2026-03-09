import { NextResponse } from 'next/server';
import { runDiligenceAnalysis } from '@/lib/analysis-engine';
import { getDocumentStore } from '@/lib/document-store';

export async function POST() {
  try {
    const store = getDocumentStore();

    if (store.size === 0) {
      return NextResponse.json(
        { error: 'No documents uploaded. Please upload data room files first.' },
        { status: 400 }
      );
    }

    const documents = Array.from(store.values());
    const report = await runDiligenceAnalysis(documents);

    return NextResponse.json({ success: true, report });
  } catch (error) {
    console.error('Analysis error:', error);
    const message = error instanceof Error ? error.message : 'Analysis failed';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
