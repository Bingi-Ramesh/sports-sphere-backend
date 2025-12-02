// models/Schedule.js
const mongoose=require('mongoose')


const teamMemberSchema = new mongoose.Schema({
  name: { type: String, required: true },
});

const scheduleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }, // Sport name
    players: { type: Number, required: true },
    team1: { type: String, required: true },
    team2: { type: String, required: true },
    team1Members: [{ type: String, required: true }],
    team2Members: [{ type: String, required: true }],
    date: { type: String, required: true },
    time: { type: String, required: true },
    status: {
      type: String,
      enum: ["upcoming", "live", "completed"],
      default: "upcoming",
    },
    winner: { type: String },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

const Schedule = mongoose.model("Schedule", scheduleSchema);
module.exports=Schedule
