import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Auth.css";

function Register({ switchToLogin }) {
    const navigate = useNavigate();

    const [user, setUser] = useState({
        fullName: "",
        email: "",
        password: "",
        phoneNumber: "",
        role: "User"
    });

    const handleChange = (e) => {
        setUser({
            ...user,
            [e.target.name]: e.target.value
        });
    };

   const handleRegister = async (e) => {

    e.preventDefault();

    try {

        const response = await axios.post(
            "https://localhost:7167/api/Auth/register",
            user
        );

        console.log(response.data);

        alert("Registration Successful");

    } catch (error) {

        console.log(error);

        alert("Registration Failed");
    }
};

    return (
        <div className="auth-container">

            <div className="auth-card">

                <div className="left-panel">
                    <h1>ME Tracker</h1>
                    <p>
                        Track your expenses smartly and manage your monthly budget with beautiful analytics.
                    </p>
                </div>

                <div className="right-panel">

                    <h2>Create Account</h2>

                    <form onSubmit={handleRegister}>

                        <input
                            type="text"
                            name="fullName"
                            placeholder="Full Name"
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            onChange={handleChange}
                            required
                        />

                        <input
                            type="text"
                            name="phoneNumber"
                            placeholder="Phone Number"
                            onChange={handleChange}
                            required
                        />

                        <button type="submit">
                            Register
                        </button>
                        <p className="switch-text">
                            Already have an account?
                           <span onClick={() => navigate("/")}></span>
                        </p>

                    </form>

                </div>
            </div>
        </div>
    );
}

export default Register;





