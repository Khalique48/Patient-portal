import React, { useState, FormEvent } from 'react';

interface UploadFormProps {
  onUpload: (file: File) => Promise<void> | void;
}

const UploadForm: React.FC<UploadFormProps> = ({ onUpload }) => {
  const [file, setFile] = useState<File | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!file) {
      setValidationError('Please select a file to upload.');
      return;
    }

    if (file.type !== 'application/pdf') {
      setValidationError('Only PDF files are allowed.');
      return;
    }

    try {
      await onUpload(file);
      setFile(null);
      const input = document.getElementById('file-input') as HTMLInputElement | null;
      if (input) input.value = '';
    } catch {
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] || null;
    setFile(selected);
    setValidationError(null);
  };

  return (
    <form onSubmit={handleSubmit} className="upload-form">
      <label htmlFor="file-input" className="file-label">
        Select PDF file
      </label>
      <input
        id="file-input"
        type="file"
        accept="application/pdf"
        onChange={handleFileChange}
      />

      {validationError && (
        <p className="validation-error">{validationError}</p>
      )}

      <button type="submit" className="btn">
        Upload
      </button>
    </form>
  );
};

export default UploadForm;
