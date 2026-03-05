import mongoose from 'mongoose';

const spamBlockSchema = new mongoose.Schema({
  identifier: {
    type: String,
    required: true,
    unique: true
  },
  type: {
    type: String,
    enum: ['email', 'ip'],
    required: true
  },
  reason: {
    type: String,
    default: 'Spam or abuse'
  }
}, {
  timestamps: true
});

const SpamBlock = mongoose.model('SpamBlock', spamBlockSchema);

export default SpamBlock;
