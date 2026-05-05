const mongoose = require("mongoose")
const authSchema = new mongoose.Schema(
    {
          username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      minlength: 6,
    },

    bio: {
      type: String,
      default: "",
      maxlength: 500,
    },

    profilePic: {
      type: String,
      default: "",
    },

    followers: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AuthSchema'
    }],

    following: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AuthSchema'
    }]
    },
    {
      timestamps: true
    }
)
const AuthSchema = mongoose.model("AuthSchema", authSchema);

module.exports = AuthSchema;