
const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const saleSchema = new Schema({
  orderId: {
    type: String,
    required: true,
    unique: true
  },
  deliveryId: {
    type: String,
    required: true
  },
  deliveryAgent: {
    type: String
  },
  customerId: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  orderDate: {
    type: Date,
    default: Date.now
  },
  paymentId: {
    type: String
  },
  paymentDate: {
    type: Date,
    default: Date.now
  },
  paymentMode: {
    type: String
  },
  paymentAgent: {
    type: String
  },
  orderStatus: {
    type: String,
    enum: ['Delivered', 'Placed', 'Cancelled', 'Created'],
    required: true
  },
  trackingUrl: {
    type: String,
    default: null
  },
  deliveryDate: {
    type: Date
  },
  deliveryAddress: {
    Type:String,
    Name: String,
    Phone: String,
    Pincode: Number,
    Landmark: String,
    Locality: String,
    Address: String,
    State: String,
    AlternatePhone: String,
    City: String,
    AddrType:String,
  },
  orderDetails: [[{
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
    },
    productQuantity: {
      type: Number,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    finalPrice: {
      type: Number,
      required: true
    },
    hsn: {
      type: String,
     
    }
  }]],
  totalPrice: {
    type: Number,
    required: true
  },
  couponId: {
    type: String
  },
  couponDiscount: {
    type: Number
  },
  creditPoints: {
    type: Number
  },
  taxes: Number,
  finalTotalPrice: {
    type: Number,
    required: true
  },
  COD: {
    type: Boolean,
    required: true
  }
});

const Sale = mongoose.model('Sale', saleSchema);
module.exports = Sale;