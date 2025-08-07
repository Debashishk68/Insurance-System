const mongoose = require('mongoose');

const claimSchema = new mongoose.Schema({
 
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // 👈 this line tells Mongoose how to populate
    required: true
  },
  claimType: {
    type: String,
    enum: ['Medical', 'Vehicle', 'Property', 'Life'],
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  documents:[{
    type:String,
    required:true
  }],
  status: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Pending'
  },
  description: {
    type: String
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Claim', claimSchema);
