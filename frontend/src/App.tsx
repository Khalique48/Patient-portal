import React from 'react';
import Layout from './components/layout/Layout';
import UploadForm from './components/documents/UploadForm';
import DocumentsList from './components/documents/DocumentsList';
import { useDocuments } from './hooks/useDocuments';
import Alert from './components/common/Alert';
import Loader from './components/common/Loader';

const App: React.FC = () => {
  const {
    documents,
    loading,
    error,
    successMessage,
    uploadDocument,
    deleteDocument,
    clearMessages
  } = useDocuments();

  return (
    <Layout>
      <div className="container">
        <h1 className="title">Patient Portal</h1>
        <p className="subtitle">
          Upload and manage your medical documents (PDF only).
        </p>

        {error && (
          <Alert type="error" message={error} onClose={clearMessages} />
        )}
        {successMessage && (
          <Alert
            type="success"
            message={successMessage}
            onClose={clearMessages}
          />
        )}

        <section className="card">
          <h2>Upload Document</h2>
          <UploadForm onUpload={uploadDocument} />
        </section>

        <section className="card">
          <div className="card-header">
            <h2>Uploaded Documents</h2>
          </div>
          {loading ? (
            <Loader />
          ) : (
            <DocumentsList
              documents={documents}
              onDelete={deleteDocument}
            />
          )}
        </section>
      </div>
    </Layout>
  );
};

export default App;
