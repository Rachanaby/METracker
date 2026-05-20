import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Expenses.css";

import {
    Line,
    Pie
} from "react-chartjs-2";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
} from "chart.js";

import { motion } from "framer-motion";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend
);

function Expenses() {

    const [expenses, setExpenses] =
        useState([]);

    const [expenseData, setExpenseData] =
        useState({
            title: "",
            amount: "",
            category: "",
            expenseDate: "",
            description: ""
        });

    const [editId, setEditId] =
        useState(null);

    const [selectedMonth, setSelectedMonth] =
        useState(new Date().getMonth() + 1);

    const [selectedYear, setSelectedYear] =
        useState(new Date().getFullYear());

    useEffect(() => {

        fetchExpenses();

    }, []);

    // FETCH EXPENSES
    const fetchExpenses = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response = await axios.get(
                "https://localhost:7167/api/Expense",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setExpenses(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    // FILTER MONTHLY EXPENSES
    const monthlyExpenses =
        expenses.filter(expense => {

            const date =
                new Date(expense.expenseDate);

            return (
                date.getMonth() + 1 ==
                selectedMonth
                &&
                date.getFullYear() ==
                selectedYear
            );
        });

    // TOTAL EXPENSE
    const totalExpense =
        monthlyExpenses.reduce(
            (total, expense) =>
                total + expense.amount,
            0
        );

    // HANDLE CHANGE
    const handleChange = (e) => {

        setExpenseData({
            ...expenseData,
            [e.target.name]:
                e.target.value
        });
    };

    // ADD EXPENSE
    const addExpense = async () => {

        try {

            const token =
                localStorage.getItem("token");

            await axios.post(
                "https://localhost:7167/api/Expense",
                expenseData,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            alert("Expense Added");

            fetchExpenses();

            setExpenseData({
                title: "",
                amount: "",
                category: "",
                expenseDate: "",
                description: ""
            });

        } catch (error) {

            console.log(error);
        }
    };

    // EDIT
    const editExpense = (expense) => {

        setExpenseData({
            title: expense.title,
            amount: expense.amount,
            category: expense.category,
            expenseDate:
                expense.expenseDate.split("T")[0],
            description:
                expense.description
        });

        setEditId(expense.expenseId);
    };

    // UPDATE
    const updateExpense = async () => {

        try {

            const token =
                localStorage.getItem("token");

            await axios.put(
                `https://localhost:7167/api/Expense/${editId}`,
                expenseData,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            alert("Expense Updated");

            setEditId(null);

            fetchExpenses();

            setExpenseData({
                title: "",
                amount: "",
                category: "",
                expenseDate: "",
                description: ""
            });

        } catch (error) {

            console.log(error);
        }
    };

    // DELETE
    const deleteExpense = async (id) => {

        try {

            const token =
                localStorage.getItem("token");

            await axios.delete(
                `https://localhost:7167/api/Expense/${id}`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            alert("Expense Deleted");

            fetchExpenses();

        } catch (error) {

            console.log(error);
        }
    };

    // CATEGORY ANALYTICS
    const categoryData = {};

    monthlyExpenses.forEach(expense => {

        if(
            categoryData[
                expense.category
            ]
        ){

            categoryData[
                expense.category
            ] += expense.amount;

        } else {

            categoryData[
                expense.category
            ] = expense.amount;
        }
    });

    // PIE CHART
    const pieData = {

        labels:
            Object.keys(categoryData),

        datasets: [
            {
                data:
                    Object.values(categoryData),

                backgroundColor: [
                    "#ef4444",
                    "#3b82f6",
                    "#10b981",
                    "#f59e0b",
                    "#8b5cf6",
                    "#ec4899"
                ]
            }
        ]
    };

    // GRAPH
    const lineData = {

        labels:
            monthlyExpenses.map(
                expense => expense.title
            ),

        datasets: [
            {
                label:
                    `${selectedMonth}/${selectedYear}`,

                data:
                    monthlyExpenses.map(
                        expense => expense.amount
                    ),

                borderColor:
                    "#ef4444",

                backgroundColor:
                    "rgba(239,68,68,0.2)",

                tension: 0.4,

                fill: true
            }
        ]
    };

    return (

        <div className="expenses-container">

            {/* HEADER */}
            <div className="expenses-header">

                <h1>
                    Expense Analytics
                </h1>

                <p>
                    Track monthly spending,
                    categories & financial
                    habits
                </p>

            </div>

            {/* FILTERS */}
            <div className="filters">

                <select
                    value={selectedMonth}
                    onChange={(e)=>
                        setSelectedMonth(
                            e.target.value
                        )
                    }
                >

                    {
                        [
                            "Jan","Feb","Mar",
                            "Apr","May","Jun",
                            "Jul","Aug","Sep",
                            "Oct","Nov","Dec"
                        ].map((month,index)=>(

                            <option
                                key={index}
                                value={index+1}
                            >
                                {month}
                            </option>
                        ))
                    }

                </select>

                <select
                    value={selectedYear}
                    onChange={(e)=>
                        setSelectedYear(
                            e.target.value
                        )
                    }
                >

                    <option value="2025">
                        2025
                    </option>

                    <option value="2026">
                        2026
                    </option>

                    <option value="2027">
                        2027
                    </option>

                </select>

            </div>

            {/* CARD */}
            <div className="summary-cards">

                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="summary-card red"
                >

                    <h3>
                        Total Monthly Expense
                    </h3>

                    <p>
                        ₹{totalExpense}
                    </p>

                </motion.div>

            </div>

            {/* CHARTS */}
            <div className="charts-section">

                <div className="chart-box">

                    <h2>
                        Expense Growth
                    </h2>

                    <Line data={lineData} />

                </div>

                <div className="chart-box">

                    <h2>
                        Expense Categories
                    </h2>

                    <Pie data={pieData} />

                </div>

            </div>

            {/* FORM */}
            <div className="expense-form">

                <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    value={expenseData.title}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="amount"
                    placeholder="Amount"
                    value={expenseData.amount}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="category"
                    placeholder="Category"
                    value={expenseData.category}
                    onChange={handleChange}
                />

                <input
                    type="date"
                    name="expenseDate"
                    value={expenseData.expenseDate}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="description"
                    placeholder="Description"
                    value={expenseData.description}
                    onChange={handleChange}
                />

                {
                    editId ?

                    <button onClick={updateExpense}>
                        Update Expense
                    </button>

                    :

                    <button onClick={addExpense}>
                        Add Expense
                    </button>
                }

            </div>

            {/* TABLE */}
            <div className="expense-table-container">

                <table className="expense-table">

                    <thead>

                        <tr>
                            <th>Title</th>
                            <th>Amount</th>
                            <th>Category</th>
                            <th>Date</th>
                            <th>Description</th>
                            <th>Action</th>
                        </tr>

                    </thead>

                    <tbody>

                        {
                            monthlyExpenses.map((expense)=>(

                                <tr key={expense.expenseId}>

                                    <td>
                                        {expense.title}
                                    </td>

                                    <td>
                                        ₹{expense.amount}
                                    </td>

                                    <td>
                                        {expense.category}
                                    </td>

                                    <td>
                                        {expense.expenseDate
                                        .split("T")[0]}
                                    </td>

                                    <td>
                                        {expense.description}
                                    </td>

                                    <td>

                                        <button
                                            className="edit-btn"
                                            onClick={() =>
                                                editExpense(expense)
                                            }
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() =>
                                                deleteExpense(
                                                    expense.expenseId
                                                )
                                            }
                                        >
                                            Delete
                                        </button>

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

export default Expenses;