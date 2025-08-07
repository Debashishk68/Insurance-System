const mongoose = require("mongoose");

const policyRequestSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  policy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Policy",
    required: true,
  },
  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  reviewedAt: Date, // optional field if admin reviews the request
  adminNote: String, // optional note for admin to leave a comment
});

module.exports = mongoose.model("PolicyRequest", policyRequestSchema);
