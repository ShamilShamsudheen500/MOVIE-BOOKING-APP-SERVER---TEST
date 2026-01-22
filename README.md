                              Movie Seat Booking System

Technologies used- Node.js ,Express.js,Mongodb

FEATURES
1.Show Management: Create and view movie shows
2.Seat Availability: Check available, held, and booked seats
3.Seat Holding: Temporarily hold seats for 5 minutes
4.Booking Confirmation: Convert holds to confirmed bookings

Database Models
1.Show: Contains show details and permanently booked seats
2.Booking: Contains confirmed bookings
3.SeatHold: Temporarily holds seats with automatic expiration

Booking Flow
1.Check Availability: User checks available seats for a show
2.Hold Seats: User holds selected seats for a particular minutes
3.Confirm Booking: User confirms booking within the hold period

Show Management
`POST/create-show` - Create a new show 
 `GET /get-all-shows` - Get all shows
 `GET//:showId/availability` - Get show availability

 Booking Operations
`POST/hold-seat` - Temporarily hold seats
`POST/confirm` - Confirm booking from hold
`POST/cancel-hold` - Cancel a hold
`GET/user/:userId` - Get user's bookings