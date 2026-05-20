import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {

    const navigate = useNavigate();

    const [dashboard, setDashboard] = useState({
        totalExpense: 0,
        totalIncome: 0,
        monthlyBudget: 0,
        totalUsers: 0,
        remainingBudget: 0,
        recentExpenses: []
    });

    useEffect(() => {
        fetchDashboardData();
    }, []);

    // FETCH DASHBOARD DATA
    const fetchDashboardData = async () => {

        try {

            const token = localStorage.getItem("token");

            const response = await axios.get(
                "https://localhost:7167/api/Dashboard",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            setDashboard(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    return (

        <div className="dashboard-container">

            {/* Navbar */}
            <div className="navbar">

                <h2>
                    Welcome Rachana 👋
                </h2>

                <p>
                    Manage your finance smartly
                </p>

            </div>

            {/* Dashboard Cards */}
            <div className="card-container">

                {/* Expense Card */}
                <div
                    className="card expense"
                    onClick={() => navigate("/expenses")}
                >

                    <h3>Total Expense</h3>

                    <p>
                        ₹{dashboard.totalExpense}
                    </p>

                </div>

                {/* Income Card */}
                <div
                    className="card income"
                    onClick={() => navigate("/income")}
                >

                    <h3>Total Income</h3>

                    <p>
                        ₹{dashboard.totalIncome}
                    </p>

                </div>

                {/* Budget Card */}
                <div
                    className="card budget"
                    onClick={() => navigate("/budget")}
                >

                    <h3>Monthly Budget</h3>

                    <p>
                        ₹{dashboard.monthlyBudget}
                    </p>

                </div>

                {/* Users Card */}
                <div
                    className="card users"
                    onClick={() => navigate("/users")}
                >

                    <h3>Total Users</h3>

                    <p>
                        {dashboard.totalUsers}
                    </p>

                </div>

            </div>

            {/* Remaining Budget */}
            <div className="remaining-budget">

                <h2>
                    Remaining Budget :
                    ₹{dashboard.remainingBudget}
                </h2>

            </div>

            {/* Recent Transactions */}
            <div className="transactions">

                <h2>
                    Recent Transactions
                </h2>

                <table>

                    <thead>

                        <tr>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Amount</th>
                        </tr>

                    </thead>

                    <tbody>

                        {
                            dashboard.recentExpenses.map((expense) => (

                                <tr key={expense.expenseId}>

                                    <td>
                                        {expense.title}
                                    </td>

                                    <td>
                                        {expense.category}
                                    </td>

                                    <td>
                                        ₹{expense.amount}
                                    </td>

                                </tr>

                            ))
                        }

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default Dashboard;