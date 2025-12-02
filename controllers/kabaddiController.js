const Kabaddi = require("../models/kabaddiModel.js");

// --------------------------------------------------
// 1️⃣ Register a New Kabaddi Match
// --------------------------------------------------


const registerKabaddiMatch = async (req, res) => {
  try {
    const {
      sportId,
      userId,
      team1,
      team2,
      team1Members,
      team2Members,
      date,
      time
    } = req.body;

    // Validation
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

    // Helper to build score object for 7 members
    const buildTeamScore = (prefix, membersArray) => {
      const scoreObj = {};
      for (let i = 1; i <= 7; i++) {
        const key = `${prefix}Member${i}`; // e.g. team1Member1
        scoreObj[key] = {
          name: membersArray && membersArray[i - 1] ? membersArray[i - 1] : "",
          score: 0,
          isRiding: false,
          isOut: false
        };
      }
      scoreObj.extraScore = 0;
      scoreObj.totalScore = 0;
      return scoreObj;
    };

    // Build the team score objects with names populated
    const team1Score = buildTeamScore("team1", team1Members);
    const team2Score = buildTeamScore("team2", team2Members);

    // Create new match
    const newMatch = new Kabaddi({
      sportId,
      userId,
      team1,
      team2,
      team1Members,
      team2Members,
      date,
      time,
      team1Score,
      team2Score
    });

    await newMatch.save();

    return res.status(201).json({
      message: "Kabaddi match registered successfully",
      match: newMatch
    });
  } catch (err) {
    console.error("Error registering kabaddi match:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};




// --------------------------------------------------
// 2️⃣ Get All Kabaddi Matches
// --------------------------------------------------
const getAllKabaddiMatches = async (req, res) => {
  try {
    const matches = await Kabaddi.find().sort({ date: 1, time: 1 });
    return res.status(200).json({ matches });
  } catch (err) {
    console.error("Error fetching kabaddi matches:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// --------------------------------------------------
// 3️⃣ Get Kabaddi Match by ID
// --------------------------------------------------
const getKabaddiMatchById = async (req, res) => {
  try {
    const { kabaddiId } = req.params;
    const match = await Kabaddi.findById(kabaddiId);

    if (!match) {
      return res.status(404).json({ message: "Kabaddi match not found" });
    }

    return res.status(200).json({ match });
  } catch (err) {
    console.error("Error fetching kabaddi match by ID:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};




// --------------------------------------------------
// 1️⃣ Update Player Score (+1, +2, +3)
// --------------------------------------------------
const updateKabaddiScore = async (req, res) => {
  try {
    const { teamKey, memberKey, runValue } = req.body;
    const { kabaddiId } = req.params;

    if (!teamKey || !memberKey || runValue === undefined) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const match = await Kabaddi.findById(kabaddiId);
    if (!match) return res.status(404).json({ message: "Match not found" });

    const team = match[teamKey];
    if (!team || !team[memberKey]) {
      return res.status(400).json({ message: "Invalid team/member key" });
    }

    // ✅ Update player score
    team[memberKey].score += Number(runValue);

    // ✅ Recalculate total
    const memberKeys = Object.keys(team).filter((key) => key.includes("Member"));
    team.totalScore =
      memberKeys.reduce((sum, key) => sum + (team[key].score || 0), 0) +
      (team.extraScore || 0);
      match.markModified(teamKey);
    await match.save();
    res.status(200).json({ message: "Score updated successfully", match });
  } catch (err) {
    console.error("Error updating kabaddi score:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// --------------------------------------------------
// 2️⃣ Update Extra Score (+1)
// --------------------------------------------------
const updateKabaddiExtra = async (req, res) => {
  try {
    const { teamKey, extraValue } = req.body;
    const { kabaddiId } = req.params;

    if (!teamKey) {
      return res.status(400).json({ message: "Missing team key" });
    }

    const match = await Kabaddi.findById(kabaddiId);
    if (!match) return res.status(404).json({ message: "Match not found" });

    const team = match[teamKey];
    if (!team) return res.status(400).json({ message: "Invalid team key" });

    team.extraScore += Number(extraValue || 1);

    // ✅ Recalculate total
    const memberKeys = Object.keys(team).filter((key) => key.includes("Member"));
    team.totalScore =
      memberKeys.reduce((sum, key) => sum + (team[key].score || 0), 0) +
      (team.extraScore || 0);
      match.markModified(teamKey);
    await match.save();
    res.status(200).json({ message: "Extra score updated successfully", match });
  } catch (err) {
    console.error("Error updating kabaddi extra:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// --------------------------------------------------
// 3️⃣ Update Match Status (upcoming/live/completed)
// --------------------------------------------------
const updateKabaddiStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const { kabaddiId } = req.params;

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    const match = await Kabaddi.findByIdAndUpdate(
      kabaddiId,
      { status },
      { new: true, runValidators: true }
    );

    if (!match) {
      return res.status(404).json({ message: "Match not found" });
    }

    res.status(200).json({ message: "Status updated successfully", match });
  } catch (err) {
    console.error("Error updating kabaddi status:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// --------------------------------------------------
// 4️⃣ Update Player State (isRiding / isOut)
// --------------------------------------------------
// Update player state (isRiding / isOut) — robust version
const updateKabaddiPlayerState = async (req, res) => {
  try {
    const { teamKey, memberKey, field, value } = req.body;
    const { kabaddiId } = req.params;

    // Basic presence/type checks for required string fields
    if (typeof teamKey !== "string" || typeof memberKey !== "string" || typeof field !== "string") {
      return res.status(400).json({
        message:
          "Missing or invalid required fields. Expect: { teamKey: string, memberKey: string, field: string, value?: boolean }",
      });
    }

    // Only allow these two fields to be modified
    if (field !== "isRiding" && field !== "isOut") {
      return res.status(400).json({ message: "Invalid field name. Allowed: isRiding, isOut" });
    }

    const match = await Kabaddi.findById(kabaddiId);
    if (!match) return res.status(404).json({ message: "Match not found" });

    const team = match[teamKey];
    if (!team || !team[memberKey]) {
      return res.status(400).json({ message: "Invalid teamKey or memberKey" });
    }

    // If `value` was provided (could be false), use it. Otherwise toggle current value.
    const hasValue = Object.prototype.hasOwnProperty.call(req.body, "value");
    if (hasValue) {
      // coerce to boolean explicitly
      team[memberKey][field] = Boolean(value);
    } else {
      // toggle current value (undefined treated as false)
      const current = Boolean(team[memberKey][field]);
      team[memberKey][field] = !current;
    }

    // IMPORTANT: tell mongoose this nested object changed
    match.markModified(teamKey);

    await match.save();
    return res.status(200).json({ message: `${field} updated`, match });
  } catch (err) {
    console.error("Error updating player state:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};




module.exports = {
  registerKabaddiMatch,
  getAllKabaddiMatches,
  getKabaddiMatchById,
  updateKabaddiScore,
  updateKabaddiExtra,
  updateKabaddiStatus,
  updateKabaddiPlayerState
};
