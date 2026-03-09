import { DocumentType } from '@/types';

const EXTENSION_TO_TYPE: Record<string, DocumentType> = {
  pdf: 'financial',
  xlsx: 'financial',
  xls: 'financial',
  csv: 'financial',
  doc: 'legal',
  docx: 'legal',
  pptx: 'pitch_deck',
  ppt: 'pitch_deck',
  txt: 'other',
  md: 'other',
};

const NAME_PATTERNS: { pattern: RegExp; type: DocumentType }[] = [
  { pattern: /financ|revenue|p&l|income|balance.?sheet|cash.?flow|budget/i, type: 'financial' },
  { pattern: /legal|contract|agreement|term|nda|ip|patent|incorporat/i, type: 'legal' },
  { pattern: /pitch|deck|overview|presentation/i, type: 'pitch_deck' },
  { pattern: /cap.?table|equity|option|vesting|shareholder/i, type: 'cap_table' },
  { pattern: /customer|client|churn|retention|pipeline|sales/i, type: 'customer_data' },
  { pattern: /tech|architect|infra|security|code|api|system/i, type: 'technical' },
  { pattern: /team|employee|hiring|org.?chart|compensation|hr/i, type: 'hr' },
];

export function classifyDocument(filename: string): DocumentType {
  for (const { pattern, type } of NAME_PATTERNS) {
    if (pattern.test(filename)) return type;
  }
  const ext = filename.split('.').pop()?.toLowerCase() || '';
  return EXTENSION_TO_TYPE[ext] || 'other';
}

export async function extractText(
  buffer: Buffer,
  filename: string
): Promise<string> {
  const ext = filename.split('.').pop()?.toLowerCase() || '';

  try {
    if (ext === 'pdf') {
      const pdfParse = (await import('pdf-parse')).default;
      const data = await pdfParse(buffer);
      return data.text;
    }

    if (ext === 'docx') {
      const mammoth = await import('mammoth');
      const result = await mammoth.extractRawText({ buffer });
      return result.value;
    }

    if (ext === 'xlsx' || ext === 'xls' || ext === 'csv') {
      const XLSX = await import('xlsx');
      const workbook = XLSX.read(buffer, { type: 'buffer' });
      const sheets: string[] = [];
      for (const sheetName of workbook.SheetNames) {
        const sheet = workbook.Sheets[sheetName];
        sheets.push(`=== Sheet: ${sheetName} ===\n${XLSX.utils.sheet_to_csv(sheet)}`);
      }
      return sheets.join('\n\n');
    }

    if (ext === 'pptx' || ext === 'ppt') {
      // Basic text extraction for presentations
      return buffer.toString('utf-8').replace(/[^\x20-\x7E\n\r\t]/g, ' ').replace(/\s+/g, ' ');
    }

    // Fallback: try to read as text
    return buffer.toString('utf-8');
  } catch (error) {
    console.error(`Error parsing ${filename}:`, error);
    return `[Could not fully parse ${filename}. Partial content may be available.]`;
  }
}
