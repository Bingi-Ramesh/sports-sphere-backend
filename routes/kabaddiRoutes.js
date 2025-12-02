const express = require("express");
const {
 getAllKabaddiMatches,
 registerKabaddiMatch,
 getKabaddiMatchById,
 updateKabaddiExtra,
 updateKabaddiPlayerState,
 updateKabaddiStatus,
 updateKabaddiScore
} = require("../controllers/kabaddiController.js");

const router = express.Router();

router.post("/", registerKabaddiMatch);
router.get("/",getAllKabaddiMatches)
router.get("/:kabaddiId",getKabaddiMatchById)

// ✅ Update a player's score
router.put("/:kabaddiId/update-score", updateKabaddiScore);

// ✅ Update extra points
router.put("/:kabaddiId/update-extra", updateKabaddiExtra);

// ✅ Update match status (upcoming/live/completed)
router.put("/:kabaddiId/update-status", updateKabaddiStatus);

// ✅ Update player state (isRiding / isOut)
router.put("/:kabaddiId/update-player-state", updateKabaddiPlayerState);


module.exports = router;
