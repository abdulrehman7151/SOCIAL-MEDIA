
import { useNavigate } from "react-router-dom";

export default function SideComponents() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("user");
        navigate("/signin");
    };

    return (
        <div className="sidebar">

            <div className="top">

                {/* HOME */}
                <button
                    className="sidebar-item"
                    onClick={() => navigate("/home")}
                >
                    <svg viewBox="0 0 24 24" className="icon">
                        <path d="M3 10.5L12 3l9 7.5" fill="none" stroke="currentColor" strokeWidth="2" />
                        <path d="M5 10v10h14V10" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                    <span className="label">Home</span>
                </button>

                {/* PROFILE */}
                <button
                    className="sidebar-item"
                    onClick={() => navigate("/profile")}
                >
                    <svg viewBox="0 0 24 24" className="icon">
                        <circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
                        <path d="M4 21c2-4 14-4 16 0" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                    <span className="label">Profile</span>
                </button>

                {/* UPLOAD */}
                <button
                    className="sidebar-item"
                    onClick={() => navigate("/upload")}
                >
                    <svg viewBox="0 0 24 24" className="icon">
                        <path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" strokeWidth="2" />
                    </svg>
                    <span className="label">Upload</span>
                </button>

            </div>

            {/* LOGOUT */}
            <div className="bottom">
                <button
                    className="sidebar-item logout"
                    onClick={handleLogout}
                >
                    <svg viewBox="0 0 24 24" className="icon">
                        <path d="M16 17l5-5-5-5" fill="none" stroke="red" strokeWidth="2" />
                        <path d="M21 12H9" fill="none" stroke="red" strokeWidth="2" />
                        <path d="M13 21H5" fill="none" stroke="red" strokeWidth="2" />
                    </svg>
                    <span className="label">Logout</span>
                </button>
            </div>

        </div>
    );
}