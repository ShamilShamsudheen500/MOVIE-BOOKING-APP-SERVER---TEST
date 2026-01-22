const shows = require("../models/showModel")
const seatholds = require('../models/seatHoldModel')
const bookings = require('../models/bookingModel');
const bookings = require("../models/bookingModel");


//Hold seat  temporarily
exports.HoldSeatTemporarilyController = async (req,res)=>{
 try {
    const { showId, seatNumbers, userId } = req.body;

    if (!showId || !seatNumbers || !userId) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const show = await shows.findOne({ showId });
    if (!show) return res.status(404).json({ error: 'Show not found' });

    // Check clashes with booked seats
    const heldSeats = await seatholds.find({ showId });
    const unavailableSeats = [
      ...show.bookedSeats,
      ...heldSeats.flatMap(h => h.seatNumbers)
    ];

    for (let seat of seatNumbers) {
      if (unavailableSeats.includes(seat)) {
        return res.status(400).json({ error: `Seat ${seat} not available` });
      }
    }

    const hold = new seatholds({
      holdId: `HOLD_${Date.now()}`,
      showId,
      seatNumbers,
      userId,
      expiresAt: new Date(Date.now() + 5 * 60 * 1000) // Optional
    });

    await hold.save();

    res.json({ message: 'Seats held', holdId: hold.holdId, seatNumbers });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}



//  booking confirmation
exports.BookingController = async (req, res)=>{
  try {
    const { holdId, userId } = req.body;

    if (!holdId || !userId) {
      return res.status(400).json({ error: 'Missing fields' });
    }

    const hold = await seatholds.findOne({ holdId, userId });
    if (!hold) return res.status(404).json({ error: 'Hold not found' });

    const show = await shows.findOne({ showId: hold.showId });
    if (!show) return res.status(404).json({ error: 'Show not found' });

    // Check for collision
    const unavailableSeats = [...show.bookedSeats];
    for (let seat of hold.seatNumbers) {
      if (unavailableSeats.includes(seat)) {
        return res.status(400).json({ error: `Seat ${seat} no longer available` });
      }
    }

    const booking = new bookings({
      bookingId: `BOOK_${Date.now()}`,
      showId: hold.showId,
      seatNumbers: hold.seatNumbers,
      userId,
      status: 'confirmed'
    });

    show.bookedSeats.push(...hold.seatNumbers);

    await booking.save();
    await show.save();
    await seatholds.deleteOne({ _id: hold._id }); //deleting  temporarly hold

    res.json({ message: 'Booking confirmed', booking });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}


// Cancel hold  (user cancels the booking or payment fails before confirmation)
exports.CancelHoldController = async (req,res)=>{
try {
    const { holdId, userId } = req.body;
    const hold = await seatholds.findOneAndDelete({ holdId, userId });

    if (!hold) return res.status(404).json({ error: 'Hold not found' });

    res.json({ message: 'Hold cancelled' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}


// Get user bookings
exports.getUserBookings = async(req,res)=>{
  try {
    const userbookings = await bookings.find({ userId: req.params.userId });
    res.json(userbookings);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}







