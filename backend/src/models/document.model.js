import mongoose from 'mongoose';

const documentSchema = new mongoose.Schema(
  {
    originalName: {
      type: String,
      required: true
    },
    filename: {
      type: String,
      required: true
    },
    filepath: {
      type: String,
      required: true
    },
    filesize: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: {
      createdAt: 'createdAt',
      updatedAt: 'updatedAt'
    }
  }
);

const Document = mongoose.model('Document', documentSchema);

export default Document;
