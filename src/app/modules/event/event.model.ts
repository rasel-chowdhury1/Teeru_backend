import { Schema, model } from 'mongoose';
import { IEvent } from './event.interface';



const EventSchema = new Schema<IEvent>(
  {
    image: {
      type: String,
      required: true,
      default: ''
    },
    head_to_head: {
      type: String,
      required: true,
      default: ""
    },
    name: {
      type: String,
      required: true,
    },
    category: {
        type: Schema.Types.ObjectId,
        ref: 'Category',
        required: true,
      },      
    date: {
      type: Date,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    locationPoint: {
      type: {
        type: String,
        enum: ['Point'],
        required: false,
        default: 'Point',
      },
      coordinates: {
        type: [Number],
        default: [0, 0], // longitude, latitude order
        validate: {
          validator: function (value: [number, number]) {
            return value.length === 2 && value.every(coord => typeof coord === 'number');
          },
          message: 'Coordinates must be an array of two numbers (longitude, latitude)',
        },
      },
    },
    ticketPrices: {
      tribune: {
        price: { type: Number, default: 0 },
        serviceFee: { type: Number, default: 0 },
        processingFee: { type: Number, default: 0 },
      },
      annexeLoge: {
        price: { type: Number, default: 0 },
        serviceFee: { type: Number, default: 0 },
        processingFee: { type: Number, default: 0 },
      },
      logeVIP: {
        price: { type: Number, default: 0 },
        serviceFee: { type: Number, default: 0 },
        processingFee: { type: Number, default: 0 },
      },
      logeVVIP: {
        price: { type: Number, default: 0 },
        serviceFee: { type: Number, default: 0 },
        processingFee: { type: Number, default: 0 },
      }
    },
    isDeleted: {
      type: Boolean,
      default: false,
    }
  },
  {
    timestamps: true,
  }
);

// Adding 2dsphere index for geospatial queries
EventSchema.index({ locationPoint: '2dsphere' });

const Event = model<IEvent>('Event', EventSchema);

export default Event;