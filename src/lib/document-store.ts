import { UploadedDocument } from '@/types';

// In-memory store (in production, use a database)
const documentStore = new Map<string, UploadedDocument>();

export function getDocumentStore() {
  return documentStore;
}
