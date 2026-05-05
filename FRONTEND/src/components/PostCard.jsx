import React from "react";

export default function PostCard() {
    return (
        <div className="wrapper">
            <div className="card">

                {/* Header */}
                <div className="card-header">
                    <div className="avatar-ring">
                        <div className="avatar-border">
                            <div className="avatar">HI</div>
                        </div>
                    </div>
                    <div className="user-info">
                        <p className="username">hello</p>
                        <p className="location">Islamabad, Pakistan</p>
                    </div>
                    <svg className="more-icon" width="18" height="18" viewBox="0 0 24 24" fill="#000">
                        <circle cx="12" cy="5" r="2" />
                        <circle cx="12" cy="12" r="2" />
                        <circle cx="12" cy="19" r="2" />
                    </svg>
                </div>

                {/* Image */}
                <div className="post-image">
                    <div className="image-placeholder">
                        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="1">
                            <rect x="3" y="3" width="18" height="18" rx="2" />
                            <circle cx="8.5" cy="8.5" r="1.5" />
                            <path d="m21 15-5-5L5 21" />
                        </svg>
                        <p>your photo here</p>
                    </div>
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
                            <button className="icon-btn">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.8">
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

                    <p className="like-count">1,284 likes</p>
                    <p className="caption">
                        <span className="caption-user">mani</span> Just shipped something exciting — can't wait to share it with you all ✨
                    </p>
                    <p className="hashtags">#buildinpublic #design #shipped</p>
                    <p className="view-comments">View all 42 comments</p>

                    <div className="comment-box">
                        <div className="comment-avatar">ME</div>
                        <input type="text" placeholder="Add a comment…" className="comment-input" />
                        <span className="comment-post">Post</span>
                    </div>
                </div>

                <p className="timestamp">2 hours ago</p>
            </div>
        </div>
    );
}
