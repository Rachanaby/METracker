import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import "./Layout.css";

function Layout() {

    const navigate = useNavigate();

    // Logout Function
    const handleLogout = () => {

        const confirmLogout = window.confirm(
            "Are you sure you want to logout?"
        );

        if (confirmLogout) {

            localStorage.clear();

            navigate("/");

            window.location.reload();
        }
    };

    return (

        <div className="layout-container">

            {/* Sidebar */}
            <div className="sidebar">

                <h2 className="logo">
                    METracker
                </h2>

                <ul className="menu">

                    <li onClick={() => navigate("/dashboard")}>
                        🏠 Dashboard
                    </li>

                    <li onClick={() => navigate("/expenses")}>
                        💸 Expenses
                    </li>

                    <li onClick={() => navigate("/income")}>
                        💰 Income
                    </li>

                    <li onClick={() => navigate("/budget")}>
                        📊 Budget
                    </li>

                    {/* <li>
                        👥 Users
                    </li> */}

                    <li onClick={handleLogout}>
                        🚪 Logout
                    </li>

                </ul>

            </div>

            {/* Page Content */}
            <div className="page-content">

                <Outlet />

            </div>

        </div>
    );
}

export default Layout;