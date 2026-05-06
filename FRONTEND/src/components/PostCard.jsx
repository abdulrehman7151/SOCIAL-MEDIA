import React, { useState } from "react";

export default function PostCard({ post, currentUserId, onDeletePost, onToggleLikePost }) {
    // We track menu visibility locally so each card controls its own three-dots menu.
    const [showPostMenu, setShowPostMenu] = useState(false);
    // We derive a safe username so the UI does not break when backend fields are missing.
    const username = post?.user?.username || "unknown";
    // We show a location fallback to keep layout stable when location is empty.
    const location = post?.location || "No location";
    // We count likes defensively because likes array may not exist on older documents.
    const likesCount = Array.isArray(post?.likes) ? post.likes.length : 0;
    // We derive initials for avatar placeholder so each card still has identity without profile picture.
    const initials = username.slice(0, 2).toUpperCase();
    // We show caption fallback so card does not render empty text lines.
    const caption = post?.caption || "No caption";
    // We convert tags array to string only when tags are present.
    const hashtags = Array.isArray(post?.tags) && post.tags.length > 0 ? post.tags.map((tag) => `#${tag}`).join(" ") : "";
    // We check ownership so only post owner can see and use delete action.
    const isOwnPost = String(post?.user?._id || "") === String(currentUserId || "");
    // We check if current user already liked post to render filled heart state.
    const isLikedByCurrentUser = Array.isArray(post?.likes)
        ? post.likes.some((likedUserId) => String(likedUserId) === String(currentUserId || ""))
        : false;

    return (
        <div className="wrapper">
            <div className="card">
                {/* Header */}
                <div className="card-header">
                    <div className="avatar-ring">
                        <div className="avatar-border">
                            {/* We use initials fallback when user has no profile picture. */}
                            {post?.user?.profilePic ? (
                                <img src={post.user.profilePic} alt="profile" className="avatar" style={{ objectFit: "cover" }} />
                            ) : (
                                <div className="avatar">{initials || "NA"}</div>
                            )}
                        </div>
                    </div>
                    <div className="user-info">
                        <p className="username">{username}</p>
                        <p className="location">{location}</p>
                    </div>
                    {/* We always show three dots, but only owners get delete option inside menu. */}
                    <div style={{ position: "relative" }}>
                        <button
                            type="button"
                            className="post-menu-trigger"
                            onClick={() => setShowPostMenu((prev) => !prev)}
                            aria-label="Post options"
                        >
                            <svg className="more-icon" width="18" height="18" viewBox="0 0 24 24" fill="#000">
                                <circle cx="12" cy="5" r="2" />
                                <circle cx="12" cy="12" r="2" />
                                <circle cx="12" cy="19" r="2" />
                            </svg>
                        </button>
                        {/* We show delete only for owner to prevent accidental unauthorized UI actions. */}
                        {showPostMenu && isOwnPost && (
                            <div className="post-menu">
                                <button
                                    className="post-menu-item delete"
                                    type="button"
                                    onClick={() => {
                                        onDeletePost(post._id);
                                        setShowPostMenu(false);
                                    }}
                                >
                                    Delete post
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Image */}
                <div className="post-image">
                    {/* We render real post image when available, otherwise keep the design placeholder. */}
                    {post?.image ? (
                        <img src={post.image} alt="post" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    ) : (
                        <div className="image-placeholder">
                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1">
                                <rect x="3" y="3" width="18" height="18" rx="2" />
                                <circle cx="8.5" cy="8.5" r="1.5" />
                                <path d="m21 15-5-5L5 21" />
                            </svg>
                            <p>your photo here</p>
                        </div>
                    )}
                    <div className="heart-overlay">
                        <svg width="80" height="80" viewBox="0 0 24 24" fill="white">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                    </div>
                </div>

                {/* Actions */}
                <div className="card-body">
                    <div className="actions">
                        <div className="actions-left">
                            <button
                                className="icon-btn like-btn"
                                onClick={() => onToggleLikePost(post._id)}
                                type="button"
                            >
                                <svg
                                    width="24"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    fill={isLikedByCurrentUser ? "#ed4956" : "none"}
                                    stroke={isLikedByCurrentUser ? "#ed4956" : "#000"}
                                    strokeWidth="1.8"
                                >
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                </svg>
                            </button>
                            <button className="icon-btn">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.8">
                                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                                </svg>
                            </button>
                            <button className="icon-btn">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.8">
                                    <line x1="22" y1="2" x2="11" y2="13" />
                                    <polygon points="22 2 15 22 11 13 2 9 22 2" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <p className="like-count">{likesCount} like{likesCount !== 1 ? "s" : ""}</p>
                    <p className="caption">
                        <span className="caption-user">{username}</span> {caption}
                    </p>
                    {hashtags && <p className="hashtags">{hashtags}</p>}
                    <p className="view-comments">View all 42 comments</p>

                    <div className="comment-box">
                        <div className="comment-avatar">ME</div>
                        <input type="text" placeholder="Add a comment…" className="comment-input" />
                        <span className="comment-post">Post</span>
                    </div>
                </div>

                <p className="timestamp">Just now</p>
            </div>
        </div>
    );
}
