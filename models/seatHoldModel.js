const mongoose = require('mongoose');

const seatHoldSchema = new mongoose.Schema({
  holdId: {
    type: String,
    required: true,
    unique: true
  },
  showId: {
    type: String,
    required: true
  },
  seatNumbers: {
    type: [String],
    required: true
  },
  userId: {
    type: String,
    required: true
  },
  expiresAt: {
    type: Date,
    required: true,
    index: { expires: 0 }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const seatholds = mongoose.model('seatholds', seatHoldSchema);

module.exports = seatholds;