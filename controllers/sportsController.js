// controllers/scheduleController.js
const Schedule = require("../models/sportsModel.js");

// ✅ Create (Store) a new scheduled game
const createSchedule = async (req, res) => {
  try {
    const {
      name,
      players,
      team1,
      team2,
      team1Members,
      team2Members,
      date,
      time,
      status,
      winner,
      userId,
    } = req.body;

    const newSchedule = new Schedule({
      name,
      players,
      team1,
      team2,
      team1Members,
      team2Members,
      date,
      time,
      status,
      winner,
      userId,
    });

    await newSchedule.save();
    res.status(201).json({ message: "Game scheduled successfully", newSchedule });
  } catch (error) {
    console.error("Error creating schedule:", error);
    res.status(500).json({ message: "Failed to schedule game", error: error.message });
  }
};

// ✅ Get all scheduled games
const getAllSchedules = async (req, res) => {
  try {
    const schedules = await Schedule.find().populate("userId", "name email");
    res.status(200).json(schedules);
  } catch (error) {
    console.error("Error fetching schedules:", error);
    res.status(500).json({ message: "Failed to fetch schedules", error: error.message });
  }
};


const getScheduleById = async (req, res) => {
  try {
    const { id } = req.params;

    // Find schedule by ID and populate user info
    const schedule = await Schedule.findById(id).populate("userId", "name email");

    if (!schedule) {
      return res.status(404).json({ message: "Game not found" });
    }

    res.status(200).json(schedule);
  } catch (error) {
    console.error("Error fetching schedule:", error);
    res.status(500).json({ message: "Failed to fetch game", error: error.message });
  }
};

module.exports = { createSchedule, getAllSchedules, getScheduleById };
