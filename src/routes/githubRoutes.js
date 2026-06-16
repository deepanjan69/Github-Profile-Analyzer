const express = require("express");
const router = express.Router();

const {
  analyzeProfile,
  getAllProfiles,
  getProfileByUsername,
} = require("../controllers/githubController");

router.post("/profile/:username", analyzeProfile);

router.get("/profiles", getAllProfiles);

router.get("/profile/:username", getProfileByUsername);

module.exports = router;