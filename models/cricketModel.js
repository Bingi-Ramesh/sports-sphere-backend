const mongoose = require("mongoose");

const cricketSchema = new mongoose.Schema({
  sportId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "Sport"
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: "User"
  },
  team1: {
    type: String,
    required: true
  },
  team2: {
    type: String,
    required: true
  },
  team1Members: {
    type: [String],
    required: true
  },
  team2Members: {
    type: [String],
    required: true
  },
  date: {
    type: String,
    required: true
  },
  time: {
    type: String,
    required: true
  },
  status:{
    type:String,
    default:"Upcoming"
  },

  // Updated team1Score structure
  team1Score: {
    type: Object,
    default: {
      team1Member1: { name: "", score: 0,fours:0,sixes:0},
      team1Member2: { name: "", score: 0,fours:0,sixes:0 },
      team1Member3: { name: "", score: 0,fours:0,sixes:0 },
      team1Member4: { name: "", score: 0,fours:0,sixes:0 },
      team1Member5: { name: "", score: 0,fours:0,sixes:0 },
      team1Member6: { name: "", score: 0,fours:0,sixes:0 },
      team1Member7: { name: "", score: 0,fours:0,sixes:0 },
      team1Member8: { name: "", score: 0,fours:0,sixes:0 },
      team1Member9: { name: "", score: 0,fours:0,sixes:0 },
      team1Member10: { name: "", score: 0,fours:0,sixes:0 },
      team1Member11: { name: "", score: 0,fours:0,sixes:0 },
      extraScore: 0,
      totalScore: 0,
      oversCompleted: 0.0,
      totalFours:0,
      totalSixes:0
    }
  },

  // Updated team2Score structure
  team2Score: {
    type: Object,
    default: {
      team2Member1: { name: "", score: 0,fours:0,sixes:0 },
      team2Member2: { name: "", score: 0,fours:0,sixes:0 },
      team2Member3: { name: "", score: 0,fours:0,sixes:0 },
      team2Member4: { name: "", score: 0,fours:0,sixes:0 },
      team2Member5: { name: "", score: 0,fours:0,sixes:0 },
      team2Member6: { name: "", score: 0,fours:0,sixes:0 },
      team2Member7: { name: "", score: 0,fours:0,sixes:0 },
      team2Member8: { name: "", score: 0,fours:0,sixes:0 },
      team2Member9: { name: "", score: 0,fours:0,sixes:0 },
      team2Member10: { name: "", score: 0,fours:0,sixes:0 },
      team2Member11: { name: "", score: 0,fours:0,sixes:0 },
      extraScore: 0,
      totalScore: 0,
      totalFours:0,
      totalSixes:0,
      oversCompleted: 0.0
    }
  },

  isTeam1Batting: {
    type: Boolean,
    default: false
  },
  isTeam1Bowling: {
    type: Boolean,
    default: false
  },
  isTeam2Batting: {
    type: Boolean,
    default: false
  },
  isTeam2Bowling: {
    type: Boolean,
    default: false
  }
});

const Cricket = mongoose.model("Cricket", cricketSchema);

module.exports = Cricket;
