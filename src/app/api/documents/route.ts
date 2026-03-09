import { NextRequest, NextResponse } from 'next/server';
import { getDocumentStore } from '@/lib/document-store';

export async function GET() {
  const store = getDocumentStore();
  const documents = Array.from(store.values()).map((d) => ({
    ...d,
    content: undefined,
    summary: d.content?.slice(0, 200) + '...',
  }));

  return NextResponse.json({ documents });
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');

  if (id === 'all') {
    getDocumentStore().clear();
    return NextResponse.json({ success: true });
  }

  if (id) {
    getDocumentStore().delete(id);
    return NextResponse.json({ success: true });
  }

  return NextResponse.json({ error: 'Missing id parameter' }, { status: 400 });
}
