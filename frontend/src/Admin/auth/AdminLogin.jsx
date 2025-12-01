import React, { useState } from 'react';
import './AdminLogin.css';
import axios from 'axios';

function AdminLogin() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            let res = await axios.post(
                "http://localhost:1122/admin/adminlogin",
                { email, password },
                {
                    headers: {
                        "Authorization": `Bearer ${localStorage.getItem("token")}`
                    }
                }
            );

            console.log("Login Success:", res.data);

            // Save token & user data
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("user", JSON.stringify(res.data));

            setMessage("✅ Login successful!");
        } catch (error) {
            console.error("Login Error:", error);
            setMessage(error.response?.data?.message || "❌ Something went wrong");
        }
    };

    return (
        <div className="login-page">
            <div className="card shadow login-card p-4">
                <h4 className="text-center mb-3 text-warning fw-semibold">Admin Login</h4>

                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <input
                            type="email"
                            className="form-control"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <input
                            type="password"
                            className="form-control"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <br />
                    <button type="submit" className="btn btn-warning w-100 fw-semibold">
                        Login
                    </button>
                </form>

                {message && (
                    <p className="mt-3 text-center">
                        {message}
                    </p>
                )}
            </div>
        </div>
    );
}

export default AdminLogin;
