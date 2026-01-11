const router = require("express").Router();
const { createFeed, getFeeds } = require("../controllers/feedController");
const authMiddleware = require("../middlewares/auth.middleware");

// Create feed (protected)
router.post("/", authMiddleware, createFeed);

// Get feeds (public or protected – your choice)
router.get("/", getFeeds);

module.exports = router;
