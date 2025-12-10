import React from 'react';
import { DocumentItem } from '../../types/document';
import { getDownloadUrl } from '../../api/documentsApi';

interface DocumentItemProps {
  document: DocumentItem;
  onDelete: (id: string) => Promise<void> | void;
}

const DocumentRow: React.FC<DocumentItemProps> = ({ document, onDelete }) => {
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this document?')) {
      onDelete(document._id);
    }
  };

  const sizeInKB = (document.filesize / 1024).toFixed(1);
  const createdDate = new Date(document.createdAt).toLocaleString();

  const downloadUrl = getDownloadUrl(document._id);

  return (
    <tr>
      <td>{document.originalName}</td>
      <td>{sizeInKB}</td>
      <td>{createdDate}</td>
      <td>
        <a href={downloadUrl} className="btn btn-secondary" target="_blank" rel="noreferrer">
          Download
        </a>
        <button
          type="button"
          className="btn btn-danger"
          onClick={handleDelete}
        >
          Delete
        </button>
      </td>
    </tr>
  );
};

export default DocumentRow;
