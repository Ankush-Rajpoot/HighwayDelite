import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  content: {
    type: String,
    required: true,
    maxlength: 5000
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

// Index for better query performance
noteSchema.index({ userId: 1, createdAt: -1 });

// Transform output
noteSchema.methods.toJSON = function() {
  const note = this.toObject();
  delete note.__v;
  note.id = note._id;
  delete note._id;
  return note;
};

export default mongoose.model('Note', noteSchema);