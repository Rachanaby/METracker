import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Budget.css";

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

function Budget() {

    const [budgets, setBudgets] = useState([]);
    const [expenses, setExpenses] = useState([]);
    const [incomes, setIncomes] = useState([]);

    const [selectedMonth, setSelectedMonth] =
        useState(new Date().getMonth() + 1);

    const [selectedYear, setSelectedYear] =
        useState(new Date().getFullYear());

    const [budgetData, setBudgetData] = useState({
        month: "",
        year: "",
        budgetAmount: ""
    });

    const [editId, setEditId] = useState(null);

    useEffect(() => {

        fetchBudgets();
        fetchExpenses();
        fetchIncomes();

    }, []);

    // FETCH BUDGETS
    const fetchBudgets = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response = await axios.get(
                "https://localhost:7167/api/MonthlyBudget",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setBudgets(response.data);

        } catch (error) {

            console.log(error);
        }
    };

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

    // FETCH INCOME
    const fetchIncomes = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response = await axios.get(
                "https://localhost:7167/api/Income",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setIncomes(response.data);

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

    // FILTER MONTHLY INCOME
    const monthlyIncome =
        incomes.filter(income => {

            const date =
                new Date(income.incomeDate);

            return (
                date.getMonth() + 1 ==
                selectedMonth
                &&
                date.getFullYear() ==
                selectedYear
            );
        });

    // CURRENT BUDGET
    const currentBudget =
        budgets.find(b =>
            b.month == selectedMonth
            &&
            b.year == selectedYear
        );

    // TOTAL EXPENSE
    const totalExpense =
        monthlyExpenses.reduce(
            (total, expense) =>
                total + expense.amount,
            0
        );

    // TOTAL INCOME
    const totalIncome =
        monthlyIncome.reduce(
            (total, income) =>
                total + income.amount,
            0
        );

    // BUDGET
    const budgetAmount =
        currentBudget
            ?
            currentBudget.budgetAmount
            :
            0;

    // SAVINGS
    const savings =
        totalIncome > totalExpense
            ?
            totalIncome - totalExpense
            :
            0;

    // REMAINING
    const remaining =
        budgetAmount > totalExpense
            ?
            budgetAmount - totalExpense
            :
            0;

    // HANDLE CHANGE
    const handleChange = (e) => {

        setBudgetData({
            ...budgetData,
            [e.target.name]:
                e.target.value
        });
    };

    // ADD BUDGET
    const addBudget = async () => {

        try {

            const token =
                localStorage.getItem("token");

            await axios.post(
                "https://localhost:7167/api/MonthlyBudget",
                budgetData,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            alert("Budget Added");

            fetchBudgets();

            setBudgetData({
                month: "",
                year: "",
                budgetAmount: ""
            });

        } catch (error) {

            console.log(error);
        }
    };

    // EDIT
    const editBudget = (budget) => {

        setBudgetData({
            month: budget.month,
            year: budget.year,
            budgetAmount:
                budget.budgetAmount
        });

        setEditId(budget.id);
    };

    // UPDATE
    const updateBudget = async () => {

        try {

            const token =
                localStorage.getItem("token");

            await axios.put(
                `https://localhost:7167/api/MonthlyBudget/${editId}`,
                budgetData,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            alert("Budget Updated");

            setEditId(null);

            fetchBudgets();

            setBudgetData({
                month: "",
                year: "",
                budgetAmount: ""
            });

        } catch (error) {

            console.log(error);
        }
    };

    // DELETE
    const deleteBudget = async (id) => {

        try {

            const token =
                localStorage.getItem("token");

            await axios.delete(
                `https://localhost:7167/api/MonthlyBudget/${id}`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            alert("Budget Deleted");

            fetchBudgets();

        } catch (error) {

            console.log(error);
        }
    };

    // PIE CHART
    const expenseCategories = {};

    monthlyExpenses.forEach(expense => {

        if (
            expenseCategories[
                expense.category
            ]
        ) {

            expenseCategories[
                expense.category
            ] += expense.amount;

        } else {

            expenseCategories[
                expense.category
            ] = expense.amount;
        }
    });

    const pieData = {

        labels:
            Object.keys(
                expenseCategories
            ),

        datasets: [
            {
                data:
                    Object.values(
                        expenseCategories
                    ),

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

        labels: [
            "Budget",
            "Income",
            "Expense",
            "Savings",
            "Remaining"
        ],

        datasets: [
            {
                label:
                    `${selectedMonth}/${selectedYear}`,

                data: [
                    budgetAmount,
                    totalIncome,
                    totalExpense,
                    savings,
                    remaining
                ],

                borderColor:
                    "#3b82f6",

                backgroundColor:
                    "rgba(59,130,246,0.2)",

                tension: 0.4,

                fill: true
            }
        ]
    };

    return (

        <div className="budget-container">

            {/* HEADER */}
            <div className="budget-header">

                <h1>
                    Financial Analytics
                </h1>

                <p>
                    Track monthly income,
                    expenses, savings &
                    financial growth
                </p>

            </div>

            {/* FILTERS */}
            <div className="filters">

                <select
                    value={selectedMonth}
                    onChange={(e) =>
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
                        ].map((month,index) => (

                            <option
                                key={index}
                                value={index + 1}
                            >
                                {month}
                            </option>
                        ))
                    }

                </select>

                <select
                    value={selectedYear}
                    onChange={(e) =>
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

            {/* SUMMARY CARDS */}
            <div className="summary-cards">

                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="summary-card"
                >

                    <h3>Budget</h3>

                    <p>
                        ₹{budgetAmount}
                    </p>

                </motion.div>

                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="summary-card green"
                >

                    <h3>Income</h3>

                    <p>
                        ₹{totalIncome}
                    </p>

                </motion.div>

                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="summary-card red"
                >

                    <h3>Expense</h3>

                    <p>
                        ₹{totalExpense}
                    </p>

                </motion.div>

                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="summary-card purple"
                >

                    <h3>Savings</h3>

                    <p>
                        ₹{savings}
                    </p>

                </motion.div>

                <motion.div
                    whileHover={{ scale: 1.05 }}
                    className="summary-card orange"
                >

                    <h3>Remaining</h3>

                    <p>
                        ₹{remaining}
                    </p>

                </motion.div>

            </div>

            {/* CHARTS */}
            <div className="charts-section">

                <div className="chart-box">

                    <h2>
                        Income vs Expense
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
            <div className="budget-form">

                <input
                    type="number"
                    name="month"
                    placeholder="Month"
                    value={budgetData.month}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="year"
                    placeholder="Year"
                    value={budgetData.year}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="budgetAmount"
                    placeholder="Budget Amount"
                    value={budgetData.budgetAmount}
                    onChange={handleChange}
                />

                {
                    editId ?

                    <button onClick={updateBudget}>
                        Update Budget
                    </button>

                    :

                    <button onClick={addBudget}>
                        Add Budget
                    </button>
                }

            </div>

            {/* TABLE */}
            <div className="budget-table-container">

                <table className="budget-table">

                    <thead>

                        <tr>
                            <th>Month</th>
                            <th>Year</th>
                            <th>Budget</th>
                            <th>Action</th>
                        </tr>

                    </thead>

                    <tbody>

                        {
                            budgets.map((budget) => (

                                <tr key={budget.id}>

                                    <td>
                                        {budget.month}
                                    </td>

                                    <td>
                                        {budget.year}
                                    </td>

                                    <td>
                                        ₹{budget.budgetAmount}
                                    </td>

                                    <td>

                                        <button
                                            className="edit-btn"
                                            onClick={() =>
                                                editBudget(
                                                    budget
                                                )
                                            }
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() =>
                                                deleteBudget(
                                                    budget.id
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

export default Budget;