const Cricket = require("../models/cricketModel.js");

const createCricket = async (req, res) => {
  try {
    const {
      sportId,
      team1,
      team2,
      team1Members,
      team2Members,
      date,
      time,
      userId
    } = req.body;

    // Validate required fields
    if (
      !sportId ||
      !team1 ||
      !team2 ||
      !team1Members ||
      !team2Members ||
      !date ||
      !time ||
      !userId
    ) {
      return res.status(400).json({ message: "All required fields must be provided" });
    }

    // Validate that there are 11 players in each team (optional, but recommended)
    if (team1Members.length !== 11 || team2Members.length !== 11) {
      return res.status(400).json({ message: "Each team must have exactly 11 members" });
    }

    // Build team1Score and team2Score dynamically using the members
    const team1Score = {};
    const team2Score = {};

    team1Members.forEach((member, index) => {
      team1Score[`team1Member${index + 1}`] = {
        name: member,
        score: 0,
        fours:0,
        sixes:0
      };
    });

    team2Members.forEach((member, index) => {
      team2Score[`team2Member${index + 1}`] = {
        name: member,
        score: 0,
        fours:0,
        sixes:0
      };
    });

    // Add extraScore, totalScore, and oversCompleted defaults
    team1Score.extraScore = 0;
    team1Score.totalScore = 0;
    team1Score.oversCompleted = 0.0;

    team2Score.extraScore = 0;
    team2Score.totalScore = 0;
    team2Score.oversCompleted = 0.0;

    // Create new cricket match document
    const newCricketMatch = new Cricket({
      sportId,
      team1,
      team2,
      team1Members,
      team2Members,
      date,
      time,
      team1Score,
      team2Score,
      userId
    });

    const savedMatch = await newCricketMatch.save();

    res.status(201).json({
      message: "Cricket match created successfully",
      match: savedMatch
    });
  } catch (error) {
    console.error("Error creating cricket match:", error);
    res.status(500).json({
      message: "Server error while creating cricket match",
      error: error.message
    });
  }
};




const getAllCricketMatches = async (req, res) => {
    try {
      const matches = await Cricket.find();
  
      res.status(200).json({
        message: "Cricket matches fetched successfully",
        matches
      });
    } catch (error) {
      console.error("Error fetching cricket matches:", error);
      res.status(500).json({
        message: "Server error while fetching cricket matches",
        error: error.message
      });
    }
  };



  const getCricketMatchById = async (req, res) => {
    try {
      const { cricketId } = req.params; // get ID from route params
  
      // Validate ID
      if (!cricketId) {
        return res.status(400).json({ message: "Cricket ID is required" });
      }
  
      const match = await Cricket.findById(cricketId);
  
      if (!match) {
        return res.status(404).json({ message: "Cricket match not found" });
      }
  
      res.status(200).json({
        message: "Cricket match fetched successfully",
        match
      });
    } catch (error) {
      console.error("Error fetching cricket match:", error);
      res.status(500).json({
        message: "Server error while fetching cricket match",
        error: error.message
      });
    }
  };





// --------------------------------------------------
// 1️⃣ Update Member Score (+1, +2, +3, +4, +6)
// --------------------------------------------------
const updateScore = async (req, res) => {
  try {
    const { teamKey, memberKey, runValue } = req.body;
    const { cricketId } = req.params;

    if (!teamKey || !memberKey || !runValue) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const match = await Cricket.findById(cricketId);
    if (!match) return res.status(404).json({ message: "Match not found" });

    // Access correct team and member
    const team = match[teamKey];
    // console.log("team",team);
    if (!team || !team[memberKey])
      return res.status(400).json({ message: "Invalid team/member key" });
// console.log("team[memberKey]",team[memberKey])
    // Increment score
    team[memberKey].score += Number(runValue);
// console.log(team[memberKey].score)
    // Track fours/sixes if applicable
    if (runValue === 4) team[memberKey].fours += 1;
    if (runValue === 6) team[memberKey].sixes += 1;

    // Recalculate totals
    const playerKeys = Object.keys(team).filter((k) => k.includes("Member"));
    team.totalScore =
      playerKeys.reduce((sum, key) => sum + (team[key].score || 0), 0) +
      (team.extraScore || 0);

    team.totalFours = playerKeys.reduce((sum, key) => sum + (team[key].fours || 0), 0);
    team.totalSixes = playerKeys.reduce((sum, key) => sum + (team[key].sixes || 0), 0);

    match[teamKey] = team;
    match.markModified(teamKey);
    await match.save();
    return res.status(200).json({ message: "Score updated", match });
  } catch (err) {
    console.error("Error updating score:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// --------------------------------------------------
// 2️⃣ Update Extra Score (+1 only)
// --------------------------------------------------
const updateExtra = async (req, res) => {
  try {
    const { teamKey, extraValue } = req.body;
    const { cricketId } = req.params;

    const match = await Cricket.findById(cricketId);
    if (!match) return res.status(404).json({ message: "Match not found" });

    const team = match[teamKey];
    if (!team) return res.status(400).json({ message: "Invalid team key" });

    team.extraScore += Number(extraValue || 1);

    // Recalculate total
    const playerKeys = Object.keys(team).filter((k) => k.includes("Member"));
    team.totalScore =
      playerKeys.reduce((sum, key) => sum + (team[key].score || 0), 0) +
      (team.extraScore || 0);

    match[teamKey] = team;
    match.markModified(teamKey);
    await match.save();
    return res.status(200).json({ message: "Extra updated", match });
  } catch (err) {
    console.error("Error updating extra:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// --------------------------------------------------
// 3️⃣ Update Overs (manual entry)
// --------------------------------------------------
const updateOvers = async (req, res) => {
  try {
    const { teamKey, oversCompleted } = req.body;
    const { cricketId } = req.params;

    const match = await Cricket.findById(cricketId);
    if (!match) return res.status(404).json({ message: "Match not found" });

    const team = match[teamKey];
    if (!team) return res.status(400).json({ message: "Invalid team key" });

    team.oversCompleted = Number(oversCompleted);
    match[teamKey] = team;
    match.markModified(teamKey);
    await match.save();
    return res.status(200).json({ message: "Overs updated", match });
  } catch (err) {
    console.error("Error updating overs:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// --------------------------------------------------
// 4️⃣ Update Match Status (upcoming/live/completed)
// --------------------------------------------------
const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { cricketId } = req.params;

    if (!status) return res.status(400).json({ message: "Status is required" });

    const match = await Cricket.findByIdAndUpdate(
      cricketId,
      { status },
      { new: true, runValidators: true }
    );

    if (!match) return res.status(404).json({ message: "Match not found" });

    return res.status(200).json({ message: "Status updated", match });
  } catch (err) {
    console.error("Error updating status:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

  
module.exports = {
   createCricket,
   getAllCricketMatches, 
   getCricketMatchById,
   updateScore,
   updateExtra,
   updateOvers,
   updateStatus };
