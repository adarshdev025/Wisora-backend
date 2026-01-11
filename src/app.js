const express = require("express");
const cors = require("cors");
const errorHandler = require("./middlewares/error.middleware");
const authRoutes = require("./routes/auth");
const feedRoutes = require("./routes/feed");


const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/feeds", feedRoutes);
app.get("/", (req, res) => {
  res.send("Wisora API running");
});

app.use(errorHandler);

module.exports = app;
