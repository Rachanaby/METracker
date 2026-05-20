import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Logout() {

    const navigate = useNavigate();

    useEffect(() => {

        // Remove token
        localStorage.clear();

        // Redirect to Login
        navigate("/");

    }, [navigate]);

    return (

        <div
            style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh",
                fontSize: "30px",
                fontWeight: "bold"
            }}
        >
            Logging out...
        </div>

    );
}

export default Logout;