import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";


export default function Profilepage() {
    const navigate = useNavigate();

    const [isEditing, setIsEditing] = useState(false);
    

    const [profileData, setProfileData] = useState({
        name: "",
        bio: "",
        profilePic: "",
        followers: 0,
        following: 0,
    });

    const [userPosts, setUserPosts] = useState([]);

    const [loading, setLoading] = useState(true);
    // We track which post menu is open so only one three-dots dropdown is visible at a time.
    const [activePostMenuId, setActivePostMenuId] = useState(null);

    const [userId, setUserId] = useState(null);


    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            const user = JSON.parse(storedUser);
            setUserId(user.id);
        } else {
            setLoading(false);
        }
    }, []);


    const fetchProfile = useCallback(async () => {
        try {
            const response = await axios.get(`http://localhost:3000/api/auth/profile/${userId}`);
            const userData = response.data.user;
            setProfileData({
                name: userData.username,
                bio: userData.bio || "",
                profilePic: userData.profilePic || "",
                followers: userData.followers,
                following: userData.following,
            });
        } catch (error) {
            console.error("Error fetching profile:", error);
            setProfileData({
                name: "User",
                bio: "",
                profilePic: "",
                followers: 0,
                following: 0,
            });
        } finally {
            setLoading(false);
        }
    }, [userId]);

    const fetchUserPosts = useCallback(async () => {
        try {
            const response = await axios.get(`http://localhost:3000/api/posts/user/${userId}`);
            setUserPosts(response.data.posts);
        } catch (error) {
            console.error("Error fetching posts:", error);
            setUserPosts([]);
        }
    }, [userId]);

    useEffect(() => {
        if (userId) {
            fetchProfile();
            fetchUserPosts();
        }
    }, [userId, fetchProfile, fetchUserPosts]);

    const handleEditToggle = () => {
        setIsEditing(!isEditing);
    };

    const handleProfilePicChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            // We use base64 conversion so image persists after page refresh or backend save.
            const reader = new FileReader();
            reader.onload = (event) => {
                setProfileData(prev => ({
                    ...prev,
                    profilePic: event.target.result
                }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = async () => {
        try {
            const updateData = {
                username: profileData.name,
                bio: profileData.bio,
                profilePic: profileData.profilePic,
            };

            const response = await axios.put(`http://localhost:3000/api/auth/profile/${userId}`, updateData);

            if (response.data.user) {
                setProfileData(prev => ({
                    ...prev,
                    ...response.data.user,
                    name: response.data.user.username,
                }));
            }

            setIsEditing(false);
        } catch (error) {
            console.error("Error updating profile:", error);
            alert("Failed to update profile");
        }
    };

    const handleDeletePostFromProfile = async (postId) => {
        try {
            // We read token because delete-post API is protected and needs authentication.
            const token = localStorage.getItem("token");
            if (!token) {
                alert("Please sign in first.");
                return;
            }

            await axios.delete(`http://localhost:3000/api/posts/${postId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            // We update profile grid immediately so deleted post disappears without page reload.
            setUserPosts((prev) => prev.filter((singlePost) => singlePost._id !== postId));
            setActivePostMenuId(null);
        } catch (error) {
            console.error("Error deleting profile post:", error);
            alert("Failed to delete post");
        }
    };

    if (loading) {
        return (
            <div className="loading-overlay">
                <div className="loading-content">
                    <div className="loading-spinner"></div>
                    <p>Loading...</p>
                </div>
            </div>
        );
    }

    if (!userId) {
        return (
            <div className="profile-container">
                <div className="profile-header">
                    <button className="back-btn" onClick={() => navigate("/")}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.8">
                            <line x1="19" y1="12" x2="5" y2="12" />
                            <polyline points="12 19 5 12 12 5" />
                        </svg>
                    </button>

                    <h1 className="profile-username">Demo Profile</h1>

                    <button className="menu-btn">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="#000">
                            <circle cx="12" cy="5" r="2" />
                            <circle cx="12" cy="12" r="2" />
                            <circle cx="12" cy="19" r="2" />
                        </svg>
                    </button>
                </div>

                <div className="profile-info">
                    <div className="profile-avatar">
                        <div className="avatar-placeholder">DP</div>
                    </div>

                    <div className="profile-details">
                        <p className="profile-name">Demo User</p>
                        <p className="profile-bio">This is a demo profile. Please sign in to access your real profile.</p>
                    </div>

                    <button className="edit-icon-btn" onClick={() => navigate('/')} title="Sign In">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0095f6" strokeWidth="2">
                            <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                            <polyline points="10 17 15 12 10 7" />
                            <line x1="15" y1="12" x2="3" y2="12" />
                        </svg>
                    </button>
                </div>

                <div className="profile-stats">
                    <div className="stat-item">
                        <p className="stat-count">0</p>
                        <p className="stat-label">Posts</p>
                    </div>

                    <div className="stat-item">
                        <p className="stat-count">0</p>
                        <p className="stat-label">Followers</p>
                    </div>

                    <div className="stat-item">
                        <p className="stat-count">0</p>
                        <p className="stat-label">Following</p>
                    </div>
                </div>

                <div className="posts-section">
                    <h2 className="posts-title">My Posts</h2>
                    <div className="no-posts">
                        <p>No posts yet. Sign in to create and view your posts!</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="profile-container">

            <div className="profile-header">
                <button className="back-btn" onClick={() => navigate("/home")}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.8">
                        <line x1="19" y1="12" x2="5" y2="12" />
                        <polyline points="12 19 5 12 12 5" />
                    </svg>
                </button>

                <h1 className="profile-username">{profileData.name}</h1>

                <button className="menu-btn">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="#000">
                        <circle cx="12" cy="5" r="2" />
                        <circle cx="12" cy="12" r="2" />
                        <circle cx="12" cy="19" r="2" />
                    </svg>
                </button>
            </div>

            <div className="profile-info">
                <div className="profile-avatar">
                    {profileData.profilePic ? (
                        <img src={profileData.profilePic} alt="profile" className="avatar-img" />
                    ) : (
                        <div className="avatar-placeholder">HI</div>
                    )}
                    {isEditing && (
                        <div className="edit-overlay">
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleProfilePicChange}
                                className="dp-input"
                            />
                            <span>Change DP</span>
                        </div>
                    )}
                </div>

                <div className="profile-details">
                    {isEditing ? (
                        <input
                            type="text"
                            value={profileData.name}
                            onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                            className="edit-name-input"
                        />
                    ) : (
                        <p className="profile-name">{profileData.name}</p>
                    )}
                    {isEditing ? (
                        <textarea
                            value={profileData.bio}
                            onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                            className="edit-bio-input"
                        />
                    ) : (
                        <p className="profile-bio">{profileData.bio}</p>
                    )}
                </div>

                {!isEditing && (
                    <button className="edit-icon-btn" onClick={handleEditToggle} title="Edit Profile">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0095f6" strokeWidth="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                        </svg>
                    </button>
                )}
            </div>

            <div className="profile-stats">
                <div className="stat-item">
                    <p className="stat-count">{userPosts.length}</p>
                    <p className="stat-label">Post{userPosts.length !== 1 ? 's' : ''}</p>
                </div>

                <div className="stat-item">
                    <p className="stat-count">{profileData.followers}</p>
                    <p className="stat-label">Follower{profileData.followers !== 1 ? 's' : ''}</p>
                </div>

                <div className="stat-item">
                    <p className="stat-count">{profileData.following}</p>
                    <p className="stat-label">Following</p>
                </div>
            </div>

            <div className="profile-actions">
                {isEditing && (
                    <>
                        <button className="action-btn cancel-btn" onClick={() => setIsEditing(false)}>Cancel</button>
                        <button className="action-btn follow-btn" onClick={handleSave}>Save</button>
                    </>
                )}
            </div>

            <div className="posts-section">
                <h2 className="posts-title">My Posts</h2>

                <div className="posts-grid">
                    {userPosts.length > 0 ? (
                        userPosts.map((post) => (
                            <div key={post._id} className="post-grid-item">
                                {/* We provide per-post options menu so user can delete from profile grid directly. */}
                                <button
                                    type="button"
                                    className="profile-post-menu-btn"
                                    onClick={() => setActivePostMenuId((prev) => (prev === post._id ? null : post._id))}
                                    aria-label="Post options"
                                >
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="#fff">
                                        <circle cx="12" cy="5" r="2" />
                                        <circle cx="12" cy="12" r="2" />
                                        <circle cx="12" cy="19" r="2" />
                                    </svg>
                                </button>
                                {/* We only open the menu for the selected post to keep UI clean and predictable. */}
                                {activePostMenuId === post._id && (
                                    <div className="profile-post-menu">
                                        <button
                                            type="button"
                                            className="profile-post-menu-item delete"
                                            onClick={() => handleDeletePostFromProfile(post._id)}
                                        >
                                            Delete post
                                        </button>
                                    </div>
                                )}
                                <div className="post-grid-image">
                                    {post.image ? (
                                        <img
                                            src={post.image}
                                            alt="post"
                                            style={{
                                                width: "100%",
                                                height: "100%",
                                                objectFit: "cover",
                                                borderRadius: "10px"
                                            }}
                                        />
                                    ) : (
                                        <div
                                            style={{
                                                width: "100%",
                                                height: "100%",
                                                background: "#eee",
                                                borderRadius: "10px",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                color: "#999",
                                                fontSize: "14px"
                                            }}
                                        >
                                            No Image
                                        </div>
                                    )}
                                </div>

                                <p className="post-grid-count">
                                    ❤️ {post.likes ? post.likes.length : 0}
                                </p>
                            </div>
                        ))
                    ) : (
                        <div className="no-posts">
                            <p>No posts yet</p>
                        </div>
                    )}
                </div>
            </div>

        </div>
    );
}