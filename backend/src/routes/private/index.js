const express = require("express");
const router = express.Router();
const isLoggedIn = require("../../middlewares/isLoggedIn");
const { getDashboardData, addClaim } = require("../../controllers/userController");
const { upload } = require("../../middlewares/multer");
const {  requestPolicy, getUserPolicies, getAllPolicies } = require("../../controllers/PolicyController");

router.get("/", isLoggedIn, getDashboardData);
router.get("/get-policies",isLoggedIn,getUserPolicies)
router.get("/all-policies",isLoggedIn,getAllPolicies)
router.post("/add-claim",isLoggedIn, upload.array("documents"), addClaim);
router.post("/req-policy", isLoggedIn, requestPolicy);


module.exports = router;
