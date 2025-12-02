const express =require("express")
const mongoose=require("mongoose");
const dotenv = require("dotenv");
const userRoutes = require("./routes/userRoutes");
const sportsRoutes=require("./routes/sportsRoutes");
const cricketRoutes=require("./routes/cricketRoutes");
const kabaddiRoutes=require("./routes/kabaddiRoutes");
const volleyballRoutes=require("./routes/volleyballRoutes")
const cors = require("cors");
dotenv.config();

const app = express();
app.use(express.json());

app.use(cors());

// If you need JSON parsing
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// MongoDB Connection
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Connection Failed:", err));

  app.use("/api/users", userRoutes);
  app.use("/api/sports",sportsRoutes);
app.use("/api/cricket",cricketRoutes);
app.use("/api/kabaddi",kabaddiRoutes)
app.use("/api/volleyball",volleyballRoutes)
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
