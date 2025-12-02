const Volleyball = require("../models/volleyballModel.js");

// ✅ Register Volleyball Match
const registerVolleyballMatch = async (req, res) => {
  try {
    const {
      sportId,
      userId,
      team1,
      team2,
      team1Members,
      team2Members,
      date,
      time,
    } = req.body;

    if (
      !sportId ||
      !userId ||
      !team1 ||
      !team2 ||
      !team1Members ||
      !team2Members ||
      !date ||
      !time
    ) {
      return res.status(400).json({ message: "All required fields must be provided" });
    }

    const newMatch = new Volleyball({
      sportId,
      userId,
      team1,
      team2,
      team1Members,
      team2Members,
      date,
      time,
      status: "upcoming", // default
      team1Score: 0,
      team2Score: 0,
      team1ExtraScore: 0,
      team2ExtraScore: 0,
      team1Messages: [],
      team2Messages: [],
    });

    await newMatch.save();

    res.status(201).json({
      message: "Volleyball match registered successfully",
      match: newMatch,
    });
  } catch (err) {
    console.error("Error registering volleyball match:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Get all Volleyball Matches
const getAllVolleyballMatches = async (req, res) => {
  try {
    const matches = await Volleyball.find();
    res.status(200).json({ matches });
  } catch (err) {
    console.error("Error fetching volleyball matches:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Get Volleyball Match by ID
const getVolleyballMatchById = async (req, res) => {
  try {
    const { volleyballId } = req.params;
    const match = await Volleyball.findById(volleyballId);

    if (!match) {
      return res.status(404).json({ message: "Volleyball match not found" });
    }

    res.status(200).json({ match });
  } catch (err) {
    console.error("Error fetching volleyball match by ID:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};






const updateVolleyballScore = async (req, res) => {
  try {
    const { volleyballId } = req.params;
    const updateData = req.body;

    const match = await Volleyball.findById(volleyballId);
    if (!match) return res.status(404).json({ message: "Match not found" });

    // 🧠 Update scores if provided
    if (typeof updateData.team1Score === "number") match.team1Score = updateData.team1Score;
    if (typeof updateData.team2Score === "number") match.team2Score = updateData.team2Score;
    if (typeof updateData.team1ExtraScore === "number") match.team1ExtraScore = updateData.team1ExtraScore;
    if (typeof updateData.team2ExtraScore === "number") match.team2ExtraScore = updateData.team2ExtraScore;

    // 🗒️ Update messages if provided
    if (Array.isArray(updateData.team1Messages)) {
      match.team1Messages = updateData.team1Messages;
      match.markModified("team1Messages");
    }
    if (Array.isArray(updateData.team2Messages)) {
      match.team2Messages = updateData.team2Messages;
      match.markModified("team2Messages");
    }

    await match.save();

    return res.json({
      message: "Volleyball match updated successfully",
      updatedMatch: match,
    });
  } catch (error) {
    console.error("Error updating volleyball score:", error);
    res.status(500).json({ message: "Server error", error });
  }
};




// ✅ Update Volleyball Match Status
const updateVolleyballStatus = async (req, res) => {
    try {
      const { volleyballId } = req.params;
      const { status } = req.body;
  
      const match = await Volleyball.findById(volleyballId);
      if (!match) return res.status(404).json({ message: "Match not found" });
  
    
     
  
      match.status = status;
      await match.save();
  
      return res.json({
        message: "Status updated successfully",
        updatedMatch: match,
      });
    } catch (error) {
      console.error("Error updating volleyball status:", error);
      res.status(500).json({ message: "Server error", error });
    }
  };
  


module.exports = {
  registerVolleyballMatch,
  getAllVolleyballMatches,
  getVolleyballMatchById,
  updateVolleyballScore,
 
  updateVolleyballStatus,
};
