import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./Auth.css";

function Login({ switchToRegister }) {

    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    });


    const handleChange = (e) => {
        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value
        });
    };

    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(
                "https://localhost:7167/api/Auth/login",
                loginData
            );

            localStorage.setItem("token", response.data.token);

            alert("Login Successful");
            navigate("/dashboard");

        } catch (error) {

            console.log(error);
            alert("Invalid Email or Password");
        }
    };

    return (
        <div className="auth-container">

            <div className="auth-card">

                <div className="left-panel">
                    <h1>Welcome Back</h1>
                    <p>
                        Login and continue managing your expenses and monthly savings efficiently.
                    </p>
                </div>

                <div className="right-panel">

                    <h2>Login</h2>

                    <form onSubmit={handleLogin}>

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

                        <button type="submit">
                            Login
                        </button>
                        <p className="switch-text">
                            Don't have an account?
                            <span onClick={() => navigate("/register")}></span>
                        </p>

                    </form>

                </div>
            </div>
        </div>
    );
}

export default Login;
