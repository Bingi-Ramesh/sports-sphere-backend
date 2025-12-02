const express = require("express");
const {
 getAllVolleyballMatches,
 registerVolleyballMatch,
 getVolleyballMatchById,
 updateVolleyballScore,

 updateVolleyballStatus,
} = require("../controllers/volleyballController.js");

const router = express.Router();

router.post("/", registerVolleyballMatch);
router.get("/",getAllVolleyballMatches)
router.get("/:volleyballId",getVolleyballMatchById)
// ✅ Update Score (+1)
router.put("/:volleyballId/update-score", updateVolleyballScore);



// ✅ Update Status
router.put("/:volleyballId/update-status", updateVolleyballStatus);

module.exports = router;
