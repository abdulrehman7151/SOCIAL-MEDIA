const AuthSchema = require("../model/authModel");
const jwt = require("jsonwebtoken"); // Import jsonwebtoken library to generate and verify JWT tokens

const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await AuthSchema.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const existingUserName = await AuthSchema.findOne({ username });
    if (existingUserName) {
        return res.status(400).json({ message:"username is already taken"})
    }

    const user = await AuthSchema.create({
      username,
      email,
      password,
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const signin = async (req, res) => {
    try {
        const { email, password } = req.body; // email here can be email or username

        // Find user by email or username (case-insensitive for email)
        const user = await AuthSchema.findOne({
            $or: [
                { email: email.toLowerCase() }, // Allow login with email
                { username: email } // Allow login with username
            ]
        });
        if (!user) {
           return res.status(400).json({ message: "Invalid credentials" });
        }

        // Check password (plain text comparison - consider hashing in production)
        if (user.password !== password) {
          return res.status(400).json({ message: "Invalid credentials" });
        }

        // Generate JWT token with user ID
        const token = jwt.sign(
            { id: user._id }, // Payload contains user ID
            "secretkey", // Secret key (use environment variable in production)
            { expiresIn: "1d" } // Token expires in 1 day
        );

        // Send success response with token and user data
        res.status(200).json({
            message: "Login successful",
            token, // JWT token for authentication
            user: {
              id: user._id,
              username: user.username,
              email: user.email,
            },
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const getProfile = async (req, res) => {
    try {
        const userId = req.params.userId;

        const user = await AuthSchema.findById(userId).select('-password');
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                bio: user.bio,
                profilePic: user.profilePic,
                followers: user.followers.length,
                following: user.following.length,
                createdAt: user.createdAt,
            }
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const updateProfile = async (req, res) => {
    try {
        const userId = req.params.userId;
        const { username, bio, profilePic } = req.body;

        if (username) {
            const existingUser = await AuthSchema.findOne({
                username,
                _id: { $ne: userId }
            });
            if (existingUser) {
                return res.status(400).json({ message: "Username is already taken" });
            }
        }

        const updatedUser = await AuthSchema.findByIdAndUpdate(
            userId,
            {
                ...(username && { username }),
                ...(bio !== undefined && { bio }),
                ...(profilePic !== undefined && { profilePic }),
            },
            { new: true }
        ).select('-password');

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({
            message: "Profile updated successfully",
            user: {
                id: updatedUser._id,
                username: updatedUser.username,
                email: updatedUser.email,
                bio: updatedUser.bio,
                profilePic: updatedUser.profilePic,
                followers: updatedUser.followers.length,
                following: updatedUser.following.length,
            }
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = { register, signin, getProfile, updateProfile };