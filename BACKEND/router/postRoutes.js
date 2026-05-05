const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { createPost, getUserPosts, getAllPosts, deletePost } = require("../controllers/postController");

router.post("/", authMiddleware, createPost);

router.get("/", getAllPosts);

router.get("/user/:userId", getUserPosts);

router.delete("/:postId", deletePost);

module.exports = router;