const mongoose = require("mongoose");
const PolicyRequest = require("../models/policyReq");

const Policy = require("../models/policy");
const User = require("../models/userModel"); // make sure this path is correct
const policyReq = require("../models/policyReq");

// ✅ Add Policy (admin only)
const addPolicy = async (req, res) => {
  try {
    const {
      // policyNumber,
      type,
      coverageDetails,
      premium,
      deductible,
      coverageAmount,
      // user,
      isActive,
    } = req.body;

    if (!type || !premium || !deductible || !coverageAmount) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // if (!Array.isArray(user) || user.length === 0) {
    //   return res.status(400).json({ message: "User field must be a non-empty array of IDs" });
    // }

    // for (const userId of user) {
    //   if (!mongoose.Types.ObjectId.isValid(userId)) {
    //     return res.status(400).json({ message: `Invalid user ID: ${userId}` });
    //   }
    // }

    // const existingUsers = await User.find({ _id: { $in: user } });
    // if (existingUsers.length !== user.length) {
    //   return res.status(400).json({ message: "One or more user IDs do not exist" });
    // }

    const newPolicy = new Policy({
      // policyNumber,
      type,
      coverageDetails,
      premium,
      deductible,
      coverageAmount,
      // user,
      isActive: isActive ?? true,
    });

    const savedPolicy = await newPolicy.save();
    const populatedPolicy = await savedPolicy.populate("user", "name email");

    return res.status(201).json({ policy: populatedPolicy });
  } catch (error) {
    console.error("Error creating policy:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// ✅ Edit Policy
const editPolicy = async (req, res) => {
  try {
   
    const policyId = req.params.id;
    
    if (!mongoose.Types.ObjectId.isValid(policyId)) {
      return res.status(400).json({ message: "Invalid policy ID" });
    }

    const {
      type,
      coverageDetails,
      premium,
      deductible,
      coverageAmount,
      isActive,
    } = req.body;

    if (
      // !policyNumber ||
      !type ||
      !premium ||
      !deductible ||
      !coverageAmount
      // !user
    ) {
      return res.status(400).json({ message: "Missing required fields" });
    }

  
    const updatedPolicy = await Policy.findByIdAndUpdate(
      policyId,
      {
        // policyNumber,
        type,
        coverageDetails,
        premium,
        deductible,
        coverageAmount,
        // user,
        isActive,
      },
      { new: true }
    ).populate("user", "name email");

    if (!updatedPolicy) {
      return res.status(404).json({ message: "Policy not found" });
    }

    return res.status(200).json({ policy: updatedPolicy });
  } catch (error) {
    console.error("Error updating policy:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get All Policies
const getAllPolicies = async (req, res) => {
  try {
    const policies = await Policy.find();
    res.status(200).json({ policies });
  } catch (error) {
    console.error("Error fetching policies:", error);
    res.status(500).json({ message: "Server error while fetching policies" });
  }
};
const getUserPolicies = async (req, res) => {
  try {
    const id = req.id.user;

    const policy = await policyReq.find({ user: id }).populate("policy");
    if (!policy) {
      return res.status(404).json({ message: "Policy not found" });
    }
    // console.log(policy)

    res.status(200).json({ policy });
  } catch (error) {
    console.error("Error fetching policy by ID:", error);
    res.status(500).json({ message: "Server error while fetching policy" });
  }
};

// ✅ Get Policy By ID
const getPolicyById = async (req, res) => {
  try {
    const policyId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(policyId)) {
      return res.status(400).json({ message: "Invalid policy ID" });
    }

    const policy = await Policy.findById(policyId).populate(
      "user",
      "name email"
    );

    if (!policy) {
      return res.status(404).json({ message: "Policy not found" });
    }

    return res.status(200).json({ policy });
  } catch (error) {
    console.error("Error fetching policy:", error);
    return res.status(500).json({ message: "Server error" });
  }
};
const requestPolicy = async (req, res) => {
  try {
    const userId = req.id.user; // Make sure auth middleware sets req.user
    const { policyId } = req.body;

    // Check if policy exists
    const policy = await Policy.findById(policyId);
    if (!policy) {
      return res.status(404).json({ message: "Policy not found" });
    }

    // Check for duplicate request
    const existingRequest = await PolicyRequest.findOne({
      user: userId,
      policy: policyId,
    });

    if (existingRequest && existingRequest.status != "rejected") {
      return res
        .status(400)
        .json({ message: "You have already requested this policy" });
    }

    const newRequest = new PolicyRequest({
      user: userId,
      policy: policyId,
    });

    await newRequest.save();

    res
      .status(201)
      .json({ message: "Policy request submitted", request: newRequest });
  } catch (error) {
    console.error("Error requesting policy:", error);
    res.status(500).json({ message: "Server error" });
  }
};

const getRequestedPolicies = async (req, res) => {
  try {
    // const userId = req.id.user;

    const requests = await PolicyRequest.find({
      status: { $in: ["pending"] },
    })
      .populate({
        path: "user",
        select: "-password -createdAt -updatedAt -__v", // exclude sensitive user fields
      })
      .populate({
        path: "policy",
        select: "-createdAt -updatedAt -__v", // exclude unnecessary policy fields
      });

    res.status(200).json({ requests });
  } catch (error) {
    console.error("Error fetching requested policies:", error);
    res.status(500).json({ message: "Server error" });
  }
};
const handlePolicyReq = async (req, res) => {
  try {
    const { requestId } = req.params; // ID of the policy request
    const { status } = req.body; // expected to be "approved" or "rejected"

    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid action" });
    }

    const request = await PolicyRequest.findById(requestId);
    if (!request) {
      return res.status(404).json({ message: "Policy request not found" });
    }

    request.status = status;
    await request.save();

    res.status(200).json({ message: `Policy request ${status} successfully` });
  } catch (error) {
    console.error("Error handling policy request:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  addPolicy,
  editPolicy,
  getAllPolicies,
  getPolicyById,
  getRequestedPolicies,
  requestPolicy,
  handlePolicyReq,
  getUserPolicies,
};
