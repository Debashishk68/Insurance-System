const User = require("../models/userModel");
const Policy = require("../models/policy");
const Claim = require("../models/claim");
const mongoose = require("mongoose");
const policyReq = require("../models/policyReq");

const getDashboardData = async (req, res) => {
  try {
    const userId = req.id.user; // assuming authentication middleware sets req.id.user
    if (!userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    // Fetch user details
    const user = await User.findById(userId).select("name email");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Get recent policies and claims
    const recentPolicies = await policyReq.find({ user: userId }).populate("policy").sort({ createdAt: -1 }).limit(2);
    const recentClaims = await Claim.find({ user: userId }).sort({ createdAt: -1 }).limit(3);

    // Policy counts
    const [activeCount, expiredCount] = await Promise.all([
      Policy.countDocuments({ user: userId, isActive: true }),
      Policy.countDocuments({ user: userId, isActive: false }),
    ]);

    // Next payment info
    const nextPaymentPolicy = await Policy.findOne({
      user: userId,
      isActive: true,
    }).sort({ renewalDate: 1 });

    res.status(200).json({
      user,
      policySummary: {
        active: activeCount,
        expired: expiredCount,
        total: activeCount + expiredCount,
      },
      recentPolicies,
      claims: recentClaims,
      nextPayment: nextPaymentPolicy
        ? {
            amount: nextPaymentPolicy.premium,
            dueDate: nextPaymentPolicy.renewalDate,
            policy: nextPaymentPolicy.policyNumber || "Not Assigned",
          }
        : null,
      notifications: [
        {
          message: "Your Auto Insurance payment is due in 5 days",
          type: "payment",
          read: false,
        },
      ],
    });
  } catch (error) {
    console.error("Dashboard error:", error.message);
    res.status(500).json({ message: "Server error while loading dashboard" });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("name email role createdAt");
    res.json({ users });
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Server error while fetching users" });
  }
};

const getAllClaims = async (req, res) => {
  try {
    const claims = await Claim.find().populate("user", "name email");
    res.status(200).json({ claims });
  } catch (error) {
    console.error("Error fetching claims:", error);
    res.status(500).json({ message: "Server error while fetching claims" });
  }
};
const getClaimById = async (req, res) => {
  try {
    const claimId = req.params.id;

    const claim = await Claim.findById(claimId).populate("user", "name email");

    if (!claim) {
      return res.status(404).json({ message: "Claim not found" });
    }

    res.status(200).json({ claim });
  } catch (error) {
    console.error("Error fetching claim:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const addClaim = async (req, res) => {
  try {
    const { claimType, amount, status, description, policyId, createdAt } =
      req.body;
    const userId = req.id?.user;
    if (!userId || !policyId || !claimType || !amount || !description) {
      return res.status(400).json({ message: "Missing required fields" });
    }

const documentPaths = req.files.map((file) => `uploads/claims/${file.filename}`);


    const newClaim = new Claim({
      user: userId,
      policyId,
      claimType,
      amount,
      status: status || "Pending",
      description,
      documents: documentPaths,
      createdAt: createdAt || new Date(),
    });

    const savedClaim = await newClaim.save();
    res.status(201).json({ claim: savedClaim });
  } catch (error) {
    console.error("Error adding claim:", error);
    res.status(500).json({ message: "Server error" });
  }
};


const updateClaim = async (req, res) => {
  try {
    const claimId = req.params.id;
    const updateData = req.body;

    // Validate claim ID
    if (!mongoose.Types.ObjectId.isValid(claimId)) {
      return res.status(400).json({ message: "Invalid claim ID" });
    }

    // Optional: Validate individual fields
    if (updateData.user && !mongoose.Types.ObjectId.isValid(updateData.user)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    updateData.updatedAt = new Date(); // timestamp update

    const updatedClaim = await Claim.findByIdAndUpdate(claimId, updateData, {
      new: true,
      runValidators: true,
    }).populate("user"); // optionally populate user

    if (!updatedClaim) {
      return res.status(404).json({ message: "Claim not found" });
    }

    res.status(200).json({ claim: updatedClaim });
  } catch (error) {
    console.error("Error updating claim:", error);
    res.status(500).json({ message: "Server error" });
  }
};



module.exports = {
  getDashboardData,
  getAllUsers,
  getAllClaims,
  getClaimById,
  addClaim,
  updateClaim,
};
