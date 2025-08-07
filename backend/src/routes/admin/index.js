const express = require("express");
const router = express.Router();
const isAdminLoggedIn = require("../../middlewares/isAdminLoggedIn");
const {
  getAllUsers,
  getAllClaims,
  getClaimById,
  updateClaim,
} = require("../../controllers/userController");
const {
  getAllPolicies,
  addPolicy,
  getPolicyById,
  editPolicy,
  getRequestedPolicies,
  handlePolicyReq,
} = require("../../controllers/PolicyController");

router.get("/users", isAdminLoggedIn, getAllUsers);
router.get("/policies", isAdminLoggedIn, getAllPolicies);
router.get("/claims", isAdminLoggedIn, getAllClaims);
router.get("/claims/:id", isAdminLoggedIn, getClaimById);

router.post("/add-policy", isAdminLoggedIn, addPolicy);
router.get("/policy/:id", isAdminLoggedIn, getPolicyById);
router.post("/update-policy/:id", isAdminLoggedIn, editPolicy);
router.post("/update-claim/:id", isAdminLoggedIn, updateClaim);
router.get("/requested-policies", isAdminLoggedIn, getRequestedPolicies);
router.post("/requests/:requestId", isAdminLoggedIn, handlePolicyReq);

module.exports = router;
