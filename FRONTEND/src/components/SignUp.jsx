import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function SignUp() {
    const [formData, setFormData] = useState({
        email: "",
        username: "",
        password: "",
        confirmPassword: "",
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

        if (formData.password !== formData.confirmPassword) {
            setMessage({ text: "Passwords do not match.", type: "error" });
            return;
        }

        try {
            const res = await axios.post(
                "http://localhost:3000/api/auth/register",
                {
                    email: formData.email,
                    username: formData.username,
                    password: formData.password,
                }
            );

            console.log("Success:", res.data);
            setMessage({ text: res.data.message || "Registration successful", type: "success" });
            setTimeout(() => navigate("/signin"), 1200);

        } catch (err) {
            console.log(err.response?.data || err.message);
            setMessage({ text: err.response?.data?.message || "Registration failed", type: "error" });
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">

                <div className="auth-logo">
                    <h1>MyApp</h1>
                </div>

                <p className="auth-subtitle">
                    Sign up to see photos and videos from your friends
                </p>

                <form className="auth-form" onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label className="form-label">Email</label>
                        <input
                            type="email"
                            name="email"
                            className="form-input"
                            placeholder="Enter email"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Username</label>
                        <input
                            type="text"
                            name="username"
                            className="form-input"
                            placeholder="Choose username"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            name="password"
                            className="form-input"
                            placeholder="Create password"
                            onChange={handleChange}
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Confirm Password</label>
                        <input
                            type="password"
                            name="confirmPassword"
                            className="form-input"
                            placeholder="Confirm password"
                            onChange={handleChange}
                        />
                    </div>

                    <button type="submit" className="auth-btn sign-up-btn">
                        Sign Up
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
                    Already have an account?{" "}
                    <Link to="/signin" className="auth-link">
                        Sign In
                    </Link>
                </p>

            </div>
        </div>
    );
}