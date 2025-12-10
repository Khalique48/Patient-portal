export function validatePdfFile(file) {
  if (!file) {
    const error = new Error('No file uploaded');
    error.statusCode = 400;
    throw error;
  }

  if (file.mimetype !== 'application/pdf') {
    const error = new Error('Only PDF files are allowed');
    error.statusCode = 400;
    throw error;
  }

  return true;
}
