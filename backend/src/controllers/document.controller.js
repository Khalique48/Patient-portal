import fs from 'fs';
import Document from '../models/document.model.js';

// POST /api/documents/upload
export const uploadDocument = async (req, res, next) => {
  try {
    const file = req.file;

    if (!file) {
      const error = new Error('No file uploaded');
      error.statusCode = 400;
      throw error;
    }

    const doc = await Document.create({
      originalName: file.originalname,
      filename: file.filename,
      filepath: file.path,
      filesize: file.size
    });

    res.status(201).json({
      message: 'File uploaded successfully',
      document: {
        _id: doc._id,
        originalName: doc.originalName,
        filename: doc.filename,
        filesize: doc.filesize,
        createdAt: doc.createdAt
      }
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/documents
export const listDocuments = async (req, res, next) => {
  try {
    const docs = await Document.find().sort({ createdAt: -1 });

    const result = docs.map((doc) => ({
      _id: doc._id,
      originalName: doc.originalName,
      filename: doc.filename,
      filesize: doc.filesize,
      createdAt: doc.createdAt
    }));

    res.json(result);
  } catch (err) {
    next(err);
  }
};

// GET /api/documents/:id
export const downloadDocument = async (req, res, next) => {
  try {
    const { id } = req.params;

    const doc = await Document.findById(id);
    if (!doc) {
      const error = new Error('Document not found');
      error.statusCode = 404;
      throw error;
    }

    const filePath = doc.filepath;

    if (!fs.existsSync(filePath)) {
      const error = new Error('File not found on disk');
      error.statusCode = 404;
      throw error;
    }

    res.download(filePath, doc.originalName);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/documents/:id
export const deleteDocument = async (req, res, next) => {
  try {
    const { id } = req.params;

    const doc = await Document.findById(id);
    if (!doc) {
      const error = new Error('Document not found');
      error.statusCode = 404;
      throw error;
    }

    const filePath = doc.filepath;
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    await doc.deleteOne();

    res.json({ message: 'Document deleted successfully' });
  } catch (err) {
    next(err);
  }
};
