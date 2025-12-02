const mongoose = require("mongoose");

const kabaddiSchema = new mongoose.Schema({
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
  status:{
    type:String,
    default:"Upcoming"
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

  team1Score: {
    type: Object,
    default: {
      team1Member1: { name: "", score: 0, isRiding: false, isOut: false },
      team1Member2: { name: "", score: 0, isRiding: false, isOut: false },
      team1Member3: { name: "", score: 0, isRiding: false, isOut: false },
      team1Member4: { name: "", score: 0, isRiding: false, isOut: false },
      team1Member5: { name: "", score: 0, isRiding: false, isOut: false },
      team1Member6: { name: "", score: 0, isRiding: false, isOut: false },
      team1Member7: { name: "", score: 0, isRiding: false, isOut: false },
      extraScore: 0,
      totalScore: 0
    }
  },

  team2Score: {
    type: Object,
    default: {
      team2Member1: { name: "", score: 0, isRiding: false, isOut: false },
      team2Member2: { name: "", score: 0, isRiding: false, isOut: false },
      team2Member3: { name: "", score: 0, isRiding: false, isOut: false },
      team2Member4: { name: "", score: 0, isRiding: false, isOut: false },
      team2Member5: { name: "", score: 0, isRiding: false, isOut: false },
      team2Member6: { name: "", score: 0, isRiding: false, isOut: false },
      team2Member7: { name: "", score: 0, isRiding: false, isOut: false },
      extraScore: 0,
      totalScore: 0
    }
  }
});

const Kabaddi = mongoose.model("Kabaddi", kabaddiSchema);

module.exports = Kabaddi;
