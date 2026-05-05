import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function SignIn() {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [message, setMessage] = useState({ text: "", type: "" });
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
        setMessage({ text: "", type: "" });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                "http://localhost:3000/api/auth/signin",
                formData
            );

            console.log("Login Success:", res.data);
            setMessage({ text: res.data.message || "Login successful", type: "success" });
            localStorage.setItem("isLoggedIn", "true");
            localStorage.setItem("user", JSON.stringify(res.data.user));
            localStorage.setItem("token", res.data.token);
            setTimeout(() => navigate("/home"), 800);

        } catch (err) {
            console.log(err.response?.data || err.message);
            setMessage({ text: err.response?.data?.message || "Login failed", type: "error" });
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">

                <div className="auth-logo">
                    <h1>MyApp</h1>
                </div>

                <form className="auth-form" onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label className="form-label">Email or Username</label>
                        <input
                            type="text" // Changed to text to allow username or email
                            name="email" // Field name for form data
                            value={formData.email} // Bind input value to state
                            className="form-input"
                            placeholder="Enter email or username"
                            onChange={handleChange} // Update state on change
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            name="password" // Field name for form data
                            value={formData.password} // Bind input value to state
                            className="form-input"
                            placeholder="Enter password"
                            onChange={handleChange} // Update state on change
                        />
                    </div>

                    <button type="submit" className="auth-btn sign-in-btn">
                        Sign In
                    </button>
                    {message.text && (
                        <div className={`auth-message ${message.type}`}>
                            {message.text}
                        </div>
                    )}
                </form>

                <div className="auth-divider">
                    <span>or</span>
                </div>

                <p className="auth-switch">
                    Don't have an account?{" "}
                    <Link to="/signup" className="auth-link">
                        Sign Up
                    </Link>
                </p>

                <p className="forgot-password">
                    <a href="#" className="auth-link">
                        Forgot password?
                    </a>
                </p>

            </div>
        </div>
    );
}