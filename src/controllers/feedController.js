const Feed = require("../models/Feed");
const extractInterests = require("../utils/interestExtractor");

exports.createFeed = async (req, res, next) => {
  try {
    const { topic, descriptions, image } = req.body;

    if (!topic || !descriptions || descriptions.length === 0) {
      return res.status(400).json({
        message: "Topic and at least one description are required"
      });
    }

    // Combine text for interest extraction
    const combinedText =
      topic + " " + descriptions.join(" ");

    // 🔑 Auto-detect ONE interest
    const interest = extractInterests(combinedText);

    const feed = await Feed.create({
      user: req.userId,
      topic,
      descriptions,
      image,
      interest
    });

    res.status(201).json({
      message: "Feed created successfully",
      feed
    });
  } catch (error) {
    next(error);
  }
};

exports.getFeeds = async (req, res, next) => {
  try {
    const feeds = await Feed.find()
      .populate("user", "username avatar") // show minimal user info
      .sort({ createdAt: -1 }); // latest first

    res.status(200).json({
      count: feeds.length,
      feeds
    });
  } catch (error) {
    next(error);
  }
};
