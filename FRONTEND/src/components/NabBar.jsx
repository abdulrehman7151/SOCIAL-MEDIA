import React, { useState } from "react";

export default function Navbar() {
    const [searchOpen, setSearchOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="nav-logo" >MyApp</div>
            <div className={`nav-search ${searchOpen ? "expanded" : ""}`}>
                {searchOpen && (
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search..."
                        autoFocus
                    />
                )}
                <button className="nav-search-btn" onClick={() => setSearchOpen(!searchOpen)}>
                    {searchOpen ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.8">
                            <line x1="18" y1="6" x2="6" y2="18" />
                            <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                    ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="1.8">
                            <circle cx="11" cy="11" r="8" />
                            <line x1="21" y1="21" x2="16.65" y2="16.65" />
                        </svg>
                    )}
                </button>
            </div>
        </nav>
    );
}