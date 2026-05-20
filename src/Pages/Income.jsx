import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Income.css";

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

function Income() {

    const [incomes, setIncomes] = useState([]);

    const [incomeData, setIncomeData] = useState({
        title: "",
        amount: "",
        source: "",
        incomeDate: "",
        description: ""
    });

    const [editId, setEditId] =
        useState(null);

    const [selectedMonth, setSelectedMonth] =
        useState(new Date().getMonth() + 1);

    const [selectedYear, setSelectedYear] =
        useState(new Date().getFullYear());

    useEffect(() => {

        fetchIncome();

    }, []);

    // FETCH INCOME
    const fetchIncome = async () => {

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

    // MONTHLY FILTER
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

    // TOTAL INCOME
    const totalIncome =
        monthlyIncome.reduce(
            (total, income) =>
                total + income.amount,
            0
        );

    // HANDLE CHANGE
    const handleChange = (e) => {

        setIncomeData({
            ...incomeData,
            [e.target.name]:
                e.target.value
        });
    };

    // ADD
    const addIncome = async () => {

        try {

            const token =
                localStorage.getItem("token");

            await axios.post(
                "https://localhost:7167/api/Income",
                incomeData,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            alert("Income Added");

            fetchIncome();

            setIncomeData({
                title: "",
                amount: "",
                source: "",
                incomeDate: "",
                description: ""
            });

        } catch (error) {

            console.log(error);
        }
    };

    // EDIT
    const editIncome = (income) => {

        setIncomeData({
            title: income.title,
            amount: income.amount,
            source: income.source,
            incomeDate:
                income.incomeDate.split("T")[0],
            description:
                income.description
        });

        setEditId(income.incomeId);
    };

    // UPDATE
    const updateIncome = async () => {

        try {

            const token =
                localStorage.getItem("token");

            await axios.put(
                `https://localhost:7167/api/Income/${editId}`,
                incomeData,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            alert("Income Updated");

            setEditId(null);

            fetchIncome();

            setIncomeData({
                title: "",
                amount: "",
                source: "",
                incomeDate: "",
                description: ""
            });

        } catch (error) {

            console.log(error);
        }
    };

    // DELETE
    const deleteIncome = async (id) => {

        try {

            const token =
                localStorage.getItem("token");

            await axios.delete(
                `https://localhost:7167/api/Income/${id}`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            alert("Income Deleted");

            fetchIncome();

        } catch (error) {

            console.log(error);
        }
    };

    // SOURCE ANALYTICS
    const sourceData = {};

    monthlyIncome.forEach(income => {

        if(sourceData[income.source]){

            sourceData[income.source]
                += income.amount;

        } else {

            sourceData[income.source]
                = income.amount;
        }
    });

    // PIE CHART
    const pieData = {

        labels:
            Object.keys(sourceData),

        datasets: [
            {
                data:
                    Object.values(sourceData),

                backgroundColor: [
                    "#3b82f6",
                    "#10b981",
                    "#f59e0b",
                    "#ef4444",
                    "#8b5cf6",
                    "#ec4899"
                ]
            }
        ]
    };

    // GRAPH
    const lineData = {

        labels:
            monthlyIncome.map(
                income => income.title
            ),

        datasets: [
            {
                label:
                    `${selectedMonth}/${selectedYear}`,

                data:
                    monthlyIncome.map(
                        income => income.amount
                    ),

                borderColor:
                    "#10b981",

                backgroundColor:
                    "rgba(16,185,129,0.2)",

                tension: 0.4,

                fill: true
            }
        ]
    };

    return (

        <div className="income-container">

            {/* HEADER */}
            <div className="income-header">

                <h1>
                    Income Analytics
                </h1>

                <p>
                    Track your monthly income,
                    salary, freelance &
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
                    className="summary-card green"
                >

                    <h3>
                        Total Monthly Income
                    </h3>

                    <p>
                        ₹{totalIncome}
                    </p>

                </motion.div>

            </div>

            {/* CHARTS */}
            <div className="charts-section">

                <div className="chart-box">

                    <h2>
                        Income Growth
                    </h2>

                    <Line data={lineData} />

                </div>

                <div className="chart-box">

                    <h2>
                        Income Sources
                    </h2>

                    <Pie data={pieData} />

                </div>

            </div>

            {/* FORM */}
            <div className="income-form">

                <input
                    type="text"
                    name="title"
                    placeholder="Title"
                    value={incomeData.title}
                    onChange={handleChange}
                />

                <input
                    type="number"
                    name="amount"
                    placeholder="Amount"
                    value={incomeData.amount}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="source"
                    placeholder="Source"
                    value={incomeData.source}
                    onChange={handleChange}
                />

                <input
                    type="date"
                    name="incomeDate"
                    value={incomeData.incomeDate}
                    onChange={handleChange}
                />

                <input
                    type="text"
                    name="description"
                    placeholder="Description"
                    value={incomeData.description}
                    onChange={handleChange}
                />

                {
                    editId ?

                    <button onClick={updateIncome}>
                        Update Income
                    </button>

                    :

                    <button onClick={addIncome}>
                        Add Income
                    </button>
                }

            </div>

            {/* TABLE */}
            <div className="income-table-container">

                <table className="income-table">

                    <thead>

                        <tr>
                            <th>Title</th>
                            <th>Amount</th>
                            <th>Source</th>
                            <th>Date</th>
                            <th>Description</th>
                            <th>Action</th>
                        </tr>

                    </thead>

                    <tbody>

                        {
                            monthlyIncome.map((income)=>(

                                <tr key={income.incomeId}>

                                    <td>
                                        {income.title}
                                    </td>

                                    <td>
                                        ₹{income.amount}
                                    </td>

                                    <td>
                                        {income.source}
                                    </td>

                                    <td>
                                        {income.incomeDate
                                        .split("T")[0]}
                                    </td>

                                    <td>
                                        {income.description}
                                    </td>

                                    <td>

                                        <button
                                            className="edit-btn"
                                            onClick={() =>
                                                editIncome(income)
                                            }
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="delete-btn"
                                            onClick={() =>
                                                deleteIncome(
                                                    income.incomeId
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

export default Income;