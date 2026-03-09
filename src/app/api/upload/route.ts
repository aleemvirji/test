import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { classifyDocument, extractText } from '@/lib/document-parser';
import { getDocumentStore } from '@/lib/document-store';
import { UploadedDocument } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const files = formData.getAll('files') as File[];

    if (!files.length) {
      return NextResponse.json({ error: 'No files provided' }, { status: 400 });
    }

    const store = getDocumentStore();
    const uploaded: UploadedDocument[] = [];

    for (const file of files) {
      const buffer = Buffer.from(await file.arrayBuffer());
      const content = await extractText(buffer, file.name);
      const docType = classifyDocument(file.name);

      const doc: UploadedDocument = {
        id: uuidv4(),
        name: file.name,
        type: docType,
        size: file.size,
        uploadedAt: new Date().toISOString(),
        content,
      };

      store.set(doc.id, doc);
      uploaded.push({ ...doc, content: undefined, summary: content.slice(0, 200) + '...' });
    }

    return NextResponse.json({
      success: true,
      documents: uploaded,
      totalDocuments: store.size,
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json(
      { error: 'Failed to process uploaded files' },
      { status: 500 }
    );
  }
}
