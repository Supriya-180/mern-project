const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Comment = require("../models/Comment");
const authMiddleware = require("../middleware/authjwt");

// GET all comments for a post
router.get("/:postId", async (req, res) => {
  const { postId } = req.params;
  if (!mongoose.Types.ObjectId.isValid(postId)) {
    return res.status(400).json({ message: "Invalid post ID" });
  }
  try {
    const comments = await Comment.find({ post: postId })
      .populate("user", "email")
      .sort({ createdAt: -1 });
    res.json({ data: comments });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// POST a new comment for a post
router.post("/:postId", authMiddleware, async (req, res) => {
  const { postId } = req.params;
  const { content } = req.body;

  if (!mongoose.Types.ObjectId.isValid(postId)) {
    return res.status(400).json({ message: "Invalid post ID" });
  }
  if (!content) {
    return res.status(400).json({ message: "Content is required" });
  }

  try {
    const comment = await Comment.create({
      content,
      post: postId,
      user: req.user.id,
    });
    const populated = await comment.populate("user", "email");
    res.status(201).json({ data: populated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
