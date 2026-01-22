const express = require('express')
const router = new express.Router()

const showController = require('../controllers/showController')
const bookingController = require("../controllers/bookingController")



// create show
router.post('/create-show',showController.createAShowController)
// Get show details and availability
router.get('/:showId/availability',showController.getDetailsAndAvailabilityController)
// Get all shows
router.get('/get-all-shows',showController.getAllShowsController)

//Hold seat  temporarily
router.post('/hold-seat',bookingController.HoldSeatTemporarilyController)
// Booking confirmed
router.post('/confirm',bookingController.BookingController)

//Cancel hold
router.post('/cancel-hold',bookingController.CancelHoldController)

// Get user bookings
router.get('/user/:userId',bookingController.getUserBookings)


module.exports = router