import axios from 'axios';
import { DocumentItem } from '../types/document';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: BASE_URL
});

export async function fetchDocuments(): Promise<DocumentItem[]> {
  const res = await api.get<DocumentItem[]>('/documents');
  return res.data;
}

export async function uploadDocumentApi(file: File): Promise<DocumentItem> {
  const formData = new FormData();
  formData.append('file', file);

  const res = await api.post<{ message: string; document: DocumentItem }>(
    '/documents/upload',
    formData,
    {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    }
  );

  return res.data.document;
}

export async function deleteDocumentApi(id: string): Promise<void> {
  await api.delete(`/documents/${id}`);
}

export function getDownloadUrl(id: string): string {
  return `${BASE_URL}/documents/${id}`;
}
