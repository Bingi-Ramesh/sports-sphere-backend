const express = require("express");
const {
    createSchedule,
    getAllSchedules,
    getScheduleById
} = require("../controllers/sportsController.js");

const router = express.Router();

router.post("/", createSchedule);
router.get("/", getAllSchedules);
router.get("/:id",getScheduleById)


module.exports = router;
