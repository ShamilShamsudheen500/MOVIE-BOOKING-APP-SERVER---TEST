const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  bookingId: {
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
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled'],
    default: 'pending'
  },
  userId: {
    type: String,
    required: true
  },
  holdUntil: {
    type: Date
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const bookings = mongoose.model('bookings', bookingSchema);

module.exports = bookings;