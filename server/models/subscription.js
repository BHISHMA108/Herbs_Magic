const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const subscriptionSchema = new Schema({
  customerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  products: [{
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Product',
      required: true
    },
    productQuantity: {
      type: Number,
      required: true
    }
  }],
  startDate: {
    type: Date,
    required: true
  },
  duration: {
    month: {
      type: Number
    },
    days: {
      type: Number
    }
  },
  endDate: {
    type: Date
  },
  status: {
    type: String,
    enum: ['Active', 'Inactive'],
    required: true
  }
});

const Subscription = mongoose.model('Subscriptions', subscriptionSchema);
module.exports = Subscription;
