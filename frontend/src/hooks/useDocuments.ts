import { useEffect, useState } from 'react';
import {
  fetchDocuments,
  uploadDocumentApi,
  deleteDocumentApi
} from '../api/documentsApi';
import { DocumentItem } from '../types/document';

export const useDocuments = () => {
  const [documents, setDocuments] = useState<DocumentItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const loadDocuments = async () => {
    try {
      setLoading(true);
      setError(null);
      const docs = await fetchDocuments();
      setDocuments(docs);
    } catch (err: any) {
      setError(err?.response?.data?.message || err.message || 'Failed to load documents');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDocuments();
  }, []);

  const uploadDocument = async (file: File) => {
    try {
      setError(null);
      setSuccessMessage(null);
      const newDoc = await uploadDocumentApi(file);
      setDocuments((prev) => [newDoc, ...prev]);
      setSuccessMessage('File uploaded successfully');
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err.message ||
          'Failed to upload document'
      );
    }
  };

  const deleteDocument = async (id: string) => {
    try {
      setError(null);
      setSuccessMessage(null);
      await deleteDocumentApi(id);
      setDocuments((prev) => prev.filter((doc) => doc._id !== id));
      setSuccessMessage('Document deleted successfully');
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err.message ||
          'Failed to delete document'
      );
    }
  };

  const clearMessages = () => {
    setError(null);
    setSuccessMessage(null);
  };

  return {
    documents,
    loading,
    error,
    successMessage,
    uploadDocument,
    deleteDocument,
    clearMessages
  };
};
