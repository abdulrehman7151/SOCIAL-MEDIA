const PostSchema = require("../model/postModel");
const AuthSchema = require("../model/authModel");

const createPost = async (req, res) => {
  try {
    // Extract post data from request body
    const { caption, image, location, tags } = req.body;
    // Get user ID from the authenticated user (set by authMiddleware from JWT token)
    const userId = req.user.id;

    // Create a new post document in the database
    const post = await PostSchema.create({
      user: userId, // Associate the post with the authenticated user
      caption,
      image,
      location,
      tags: tags ? tags.split(',').map(tag => tag.trim()) : [], // Split tags by comma and trim whitespace
    });

    // Send success response with the created post
    res.status(201).json({
      message: "Post created successfully",
      post,
    });

  } catch (err) {
    // Send error response if something goes wrong
    res.status(500).json({ message: err.message });
  }
};

const getUserPosts = async (req, res) => {
  try {
    const userId = req.params.userId;

    const posts = await PostSchema.find({ user: userId })
      .populate('user', 'username profilePic')
      .sort({ createdAt: -1 });

    res.status(200).json({
      posts,
      count: posts.length,
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getAllPosts = async (req, res) => {
  try {
    const posts = await PostSchema.find()
      .populate('user', 'username profilePic')
      .sort({ createdAt: -1 });

    res.status(200).json({
      posts,
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const deletePost = async (req, res) => {
  try {
    const postId = req.params.postId;
    const userId = req.user.id;

    const post = await PostSchema.findOneAndDelete({
      _id: postId,
      user: userId
    });

    if (!post) {
      return res.status(404).json({
        message: "Post not found or unauthorized"
      });
    }

    res.status(200).json({
      message: "Post deleted successfully"
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const toggleLikePost = async (req, res) => {
  try {
    const postId = req.params.postId;
    const userId = req.user.id;

    const post = await PostSchema.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    // We check if current user already liked this post to decide add/remove behavior.
    const alreadyLiked = post.likes.some((likedUserId) => String(likedUserId) === String(userId));

    if (alreadyLiked) {
      // We remove like when user taps like again (toggle behavior).
      post.likes = post.likes.filter((likedUserId) => String(likedUserId) !== String(userId));
    } else {
      // We add like when user has not liked the post yet.
      post.likes.push(userId);
    }

    await post.save();

    res.status(200).json({
      message: alreadyLiked ? "Post unliked" : "Post liked",
      likes: post.likes,
      likesCount: post.likes.length,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

module.exports = {
  createPost,
  getUserPosts,
  getAllPosts,
  deletePost,
  toggleLikePost,
};