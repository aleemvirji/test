'use client';

import { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadedDocument } from '@/types';

const DOC_TYPE_ICONS: Record<string, string> = {
  financial: '$',
  legal: '§',
  pitch_deck: '▶',
  cap_table: '%',
  customer_data: '☺',
  technical: '⚙',
  hr: '♦',
  other: '◆',
};

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

interface FileUploadProps {
  documents: UploadedDocument[];
  onUpload: (files: File[]) => void;
  onRemove: (id: string) => void;
  onClearAll: () => void;
  disabled?: boolean;
}

export default function FileUpload({
  documents,
  onUpload,
  onRemove,
  onClearAll,
  disabled,
}: FileUploadProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (!disabled) onUpload(acceptedFiles);
    },
    [onUpload, disabled]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    disabled,
    accept: {
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
      'text/csv': ['.csv'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'application/vnd.openxmlformats-officedocument.presentationml.presentation': ['.pptx'],
      'text/plain': ['.txt'],
      'text/markdown': ['.md'],
    },
  });

  return (
    <div>
      <div
        {...getRootProps()}
        className={`upload-zone ${isDragActive ? 'active' : ''}`}
      >
        <input {...getInputProps()} />
        <svg
          className="upload-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
        <h3>{isDragActive ? 'Drop files here' : 'Upload Data Room Documents'}</h3>
        <p>
          Drag & drop files or click to browse. Supports PDF, Excel, Word, PowerPoint, CSV, and
          text files.
        </p>
      </div>

      {documents.length > 0 && (
        <>
          <div className="actions-bar">
            <span style={{ color: 'var(--text-secondary)' }}>
              {documents.length} document{documents.length !== 1 ? 's' : ''} uploaded
            </span>
            <button className="btn btn-danger" onClick={onClearAll}>
              Clear All
            </button>
          </div>

          <div className="documents-grid">
            {documents.map((doc) => (
              <div key={doc.id} className="doc-card">
                <div className={`doc-icon ${doc.type}`}>
                  {DOC_TYPE_ICONS[doc.type] || '◆'}
                </div>
                <div className="doc-info">
                  <h4 title={doc.name}>{doc.name}</h4>
                  <div className="doc-meta">{formatSize(doc.size)}</div>
                  <span className="doc-type-badge">{doc.type.replace('_', ' ')}</span>
                </div>
                <button
                  className="doc-remove"
                  onClick={() => onRemove(doc.id)}
                  title="Remove document"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
