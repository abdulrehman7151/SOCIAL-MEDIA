const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { createPost, getUserPosts, getAllPosts, deletePost, toggleLikePost } = require("../controllers/postController");

router.post("/", authMiddleware, createPost);

router.get("/", getAllPosts);

router.get("/user/:userId", getUserPosts);

// We protect like route so one authenticated user can like/unlike as themselves.
router.patch("/:postId/like", authMiddleware, toggleLikePost);

// We protect delete route so controller can trust req.user and allow only owner deletion.
router.delete("/:postId", authMiddleware, deletePost);

module.exports = router;