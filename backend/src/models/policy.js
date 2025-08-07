// models/Policy.js
const mongoose = require("mongoose");

const policySchema = new mongoose.Schema({
  // policyNumber: {
  //   type: String,
  //   required: true,
  //   unique: true,
  // },
  type: {
    type: String,
    enum: ["auto", "home", "life", "health"],
    required: true,
  },
  coverageDetails: {
    type: String,
    required: true,
  },
  coverageAmount: {
    type: Number,
    required: true,
  },
  premium: {
    type: Number,
    required: true,
  },
  deductible: {
    type: Number,
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    // required: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, { timestamps: true });

module.exports = mongoose.model("Policy", policySchema);
