import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch("http://localhost:5000/api/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ email, password })
            });

            if (response.ok) {
                const data = await response.json();
                localStorage.setItem("user", JSON.stringify(data.user));
                console.log("Login success:", data.user);
                navigate("/");
                window.location.reload();
            } else {
                const errorText = await response.text();
                alert(errorText || "Login failed!");
            }
        } catch (err) {
            console.error("Login Error:", err);
            alert("An error occurred during login.");
        }
    };

    return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
            <div
                className="card p-4 shadow-lg border-0"
                style={{
                    maxWidth: "400px",
                    width: "100%",
                    borderRadius: "15px",
                    background: "rgba(255,255,255,0.9)",
                    backdropFilter: "blur(10px)"
                }}
            >
                <div className="card-body">

                    <h2 className="text-center mb-4 fw-bold text-primary">
                        Welcome Back
                    </h2>

                    <p className="text-center text-muted mb-4">
                        Please enter your details
                    </p>

                    <form onSubmit={handleSubmit}>

                        <div className="mb-3">
                            <label className="form-label fw-semibold">
                                Email address
                            </label>

                            <input
                                type="email"
                                className="form-control form-control-lg bg-light border-0"
                                placeholder="name@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-4">
                            <label className="form-label fw-semibold">
                                Password
                            </label>

                            <input
                                type="password"
                                className="form-control form-control-lg bg-light border-0"
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>

                        {/* Login Button */}
                        <button
                            type="submit"
                            className="btn btn-primary btn-lg w-100 mb-3 shadow-sm rounded-pill py-2"
                        >
                            Sign In
                        </button>

                    </form>

                    <div className="text-center mt-3">
                        <span className="text-muted">
                            Don't have an account?
                        </span>

                        <Link
                            to="/signup"
                            className="text-primary fw-bold text-decoration-none ms-1"
                        >
                            Sign Up
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;