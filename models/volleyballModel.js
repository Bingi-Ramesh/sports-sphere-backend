const mongoose=require("mongoose")

const volleyballSchema = new mongoose.Schema(
  {
    sportId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Sport",
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    team1: {
      type: String,
      required: true,
    },
    team2: {
      type: String,
      required: true,
    },
    team1Members: {
      type: [String],
      required: true,
    },
    team2Members: {
      type: [String],
      required: true,
    },
    date: {
      type: String,
      required: true,
    },
    time: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      default: "upcoming",
    },
    team1Score: {
      type: Number,
      default: 0,
    },
    team1ExtraScore: {
      type: Number,
      default: 0,
    },
    team2Score: {
      type: Number,
      default: 0,
    },
    team2ExtraScore: {
      type: Number,
      default: 0,
    },
    team1Messages: {
      type: [String],
      default: [],
    },
    team2Messages: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true }
);

const Volleyball=mongoose.model("Volleyball",volleyballSchema)
module.exports=Volleyball
