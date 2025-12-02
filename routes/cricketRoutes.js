const express = require("express");
const {
  createCricket,
  getAllCricketMatches,
  getCricketMatchById,
  updateExtra,
  updateOvers,
  updateScore,
  updateStatus
} = require("../controllers/cricketController.js");

const router = express.Router();

router.post("/", createCricket);
router.get("/",getAllCricketMatches)
router.get("/:cricketId",getCricketMatchById)

// Update player score (+1, +2, +3, +4, +6)
router.put("/:cricketId/updateScore", updateScore);

// Update extras (+1)
router.put("/:cricketId/updateExtra", updateExtra);

// Update overs
router.put("/:cricketId/updateOvers", updateOvers);

// Update match status
router.put("/:cricketId/updateStatus", updateStatus);
module.exports = router;
