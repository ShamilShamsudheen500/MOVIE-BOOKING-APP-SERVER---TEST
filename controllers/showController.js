const shows = require('../models/showModel')
const seatholds = require('../models/seatHoldModel')
const bookings = require('../models/bookingModel');
//const shows = require('../models/showModel');


// Create a new show
exports.createAShowController = async (req,res)=>{
    try{
      const { showId, movieName, showTime, totalSeats } = req.body;
    
    const show = new shows({
      showId,
      movieName,
      showTime: new Date(showTime),
      totalSeats
    });
    
    await show.save();
    res.status(201).json({ message: 'Show created successfully', show });
    }catch(error){
         res.status(400).json({ error: error.message });
    }
}

// Get show details and availability
exports.getDetailsAndAvailabilityController =  async (req, res) => {
  try {
    const { showId } = req.params;
                                                                                                                                                                                                                                                              
    const show = await shows.findOne({ showId });
    if (!show) {
      return res.status(404).json({ error: 'Show not found' });
    }
    
    // Get all holds for this show
    const seatHoldings = await seatholds.find({ showId });
    const heldSeats = seatHoldings.flatMap(hold => hold.seatNumbers);
    
    // Calculate available seats
    const allBookedSeats = show.bookedSeats.concat(heldSeats);

    //available seat = total seat- (held+booked seats)
    const availableSeatsCount = show.totalSeats - allBookedSeats.length;
    
    const bookedSeats = show.bookedSeats;
    
    res.json({
      showId: show.showId,
      movieName: show.movieName,
      showTime: show.showTime,
      totalSeats: show.totalSeats,
      availableSeats: availableSeatsCount,
      bookedSeats: bookedSeats.length,
      heldSeats: heldSeats.length,
      bookedSeatNumbers: bookedSeats,
      heldSeatNumbers: heldSeats
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

//Get all shows
exports.getAllShowsController = async (req,res) =>{
  try {
    const allshows = await shows.find();
    res.json(allshows);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
}