const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    eventCode: {
      type: String,
      required: [true, 'Event code is required.'],
      unique: true,
      trim: true,
      uppercase: true
    },
    name: {
      type: String,
      required: [true, 'Event name is required.'],
      trim: true,
      maxlength: [150, 'Event name cannot exceed 150 characters.']
    },
    venue: {
      type: String,
      required: [true, 'Venue is required.'],
      trim: true,
      maxlength: [200, 'Venue cannot exceed 200 characters.']
    },
    category: {
      type: String,
      required: [true, 'Category is required.'],
      trim: true,
      lowercase: true
    },
    dateTime: {
      type: Date,
      required: [true, 'Event date and time are required.']
    },
    ticketPrice: {
      type: Number,
      required: [true, 'Ticket price is required.'],
      min: [0, 'Ticket price cannot be negative.']
    },
    seatsAvailable: {
      type: Number,
      required: [true, 'Number of seats available is required.'],
      min: [0, 'Seats available cannot be negative.'],
      validate: {
        validator: Number.isInteger,
        message: 'Seats available must be a whole number.'
      }
    }
  },
  {
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform(doc, ret) {
        ret.id = ret._id.toString();
        return ret;
      }
    }
  }
);

module.exports = mongoose.model('Event', eventSchema);
