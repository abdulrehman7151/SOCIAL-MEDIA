const mongoose = require("mongoose");

const postSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AuthSchema',
      required: true,
    },

    caption: {
      type: String,
      required: true,
      maxlength: 500,
    },

    image: {
      type: String,
      default: "",
    },

    location: {
      type: String,
      default: "",
    },

    tags: [{
      type: String,
      trim: true,
    }],

    likes: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: 'AuthSchema'
    }],

    comments: [{
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'AuthSchema',
        required: true,
      },

      text: {
        type: String,
        required: true,
      },

      createdAt: {
        type: Date,
        default: Date.now,
      }
    }]
  },
  {
    timestamps: true
  }
);

const PostSchema = mongoose.model("PostSchema", postSchema);
module.exports = PostSchema;