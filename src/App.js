import './App.css';

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Dashboard from "./Pages/Dashboard";
import Expenses from "./Pages/Expenses";
import Income from "./Pages/Income";
import Budget from "./Pages/Budget";
import Layout from "./Components/Layout";
import Logout from './Pages/Logout';

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Register */}
        <Route path="/register" element={<Register />} />

        {/* Layout Pages */}
        <Route element={<Layout />}>

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/expenses"
            element={<Expenses />}
          />

          <Route
            path="/income"
            element={<Income />}
          />

          <Route
            path="/budget"
            element={<Budget />}
          />
          
          <Route path="/logout" element={<Logout />} />

        </Route>

      </Routes>

    </BrowserRouter>
  );
}

export default App;