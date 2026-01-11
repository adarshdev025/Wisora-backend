const app = require("./app");
const connectDB = require("./config/db");
const { PORT } = require("./config/env");

connectDB();

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});


// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// require("dotenv").config();
// console.log("DEBUG MONGO_URL =", process.env.MONGO_URL);

// const app = express();
// app.use(express.json());
// app.use(cors());
// const authRoutes = require("./routes/auth");
// app.use("/api/auth", authRoutes);

// // Connect to MongoDB
// mongoose.connect(process.env.MONGO_URL)
//   .then(() => console.log("MongoDB Connected ✔"))
//   .catch((err) => console.log("DB Error:", err));

// // Test API
// app.get("/", (req, res) => {
//   res.send("Wisora backend running...");
// });

// // Start Server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log("Server running on port " + PORT));
