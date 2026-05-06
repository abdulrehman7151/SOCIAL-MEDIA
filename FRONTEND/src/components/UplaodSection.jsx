// import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function UploadSection({ post, setpost }) {
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;

        setpost((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handleImage = (e) => {
        const file = e.target.files[0];

        if (file) {
            // Convert file to base64 data URL for persistent storage
            const reader = new FileReader();
            reader.onload = (event) => {
                setpost((prev) => ({
                    ...prev,
                    image: event.target.result // Store as base64 data URL
                }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleShare = async () => {
        try {
            // Retrieve the JWT token from localStorage (set during login)
            const token = localStorage.getItem("token");
            if (!token) {
                alert("You must be logged in to create a post");
                navigate("/signin");
                return;
            }

            // Send POST request to create the post, including the token in Authorization header
            const res = await axios.post(
                "http://localhost:3000/api/posts",
                post, // Send the post data (caption, image, location, tags) as the request body
                {
                    headers: {
                        Authorization: `Bearer ${token}` // Include JWT token for authentication
                    }
                }
            );

            console.log(res.data);
            alert("Post created successfully");

            navigate("/home"); // Navigate back to home after successful post creation
        } catch (err) {
            console.log(err);
            alert("Error creating post");
        }
        console.log(post);
    };
    return (
        <div className="upload-container">
            <div className="upload-card">

                {/* Header */}
                <div className="upload-header">
                    <h2 className="upload-title">Create Post</h2>
                    <button className="close-btn" onClick={() => navigate("/home")}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.8">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    </button>
                </div>

                {/* Upload Area */}
                <div className="upload-area">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#8e8e8e" strokeWidth="1.5">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <path d="m21 15-5-5L5 21" />
                    </svg>
                    <p className="upload-text">Click or drag to upload photo</p>
                    <input type="file" className="file-input" accept="image/*" onChange={handleImage} />
                </div>

                {/* Caption */}
                <div className="caption-section">
                    <label className="caption-label">Caption</label>
                    <textarea
                        name="caption"
                        placeholder="Write a caption..."
                        value={post.caption}
                        onChange={handleChange}
                        className="caption-textarea"
                    />
                </div>

                {/* Location */}
                <div className="location-section">
                    <label className="location-label">Add location</label>
                    <input
                        className="location-input"
                        name="location"
                        type="text"
                        placeholder="Search location..."
                        value={post.location}
                        onChange={handleChange}
                    />
                </div>

                {/* Tags */}
                <div className="tags-section">
                    <label className="tags-label">Add people</label>
                    <input
                        className="tags-input"
                        name="tags"
                        type="text"
                        placeholder="Tag people..."
                        value={post.tags}
                        onChange={handleChange}
                    />
                </div>

                {/* Action Buttons */}
                <div className="upload-actions">
                    <button className="cancel-btn">Cancel</button>
                    <button className="share-btn" onClick={handleShare}>Share</button>
                </div>

            </div>
        </div>
    );
}