import React from 'react';
import { DocumentItem } from '../../types/document';
import DocumentRow from './DocumentItem';

interface DocumentsListProps {
  documents: DocumentItem[];
  onDelete: (id: string) => Promise<void> | void;
}

const DocumentsList: React.FC<DocumentsListProps> = ({
  documents,
  onDelete
}) => {
  if (documents.length === 0) {
    return <p>No documents uploaded yet.</p>;
  }

  return (
    <table className="documents-table">
      <thead>
        <tr>
          <th>File name</th>
          <th>Size (KB)</th>
          <th>Uploaded</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {documents.map((doc) => (
          <DocumentRow key={doc._id} document={doc} onDelete={onDelete} />
        ))}
      </tbody>
    </table>
  );
};

export default DocumentsList;
