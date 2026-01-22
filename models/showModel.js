const mongoose = require('mongoose');

const showSchema = new mongoose.Schema({
  
  showId: {
    type: String,
    required: true,
    unique: true
  },
  movieName: {
    type: String,
    required: true
  },
  showTime: {
    type: Date,
    required: true
  },
  totalSeats: {
    type: Number,
    required: true,
    min: 1
  },
  bookedSeats: {
    type: [String],
    default: []
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const shows = mongoose.model('shows', showSchema);

module.exports = shows;



// const mongoose = require('mongoose')

// const seatSchema = new mongoose.Schema({
//    seatNumber:{
//     type:String,
//     required:true
//    },
//    status:{
//     type:String,
//     enum:["AVAILABLE", "HELD", "BOOKED"],
//     default:"AVAILABLE"
//    },
//    heldBy:{
//     type:String,
//     default:null
//    },
//    heldAt:{
//     type:String,
//     default:null
//    }

// })

// const showSchema = new mongoose.Schema({
//      showId: { type: String, required: true, unique: true },
//      totalSeats: { type: Number, default: 100 },
//      seats:[seatSchema]
// })

// // Initialize seats if not present
// showSchema.pre('save', function(next) {
//   if (this.seats.length === 0) {
//     for (let i = 1; i <= this.totalSeats; i++) {
//       this.seats.push({ seatNumber: i });
//     }
//   }
//   next();
// });


// const shows = mongoose.model("shows",showSchema)
// module.exports = shows
